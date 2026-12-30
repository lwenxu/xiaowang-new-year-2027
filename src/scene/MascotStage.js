import * as THREE from 'three';
import { MASCOT_ACTORS } from '../config/invitation.js';
import { loadImageWithFallback } from '../config/cdn.js';

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

function createHaloRingTexture(hexColor) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  const glow = ctx.createRadialGradient(cx, cy, 24, cx, cy, 122);
  glow.addColorStop(0, `${hexColor}00`);
  glow.addColorStop(0.55, `${hexColor}30`);
  glow.addColorStop(0.74, `${hexColor}95`);
  glow.addColorStop(0.84, '#ffffffcc');
  glow.addColorStop(0.92, `${hexColor}35`);
  glow.addColorStop(1, `${hexColor}00`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function decorateMascotCanvas(img, signText) {
  const size = 640;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return img;
  ctx.drawImage(img, 0, 0, size, size);

  // 为「建议 Cat」手举的小木牌动态题字，清晰锐利无失真
  if (signText) {
    ctx.save();
    ctx.translate(490, 236);
    ctx.rotate(0.21);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#5a321a';
    ctx.font = '800 30px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei", sans-serif';
    if (signText.length > 3) {
      ctx.fillText(signText.slice(0, 2), 0, -17);
      ctx.fillText(signText.slice(2), 0, 19);
    } else {
      ctx.fillText(signText, 0, 0);
    }
    ctx.restore();
  }
  return canvas;
}

/**
 * 3D 萌宠互动舞台：
 * - 将线条小狗、布布和一二、建议 Cat 透明贴纸化作带发光底座的 3D 动态立绘角色
 * - 独立运行在 photoScene（绕过 Bloom 保持色彩通透鲜明）
 * - 支持悬停高光、点击弹跳、庆祝模式齐跳、以及 3D 屏幕坐标投影供冒泡对话定位
 */
export class MascotStage {
  constructor(renderer) {
    this.renderer = renderer;
    this.group = new THREE.Group();
    this.actors = [];
    this.activeMascotId = null;
    this.hoveredMascotId = null;
    this.celebratingUntil = 0;
    this.visibleAlpha = 0;

    this._raycaster = new THREE.Raycaster();
    this._pointer = new THREE.Vector2();
    this._tmpVec = new THREE.Vector3();
    this._planeGeom = new THREE.PlaneGeometry(1, 1);
    this._ringGeom = new THREE.PlaneGeometry(2.55, 2.55);
    this._ringGeom.rotateX(-Math.PI / 2);

    for (const def of MASCOT_ACTORS) {
      this._createActor(def);
    }
  }

  _createActor(def) {
    const root = new THREE.Group();
    root.position.set(...def.position);
    root.visible = false;

    const haloTex = createHaloRingTexture(def.haloColor);
    const haloMat = new THREE.MeshBasicMaterial({
      map: haloTex,
      transparent: true,
      opacity: 0,
      toneMapped: false,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    });
    const haloMesh = new THREE.Mesh(this._ringGeom, haloMat);
    haloMesh.position.y = -def.position[1] + 0.16;
    root.add(haloMesh);

    const tex = new THREE.Texture();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = Math.min(8, this.renderer?.capabilities?.getMaxAnisotropy?.() || 4);

    const spriteMat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0,
      alphaTest: 0.04,
      toneMapped: false,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide,
    });
    const spriteMesh = new THREE.Mesh(this._planeGeom, spriteMat);
    spriteMesh.scale.setScalar(def.scale);
    spriteMesh.userData.mascotId = def.id;
    root.add(spriteMesh);

    this.group.add(root);

    const actor = {
      def,
      root,
      spriteMesh,
      spriteMat,
      haloMesh,
      haloMat,
      haloTex,
      tex,
      ready: false,
      basePos: new THREE.Vector3(...def.position),
      pokeAge: 10,
      quoteCursor: 0,
      activeBoost: 0,
      hoverBoost: 0,
    };
    this.actors.push(actor);

    loadImageWithFallback(def.image)
      .then(({ img }) => {
        tex.image = decorateMascotCanvas(img, def.signText);
        tex.needsUpdate = true;
        actor.ready = true;
      })
      .catch(() => {
        // 忽略离线单元测试中的图片加载
      });
  }

  setActiveMascot(id) {
    this.activeMascotId = id || null;
  }

  poke(id) {
    const actor = this.actors.find((a) => a.def.id === id);
    if (!actor) return null;
    actor.pokeAge = 0;
    const quotes = actor.def.quotes || [];
    const text = quotes.length ? quotes[actor.quoteCursor++ % quotes.length] : '';
    return {
      id: actor.def.id,
      name: actor.def.name,
      chapterId: actor.def.chapterId,
      text,
      worldPos: actor.root.position.clone().add(new THREE.Vector3(0, 0.35, 0)),
    };
  }

  celebrate(elapsed, duration = 6.0) {
    this.celebratingUntil = Math.max(this.celebratingUntil, elapsed + duration);
    for (const actor of this.actors) {
      actor.pokeAge = 0;
    }
  }

  shouldRender() {
    return this.visibleAlpha > 0.01 && this.actors.some((a) => a.ready);
  }

  pickAtNDC(camera, ndcX, ndcY) {
    if (!this.shouldRender() || Math.abs(ndcX) > 1 || Math.abs(ndcY) > 1) return null;
    this._raycaster.setFromCamera(this._pointer.set(ndcX, ndcY), camera);
    const meshes = this.actors.filter((a) => a.ready && a.root.visible).map((a) => a.spriteMesh);
    const hits = this._raycaster.intersectObjects(meshes, false);
    if (!hits.length) return null;
    return hits[0].object.userData.mascotId || null;
  }

  setHoveredAtNDC(camera, ndcX, ndcY) {
    this.hoveredMascotId = this.pickAtNDC(camera, ndcX, ndcY);
    return this.hoveredMascotId;
  }

  getBubbleScreenPos(id, camera, viewW, viewH) {
    const actor = this.actors.find((a) => a.def.id === id);
    if (!actor || !actor.root.visible) return null;
    this._tmpVec.copy(actor.root.position);
    this._tmpVec.y += actor.def.scale * 0.52;
    this._tmpVec.project(camera);
    if (this._tmpVec.z < -1 || this._tmpVec.z > 1) return null;
    return {
      x: (this._tmpVec.x * 0.5 + 0.5) * viewW,
      y: (0.5 - this._tmpVec.y * 0.5) * viewH,
    };
  }

  update(dt, elapsed, camera, scatterFactor, introProgress, hiddenByFireworks = false) {
    const targetAlpha =
      hiddenByFireworks
        ? 0
        : THREE.MathUtils.smoothstep(introProgress, 0.58, 0.96) *
          (1 - THREE.MathUtils.smoothstep(scatterFactor, 0.04, 0.42));

    this.visibleAlpha += (targetAlpha - this.visibleAlpha) * (1 - Math.exp(-dt * 8.5));
    const celebrating = elapsed < this.celebratingUntil;

    for (const actor of this.actors) {
      const show = actor.ready && this.visibleAlpha > 0.01;
      actor.root.visible = show;
      if (!show) continue;

      actor.pokeAge = Math.min(10, actor.pokeAge + dt);
      const isActive = this.activeMascotId === actor.def.id;
      const isHover = this.hoveredMascotId === actor.def.id;
      const k = 1 - Math.exp(-dt * 8);
      actor.activeBoost += ((isActive ? 1 : 0) - actor.activeBoost) * k;
      actor.hoverBoost += ((isHover ? 1 : 0) - actor.hoverBoost) * k;

      // 弹跳动效 + 戳一戳弹簧挤压拉伸
      const t = elapsed * (celebrating ? actor.def.bobSpeed * 1.9 : actor.def.bobSpeed) + actor.def.phase;
      const hop = Math.abs(Math.sin(t));
      const pokeEnv = Math.exp(-actor.pokeAge * 3.8);
      const pokeJump = Math.abs(Math.sin(actor.pokeAge * 13.0)) * pokeEnv * 0.95;
      const pokeSquash = Math.sin(actor.pokeAge * 18.0) * pokeEnv * 0.16;

      const lift = hop * (celebrating ? actor.def.bobAmp * 2.1 : actor.def.bobAmp) + pokeJump + actor.activeBoost * 0.28;
      // 激活或悬停时微微向镜头靠前一步
      const forwardZ = -(actor.activeBoost * 0.65 + actor.hoverBoost * 0.25);

      actor.root.position.set(
        actor.basePos.x,
        actor.basePos.y + lift,
        actor.basePos.z + forwardZ
      );

      // 始终轻柔朝向相机（保留可爱摇摆倾角）
      actor.spriteMesh.lookAt(camera.position.x, actor.root.position.y, camera.position.z);
      const tilt = Math.sin(t * 0.5) * (celebrating ? actor.def.tiltAmp * 2.1 : actor.def.tiltAmp);
      actor.spriteMesh.rotation.z += tilt + Math.sin(actor.pokeAge * 14.0) * pokeEnv * 0.24;

      const scaleBase = actor.def.scale * (1 + actor.activeBoost * 0.15 + actor.hoverBoost * 0.08);
      const sx = scaleBase * (1 - hop * 0.035 - pokeSquash);
      const sy = scaleBase * (1 + hop * 0.045 + pokeSquash);
      actor.spriteMesh.scale.set(sx, sy, 1);

      actor.spriteMat.opacity = this.visibleAlpha * (0.94 + 0.06 * actor.activeBoost);
      actor.haloMesh.position.y = -actor.root.position.y + 0.14;
      actor.haloMesh.rotation.y = elapsed * 0.45 + actor.def.phase;
      const haloScale = 1 + actor.activeBoost * 0.30 + actor.hoverBoost * 0.14 + Math.sin(t) * 0.05;
      actor.haloMesh.scale.setScalar(haloScale);
      actor.haloMat.opacity = this.visibleAlpha * (0.50 + actor.activeBoost * 0.42 + actor.hoverBoost * 0.20);
    }
  }

  dispose() {
    this._planeGeom.dispose();
    this._ringGeom.dispose();
    for (const actor of this.actors) {
      actor.tex.dispose();
      actor.spriteMat.dispose();
      actor.haloTex.dispose();
      actor.haloMat.dispose();
    }
  }
}
