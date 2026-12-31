/**
 * 3D 萌宠粒子雕塑生成器（贴合真实 IP 轮廓：线条小狗 / 一二布布 / Jellycat）
 *
 * 坐标系约定：
 * - Y 轴向上：底座 y=0，主体居中 y ∈ [1.1, 9.6]。
 * - 相机位于 -Z 侧望向 +Z，因此：
 *   - 正面朝向 -Z
 *   - 屏幕左侧为 +X，屏幕右侧为 -X
 */

const TAU = Math.PI * 2;

class RNG {
  constructor(seed = 2027) {
    this.s = seed | 0 || 1;
  }
  rand() {
    let x = this.s;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.s = x;
    return (x >>> 0) / 4294967296;
  }
  between(a, b) {
    return a + (b - a) * this.rand();
  }
  normal(mean = 0, std = 1) {
    const u1 = Math.max(1e-7, this.rand());
    const u2 = this.rand();
    return mean + std * Math.sqrt(-2 * Math.log(u1)) * Math.cos(TAU * u2);
  }
}

function sampleEllipsoidShell(rng, cx, cy, cz, rx, ry, rz, thickness = 0.08, rotZ = 0) {
  const u = rng.between(-1, 1);
  const theta = rng.between(0, TAU);
  const sinPhi = Math.sqrt(Math.max(0, 1 - u * u));
  const shell = 1 - Math.abs(rng.normal(0, thickness));
  let x = sinPhi * Math.cos(theta) * rx * shell;
  let y = u * ry * shell;
  let z = sinPhi * Math.sin(theta) * rz * shell;
  if (rotZ) {
    const c = Math.cos(rotZ);
    const s = Math.sin(rotZ);
    const nx = x * c - y * s;
    const ny = x * s + y * c;
    x = nx;
    y = ny;
  }
  return [cx + x, cy + y, cz + z];
}

function sampleHeart(rng, cx, cy, cz, scale, depth = 0.22) {
  const t = rng.between(0, TAU);
  const fill = Math.pow(rng.rand(), 0.35);
  const hx = 16 * Math.pow(Math.sin(t), 3) / 16;
  const hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16;
  const z = rng.normal(0, depth * (1 - fill * 0.45));
  return [cx + hx * scale * fill, cy + hy * scale * fill, cz + z];
}

function sampleSegment(rng, a, b, radius = 0.06) {
  const t = rng.rand();
  return [
    a[0] + (b[0] - a[0]) * t + rng.normal(0, radius),
    a[1] + (b[1] - a[1]) * t + rng.normal(0, radius),
    a[2] + (b[2] - a[2]) * t + rng.normal(0, radius),
  ];
}

/**
 * 1. 「线条小狗」双狗贴贴（还原 Moonlab Studio 极简云朵马尔济斯小白 + 垂耳小金毛 + 红心）
 *    屏幕左侧 (+X): 白色云朵马尔济斯（波浪云朵耳、宽间距小豆眼、居中鼻头、极简短四肢）
 *    屏幕右侧 (-X): 暖奶茶黄小金毛（光滑水滴形垂耳、宽间距小豆眼、温顺圆脸）
 */
function generatePuppyPoint(rng) {
  const pick = rng.rand();

  // A. 屏幕左侧 (+X = +1.72): 白色云朵马尔济斯小白 (45%)
  if (pick < 0.45) {
    const cx = 1.72;
    const part = rng.rand();
    if (part < 0.46) {
      // 云朵状圆扁大头（柔和波浪边缘 + 留出宽间距豆豆眼与居中鼻头负空间）
      for (let attempt = 0; attempt < 5; attempt++) {
        const [x, y, z] = sampleEllipsoidShell(rng, cx, 5.55, 0.05, 1.48, 1.24, 1.22, 0.07);
        const angle = Math.atan2(y - 5.55, x - cx);
        const cloudBump = 0.095 * Math.sin(angle * 7.0);
        const px = x + Math.cos(angle) * cloudBump;
        const py = y + Math.sin(angle) * cloudBump;
        if (z < -0.72) {
          // 宽间距小黑豆眼 & 正中小黑圆鼻（负空间留空）
          if (Math.hypot(px - (cx + 0.56), py - 5.50) < 0.17) continue;
          if (Math.hypot(px - (cx - 0.56), py - 5.50) < 0.17) continue;
          if (Math.hypot(px - cx, py - 5.38) < 0.13) continue;
        }
        return [px, py, z, 2.88, 2.88, 2.95, 0.90];
      }
    }
    if (part < 0.58) {
      // 标志性波浪云朵小垂耳 + 头顶小卷毛
      const side = rng.rand() < 0.5 ? -1 : 1;
      const [x, y, z] = sampleEllipsoidShell(
        rng, cx + side * 1.45, 5.25, 0.02, 0.46, 0.72, 0.46, 0.09, side * 0.28
      );
      return [x, y, z, 2.92, 2.92, 2.98, 0.90];
    }
    if (part < 0.64) {
      // 眼睛高光微点 + 简笔小笑嘴 + 淡淡腮红
      const s = rng.rand();
      if (s < 0.5) {
        const side = rng.rand() < 0.5 ? -1 : 1;
        return [cx + side * 0.56 + rng.normal(0, 0.03), 5.54 + rng.normal(0, 0.03), -1.24, 4.2, 3.8, 2.8, 0.95];
      }
      const t = rng.between(-1, 1);
      return [cx + t * 0.22, 5.22 - Math.abs(t) * 0.08, -1.25, 3.8, 1.35, 1.45, 0.94];
    }
    if (part < 0.90) {
      // 圆滚滚白色豆豆小身体
      const [x, y, z] = sampleEllipsoidShell(rng, cx, 3.12, 0.16, 1.24, 1.38, 1.12, 0.09);
      return [x, y, z, 2.82, 2.84, 2.92, 0.88];
    }
    // 标志性短圆胖小短腿/小短手（极简无肉垫）
    const limb = Math.floor(rng.rand() * 4);
    const lx = cx + (limb % 2 === 0 ? -0.68 : 0.68);
    const ly = limb < 2 ? 1.82 : 3.55;
    const lz = limb < 2 ? -0.45 : -0.78;
    const [x, y, z] = sampleEllipsoidShell(rng, lx, ly, lz, 0.34, 0.42, 0.34, 0.12);
    return [x, y, z, 2.86, 2.86, 2.94, 0.88];
  }

  // B. 屏幕右侧 (-X = -1.72): 暖奶茶黄小金毛 (45%)
  if (pick < 0.90) {
    const cx = -1.72;
    const part = rng.rand();
    if (part < 0.46) {
      // 光滑圆润小金毛大头（无波浪卷毛，平涂暖奶金色 #D8AF82）
      for (let attempt = 0; attempt < 5; attempt++) {
        const [x, y, z] = sampleEllipsoidShell(rng, cx, 5.60, 0.05, 1.52, 1.28, 1.26, 0.07);
        if (z < -0.72) {
          if (Math.hypot(x - (cx + 0.56), y - 5.55) < 0.17) continue;
          if (Math.hypot(x - (cx - 0.56), y - 5.55) < 0.17) continue;
          if (Math.hypot(x - cx, y - 5.42) < 0.13) continue;
        }
        return [x, y, z, 3.12, 2.28, 1.28, 0.92];
      }
    }
    if (part < 0.60) {
      // 标志性光滑水滴形垂耳（紧贴头两侧）
      const side = rng.rand() < 0.5 ? -1 : 1;
      const [x, y, z] = sampleEllipsoidShell(
        rng, cx + side * 1.48, 5.18, 0.04, 0.42, 0.88, 0.44, 0.09, side * 0.22
      );
      return [x, y, z, 2.88, 1.98, 1.05, 0.93];
    }
    if (part < 0.65) {
      const side = rng.rand() < 0.5 ? -1 : 1;
      return [cx + side * 0.56 + rng.normal(0, 0.03), 5.58 + rng.normal(0, 0.03), -1.26, 4.3, 3.9, 2.6, 0.95];
    }
    if (part < 0.90) {
      // 温顺敦厚小金毛身体
      const [x, y, z] = sampleEllipsoidShell(rng, cx, 3.10, 0.16, 1.32, 1.44, 1.18, 0.09);
      return [x, y, z, 3.05, 2.20, 1.22, 0.92];
    }
    const limb = Math.floor(rng.rand() * 4);
    const lx = cx + (limb % 2 === 0 ? -0.72 : 0.72);
    const ly = limb < 2 ? 1.80 : 3.55;
    const lz = limb < 2 ? -0.45 : -0.78;
    const [x, y, z] = sampleEllipsoidShell(rng, lx, ly, lz, 0.36, 0.44, 0.36, 0.12);
    return [x, y, z, 2.98, 2.12, 1.18, 0.92];
  }

  // C. 双狗之间飘浮的标志性涂鸦小红心 (10%)
  const [hx, hy, hz] = sampleHeart(rng, 0, 7.65, -0.25, 0.98, 0.20);
  return [hx, hy, hz, 4.15, 0.92, 1.02, 0.96];
}

/**
 * 2. 「一二布布」贴贴（精准还原黄小B 极宽麻薯脸：纯白无黑眼圈一二 + 均匀暖棕无肚皮斑布布 + 粉红大爱心）
 *    屏幕左侧 (+X): 一二（纯白超宽麻薯脸、小圆黑耳、无黑眼圈！低位小豆眼、粉红腮红、颈间小黑蝴蝶结与小黑四肢）
 *    屏幕右侧 (-X): 布布（同款超宽麻薯大头、通体均匀暖奶茶棕、小圆棕耳、低位小豆眼、粉红腮红）
 */
function generateBearsPoint(rng) {
  const pick = rng.rand();

  // A. 屏幕左侧 (+X = +1.72): 熊猫「一二」（纯白脸无黑眼圈！）(43%)
  if (pick < 0.43) {
    const cx = 1.72;
    const part = rng.rand();
    if (part < 0.50) {
      // 超宽扁麻薯包子大头 (rx=1.68 > ry=1.24)，下方脸颊饱满外鼓！
      for (let attempt = 0; attempt < 5; attempt++) {
        const [x, y, z] = sampleEllipsoidShell(rng, cx, 5.52, 0.0, 1.66, 1.24, 1.32, 0.075);
        // 麻薯下半脸更宽鼓
        const cheekBulge = y < 5.52 ? 1.06 : 0.96;
        const px = cx + (x - cx) * cheekBulge;
        if (z < -0.78) {
          // 标志性低位宽间距小豆眼（纯白脸，绝不加黑眼圈！）
          if (Math.hypot(px - (cx + 0.52), y - 5.38) < 0.16 || Math.hypot(px - (cx - 0.52), y - 5.38) < 0.16) continue;
          // 标志性两团粉红椭圆形腮红
          if (Math.hypot((px - (cx + 0.98)) * 0.85, y - 5.16) < 0.28 || Math.hypot((px - (cx - 0.98)) * 0.85, y - 5.16) < 0.28) {
            return [px, y, z, 3.85, 1.35, 1.72, 0.95];
          }
        }
        return [px, y, z, 2.90, 2.90, 2.98, 0.90];
      }
    }
    if (part < 0.60) {
      // 两只小巧实心黑色圆耳（深靛紫黑辉光，辨识度拉满）
      const s = rng.rand() < 0.5 ? -1 : 1;
      const [x, y, z] = sampleEllipsoidShell(rng, cx + s * 1.18, 6.66, 0.04, 0.38, 0.36, 0.30, 0.10);
      return [x, y, z, 0.95, 0.82, 1.55, 0.92];
    }
    if (part < 0.67) {
      // 标志性颈间小黑蝴蝶结（左右两个小三角结）
      const s = rng.rand() < 0.5 ? -1 : 1;
      const [x, y, z] = sampleEllipsoidShell(rng, cx + s * 0.26, 4.30, -0.98, 0.24, 0.15, 0.12, 0.12, s * 0.2);
      return [x, y, z, 1.15, 0.92, 1.85, 0.92];
    }
    if (part < 0.90) {
      // 小巧圆润纯白梨形肚肚
      const [x, y, z] = sampleEllipsoidShell(rng, cx, 3.05, 0.10, 1.24, 1.38, 1.16, 0.09);
      return [x, y, z, 2.86, 2.86, 2.94, 0.89];
    }
    // 标志性黑色小短手、小黑脚丫
    const limb = Math.floor(rng.rand() * 4);
    const lx = cx + (limb % 2 === 0 ? -0.82 : 0.82);
    const ly = limb < 2 ? 1.82 : 3.55;
    const lz = limb < 2 ? -0.35 : -0.68;
    const [x, y, z] = sampleEllipsoidShell(rng, lx, ly, lz, 0.32, 0.36, 0.32, 0.12);
    return [x, y, z, 1.02, 0.88, 1.65, 0.90];
  }

  // B. 屏幕右侧 (-X = -1.72): 棕熊「布布」（通体均匀暖奶茶棕，无浅色肚皮斑）(43%)
  if (pick < 0.86) {
    const cx = -1.72;
    const part = rng.rand();
    if (part < 0.50) {
      for (let attempt = 0; attempt < 5; attempt++) {
        const [x, y, z] = sampleEllipsoidShell(rng, cx, 5.52, 0.0, 1.66, 1.24, 1.32, 0.075);
        const cheekBulge = y < 5.52 ? 1.06 : 0.96;
        const px = cx + (x - cx) * cheekBulge;
        if (z < -0.78) {
          if (Math.hypot(px - (cx + 0.52), y - 5.38) < 0.16 || Math.hypot(px - (cx - 0.52), y - 5.38) < 0.16) continue;
          if (Math.hypot((px - (cx + 0.98)) * 0.85, y - 5.16) < 0.28 || Math.hypot((px - (cx - 0.98)) * 0.85, y - 5.16) < 0.28) {
            return [px, y, z, 3.85, 1.32, 1.52, 0.95];
          }
        }
        return [px, y, z, 2.82, 1.68, 0.92, 0.93];
      }
    }
    if (part < 0.60) {
      const s = rng.rand() < 0.5 ? -1 : 1;
      const [x, y, z] = sampleEllipsoidShell(rng, cx + s * 1.18, 6.66, 0.04, 0.38, 0.36, 0.30, 0.10);
      return [x, y, z, 2.65, 1.48, 0.78, 0.93];
    }
    if (part < 0.90) {
      const [x, y, z] = sampleEllipsoidShell(rng, cx, 3.05, 0.10, 1.26, 1.40, 1.18, 0.09);
      return [x, y, z, 2.78, 1.62, 0.88, 0.93];
    }
    const limb = Math.floor(rng.rand() * 4);
    const lx = cx + (limb % 2 === 0 ? -0.82 : 0.82);
    const ly = limb < 2 ? 1.82 : 3.55;
    const lz = limb < 2 ? -0.35 : -0.68;
    const [x, y, z] = sampleEllipsoidShell(rng, lx, ly, lz, 0.32, 0.36, 0.32, 0.12);
    return [x, y, z, 2.68, 1.52, 0.80, 0.93];
  }

  // C. 头顶巨型璀璨粉金爱心 (14%)
  const [hx, hy, hz] = sampleHeart(rng, 0, 8.10, -0.22, 1.26, 0.24);
  return [hx, hy, hz, 4.05, 1.18, 1.72, 0.96];
}

/**
 * 3. 「Jellycat」标志性双顶流（Amuseables 微笑牛油果 + 害羞长耳邦尼兔！）
 *    屏幕左侧 (+X = +1.78): 梨形毛绒牛油果（深抹茶绿外皮 + 嫩绿果肉 + 凸起圆焦糖果核 + 微笑表情 + 标志性两条棕色灯芯绒小短腿！）
 *    屏幕右侧 (-X = -1.78): 害羞邦尼兔 Bashful Bunny（燕麦米绒毛 + 两只超长垂坠大长耳 + 豆豆眼 + 粉三角鼻！）
 */
function generateJellycatPoint(rng) {
  const pick = rng.rand();

  // A. 屏幕左侧 (+X = +1.82): Jellycat Amuseables 微笑牛油果 (48%)
  if (pick < 0.48) {
    const cx = 1.82;
    const part = rng.rand();

    // 1. 梨形牛油果主体（上窄下圆，外深绿皮 + 内嫩绿果肉）
    if (part < 0.62) {
      for (let attempt = 0; attempt < 5; attempt++) {
        // y ∈ [2.5, 7.6] 的梨形参数方程
        const t = rng.rand(); // 0=底, 1=顶
        const y = 2.55 + t * 5.05;
        // 底部宽圆、顶部收窄的典型牛油果梨形轮廓
        const sinT = Math.sin(t * Math.PI);
        const pearR = (1.58 * Math.pow(1 - t * 0.48, 0.85)) * Math.pow(sinT, 0.52);
        const a = rng.between(0, TAU);
        const rad = pearR * (0.86 + 0.14 * rng.rand());
        const x = cx + rad * Math.cos(a);
        const z = rad * 0.62 * Math.sin(a);

        // 正面中部靠上留出经典豆豆眼负空间
        if (z < -0.25 && y > 5.2 && y < 6.4) {
          if (Math.hypot(x - (cx + 0.36), y - 5.85) < 0.15 || Math.hypot(x - (cx - 0.36), y - 5.85) < 0.15) continue;
        }
        // 外皮深抹茶绿 vs 正面嫩绿果肉
        const isSkin = z > 0.08 || rad > pearR * 0.88;
        if (isSkin) {
          return [x, y, z, 0.85, 2.38, 0.92, 0.95];
        }
        return [x, y, z, 1.98, 3.15, 1.32, 0.94];
      }
    }

    // 2. 标志性圆滚滚凸起焦糖棕大果核 (20%)
    if (part < 0.82) {
      const [x, y, z] = sampleEllipsoidShell(rng, cx, 4.18, -0.78, 0.82, 0.88, 0.62, 0.10);
      return [x, y, z, 2.88, 1.48, 0.64, 0.96];
    }

    // 3. 标志性黑线刺绣月牙微笑 & 豆豆眼高光 (5%)
    if (part < 0.87) {
      if (rng.rand() < 0.4) {
        const s = rng.rand() < 0.5 ? -1 : 1;
        return [cx + s * 0.36 + rng.normal(0, 0.025), 5.88 + rng.normal(0, 0.025), -0.92, 4.3, 4.1, 3.2, 0.96];
      }
      const u = rng.between(-0.34, 0.34);
      const sy = 5.48 - 0.16 * (1 - (u / 0.34) ** 2);
      return [cx + u, sy, -0.95, 3.85, 2.35, 1.15, 0.95];
    }

    // 4. 灵魂标志：两条晃悠悠棕色灯芯绒小短腿 + 小脚丫 (13%)
    const legSide = rng.rand() < 0.5 ? -1 : 1;
    const lx = cx + legSide * 0.44;
    if (rng.rand() < 0.72) {
      const [x, y, z] = sampleSegment(rng, [lx, 2.65, -0.05], [lx + legSide * 0.10, 1.52, -0.18], 0.13);
      return [x, y, z, 2.55, 1.42, 0.72, 0.95];
    }
    const [fx, fy, fz] = sampleEllipsoidShell(rng, lx + legSide * 0.14, 1.45, -0.35, 0.22, 0.16, 0.32, 0.14);
    return [fx, fy, fz, 2.62, 1.48, 0.75, 0.95];
  }

  // B. 屏幕右侧 (-X = -1.86): Jellycat 害羞长耳邦尼兔 Bashful Bunny (45%)
  if (pick < 0.93) {
    const cx = -1.86;
    const part = rng.rand();

    // 1. 软糯燕麦米绒毛兔头 (28%)
    if (part < 0.28) {
      for (let attempt = 0; attempt < 5; attempt++) {
        const [x, y, z] = sampleEllipsoidShell(rng, cx, 5.75, 0.05, 1.16, 1.12, 1.15, 0.09);
        if (z < -0.68) {
          if (Math.hypot(x - (cx + 0.42), y - 5.82) < 0.15 || Math.hypot(x - (cx - 0.42), y - 5.82) < 0.15) continue;
          // 粉红色绒面小三角鼻
          if (Math.hypot(x - cx, y - 5.56) < 0.18) {
            return [x, y, z, 3.85, 1.55, 1.85, 0.95];
          }
        }
        return [x, y, z, 3.12, 2.74, 2.25, 0.92];
      }
    }

    // 2. 灵魂标志：两只超长垂坠大长耳朵（从头顶一路垂到腰间！）(34%)
    if (part < 0.62) {
      const s = rng.rand() < 0.5 ? -1 : 1;
      const t = rng.rand(); // 0=耳根(头顶), 1=耳尖(垂至腰侧)
      const ex = cx + s * (0.78 + t * 0.78 + Math.sin(t * Math.PI) * 0.16);
      const ey = 6.72 - t * 3.15;
      const ez = 0.05 - Math.sin(t * Math.PI) * 0.18;
      const earRx = 0.26 + 0.24 * Math.sin(t * Math.PI * 0.85);
      const earRz = 0.22 + 0.14 * Math.sin(t * Math.PI);
      const a = rng.between(0, TAU);
      return [
        ex + Math.cos(a) * earRx,
        ey + rng.normal(0, 0.08),
        ez + Math.sin(a) * earRz,
        3.05, 2.62, 2.12, 0.93,
      ];
    }

    // 3. 软乎乎坐姿胖兔身 + 两个大绒毛坐脚丫 (38%)
    if (part < 0.88) {
      const [x, y, z] = sampleEllipsoidShell(rng, cx, 3.28, 0.18, 1.32, 1.56, 1.24, 0.10);
      return [x, y, z, 3.10, 2.70, 2.20, 0.92];
    }
    const footSide = rng.rand() < 0.5 ? -1 : 1;
    const [fx, fy, fz] = sampleEllipsoidShell(rng, cx + footSide * 0.78, 1.92, -0.78, 0.44, 0.36, 0.58, 0.12);
    return [fx, fy, fz, 3.18, 2.78, 2.28, 0.92];
  }

  // C. 中上方漂浮的璀璨星光小爱心 & 暖金微光 (7%)
  const [hx, hy, hz] = sampleHeart(rng, 0, 8.25, -0.2, 0.78, 0.16);
  return [hx, hy, hz, 4.05, 2.85, 1.25, 0.95];
}

/**
 * 为给定的树体粒子数量生成指定萌宠雕塑的扁平 Float32Array 位置与色彩属性。
 */
export function buildMascotSculptureData(sculptureId, count) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 4);
  const normalizedId = sculptureId === 'cat' ? 'jellycat' : sculptureId;
  const seedMap = { puppy: 202711, bears: 202712, jellycat: 202713 };
  const rng = new RNG(seedMap[normalizedId] || 202799);
  const generator =
    normalizedId === 'puppy'
      ? generatePuppyPoint
      : normalizedId === 'bears'
        ? generateBearsPoint
        : generateJellycatPoint;

  for (let i = 0; i < count; i++) {
    const [x, y, z, r, g, b, w] = generator(rng);
    const p = i * 3;
    positions[p] = x;
    positions[p + 1] = y;
    positions[p + 2] = z;
    const c = i * 4;
    colors[c] = r;
    colors[c + 1] = g;
    colors[c + 2] = b;
    colors[c + 3] = w;
  }
  return { positions, colors };
}
