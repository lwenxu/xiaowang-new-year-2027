/**
 * 3D 萌宠粒子雕塑生成器（为 TreeParticles 的树体粒子生成平滑变形目标坐标与自定义 HDR 色彩）
 *
 * 坐标系约定：
 * - Y 轴向上：底座在 y=0，主体居中在 y ∈ [1.1, 9.6]，与原圣诞树高度一致。
 * - 相机默认位于 yaw = -π/2（即 -Z 侧朝 +Z 方向看），因此所有角色的正面朝向 -Z！
 * - 返回的 colors 为 vec4 扁平数组 [r, g, b, blendWeight]，其中 blendWeight ∈ [0, 1]
 *   控制自定义角色色与当前主题调色板的融合比例。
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

function sampleEllipsoidShell(rng, cx, cy, cz, rx, ry, rz, thickness = 0.08, rotZ = 0, rotX = 0) {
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
  if (rotX) {
    const c = Math.cos(rotX);
    const s = Math.sin(rotX);
    const ny = y * c - z * s;
    const nz = y * s + z * c;
    y = ny;
    z = nz;
  }
  return [cx + x, cy + y, cz + z];
}

function sampleTorus(rng, cx, cy, cz, majorR, minorR, plane = 'xy') {
  const a = rng.between(0, TAU);
  const b = rng.between(0, TAU);
  const r = majorR + minorR * Math.cos(b);
  const h = minorR * Math.sin(b);
  if (plane === 'xy') return [cx + r * Math.cos(a), cy + r * Math.sin(a), cz + h];
  return [cx + r * Math.cos(a), cy + h, cz + r * Math.sin(a)];
}

function sampleCone(rng, cx, baseY, cz, baseR, height, tiltX = 0) {
  const h = Math.pow(rng.rand(), 0.72);
  const r = baseR * (1 - h) * (0.92 + 0.08 * rng.rand());
  const a = rng.between(0, TAU);
  return [cx + r * Math.cos(a) + h * tiltX, baseY + h * height, cz + r * Math.sin(a), h];
}

function sampleHeart(rng, cx, cy, cz, scale, depth = 0.25) {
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
 * 生成「线条小狗」（戴派对帽 + 举仙女棒 + 微笑腮红）3D 粒子雕塑
 */
function generatePuppyPoint(rng) {
  const pick = rng.rand();

  // 1. 毛茸茸大圆头 (32%) — 留出眼睛负空间，用高光眼神点 + 粉红腮红 + 微笑唇线让面部清晰可爱
  if (pick < 0.32) {
    for (let attempt = 0; attempt < 5; attempt++) {
      const [x, y, z] = sampleEllipsoidShell(rng, 0, 6.28, 0.08, 1.92, 1.62, 1.58, 0.07);
      // 柔和的卷毛波纹
      const fur = 0.055 * Math.sin(x * 4.5 + y * 3.8);
      const px = x + fur;
      const py = y;
      const pz = z;
      // 前脸眼睛留空（负空间让五官在 Additive HDR 下清晰可读！）
      if (pz < -0.95) {
        const dLeft = Math.hypot(px + 0.62, py - 6.36);
        const dRight = Math.hypot(px - 0.62, py - 6.36);
        const dNose = Math.hypot(px, py - 6.02);
        if (dLeft < 0.25 || dRight < 0.25 || dNose < 0.16) continue;
        // 粉红腮红区域
        if (Math.hypot(px + 1.02, py - 5.95) < 0.34 || Math.hypot(px - 1.02, py - 5.95) < 0.34) {
          return [px, py, pz, 3.65, 1.28, 1.68, 0.92];
        }
      }
      // 暖白奶狗毛色（边缘微暖金）
      const rim = Math.min(1, Math.hypot(px, pz) / 2.0);
      return [px, py, pz, 2.55 + rim * 0.45, 2.42 + rim * 0.28, 2.38 - rim * 0.25, 0.84];
    }
  }

  // 2. 垂耳两只 (11%)
  if (pick < 0.43) {
    const side = rng.rand() < 0.5 ? -1 : 1;
    const [x, y, z] = sampleEllipsoidShell(
      rng, side * 1.98, 5.95, 0.05, 0.64, 1.08, 0.62, 0.08, side * 0.36
    );
    return [x, y, z, 2.65, 2.38, 2.15, 0.85];
  }

  // 3. 闪烁眼神高光 + 可爱 W 微笑嘴线 (3%)
  if (pick < 0.46) {
    const sub = rng.rand();
    if (sub < 0.45) {
      // 眼眸星光高光点（小而亮）
      const side = rng.rand() < 0.5 ? -1 : 1;
      return [
        side * 0.58 + rng.normal(0, 0.045),
        6.42 + rng.normal(0, 0.045),
        -1.56 + rng.normal(0, 0.03),
        4.2, 3.7, 2.4, 0.95,
      ];
    }
    // W 形小嘴巴弧线
    const side = rng.rand() < 0.5 ? -1 : 1;
    const t = rng.between(0, Math.PI);
    const mx = side * (0.20 + 0.20 * Math.cos(t));
    const my = 5.84 - 0.14 * Math.sin(t);
    return [mx, my, -1.58 + rng.normal(0, 0.025), 3.7, 1.55, 1.35, 0.94];
  }

  // 4. 红金条纹新年派对帽 (11%)
  if (pick < 0.57) {
    const [x, y, z, h] = sampleCone(rng, 0.05, 7.65, 0.02, 0.88, 1.75, 0.22);
    const stripe = Math.sin(h * 18.0) > 0;
    if (stripe) return [x, y, z, 3.55, 0.88, 0.82, 0.94];
    return [x, y, z, 3.45, 2.65, 1.05, 0.92];
  }

  // 5. 喜庆红围巾 (8%)
  if (pick < 0.65) {
    if (rng.rand() < 0.72) {
      const [x, y, z] = sampleTorus(rng, 0, 4.72, 0.06, 1.24, 0.28, 'xz');
      const goldTrim = Math.sin(Math.atan2(z, x) * 10) > 0.55;
      return goldTrim
        ? [x, y, z, 3.45, 2.55, 0.95, 0.92]
        : [x, y, z, 3.45, 0.78, 0.78, 0.95];
    }
    // 飘逸围巾尾巴
    const [x, y, z] = sampleSegment(rng, [-0.88, 4.62, -1.02], [-1.32, 3.45, -1.25], 0.16);
    return [x, y, z, 3.45, 0.82, 0.82, 0.94];
  }

  // 6. 坐姿圆润小身体 (20%)
  if (pick < 0.85) {
    const [x, y, z] = sampleEllipsoidShell(rng, 0, 3.02, 0.22, 1.66, 1.82, 1.48, 0.09);
    return [x, y, z, 2.48, 2.36, 2.28, 0.82];
  }

  // 7. 小爪爪 + 摇尾巴 (8%)
  if (pick < 0.93) {
    const p = rng.rand();
    if (p < 0.30) {
      const [x, y, z] = sampleEllipsoidShell(rng, -0.98, 1.72, -1.08, 0.44, 0.38, 0.46, 0.12);
      return [x, y, z, 2.75, 2.45, 2.30, 0.84];
    }
    if (p < 0.55) {
      const [x, y, z] = sampleEllipsoidShell(rng, 0.92, 1.68, -1.05, 0.44, 0.38, 0.46, 0.12);
      return [x, y, z, 2.75, 2.45, 2.30, 0.84];
    }
    if (p < 0.80) {
      // 举起挥舞仙女棒的小右爪
      const [x, y, z] = sampleSegment(rng, [1.28, 3.85, -0.55], [2.12, 4.78, -0.92], 0.24);
      return [x, y, z, 2.75, 2.48, 2.35, 0.84];
    }
    // 后面翘起来的小尾巴
    const [x, y, z] = sampleSegment(rng, [0.05, 2.15, 1.45], [0.55, 2.85, 2.18], 0.22);
    return [x, y, z, 2.85, 2.55, 2.25, 0.84];
  }

  // 8. 手持闪亮仙女棒 + 环绕小爱心 (7%)
  if (rng.rand() < 0.62) {
    if (rng.rand() < 0.35) {
      const [x, y, z] = sampleSegment(rng, [2.12, 4.78, -0.92], [2.88, 6.25, -1.18], 0.045);
      return [x, y, z, 3.4, 2.6, 1.2, 0.94];
    }
    // 仙女棒顶端绽放金星射线
    const ray = Math.floor(rng.rand() * 8) * (TAU / 8) + rng.normal(0, 0.09);
    const len = Math.pow(rng.rand(), 0.65) * 0.92;
    const elev = rng.between(-0.45, 0.45);
    return [
      2.88 + Math.cos(ray) * len,
      6.25 + Math.sin(ray) * len,
      -1.18 + elev * len,
      4.4, 3.3, 1.25, 0.96,
    ];
  }
  const [hx, hy, hz] = sampleHeart(rng, -2.55, 5.65, -0.85, 0.68, 0.16);
  return [hx, hy, hz, 3.85, 1.25, 1.75, 0.95];
}

/**
 * 生成「布布和一二」（暖棕布布熊 + 雪白一二熊猫 贴贴干杯 + 头顶大爱心）3D 粒子雕塑
 */
function generateBearsPoint(rng) {
  const pick = rng.rand();

  // 1. 左侧暖棕布布熊 (38%) — x = -1.68
  if (pick < 0.38) {
    const part = rng.rand();
    if (part < 0.44) {
      // 布布大圆头
      for (let attempt = 0; attempt < 4; attempt++) {
        const [x, y, z] = sampleEllipsoidShell(rng, -1.65, 5.65, 0.0, 1.56, 1.42, 1.38, 0.08);
        if (z < -0.92) {
          if (Math.hypot(x + 2.15, y - 5.78) < 0.20 || Math.hypot(x + 1.18, y - 5.78) < 0.20) continue;
          // 浅奶油小嘴鼻区域
          if (Math.hypot(x + 1.65, y - 5.42) < 0.42) {
            return [x, y, z, 3.25, 2.75, 1.98, 0.92];
          }
          // 害羞腮红
          if (Math.hypot(x + 2.48, y - 5.48) < 0.26 || Math.hypot(x + 0.85, y - 5.48) < 0.26) {
            return [x, y, z, 3.7, 1.35, 1.45, 0.94];
          }
        }
        return [x, y, z, 2.78, 1.52, 0.68, 0.92];
      }
    }
    if (part < 0.56) {
      // 布布圆圆双耳
      const s = rng.rand() < 0.5 ? -1 : 1;
      const [x, y, z] = sampleEllipsoidShell(rng, -1.65 + s * 1.18, 6.82, 0.05, 0.44, 0.44, 0.34, 0.10);
      return [x, y, z, 2.68, 1.38, 0.58, 0.93];
    }
    if (part < 0.90) {
      // 布布胖乎乎身体 + 浅奶色肚皮
      const [x, y, z] = sampleEllipsoidShell(rng, -1.68, 2.95, 0.12, 1.45, 1.72, 1.32, 0.09);
      if (z < -0.78 && Math.hypot(x + 1.68, y - 2.95) < 0.78) {
        return [x, y, z, 3.18, 2.68, 1.95, 0.90];
      }
      return [x, y, z, 2.68, 1.44, 0.62, 0.92];
    }
    // 布布红围巾
    const [x, y, z] = sampleTorus(rng, -1.65, 4.35, 0.04, 1.06, 0.22, 'xz');
    return [x, y, z, 3.55, 0.82, 0.85, 0.95];
  }

  // 2. 右侧雪白一二熊猫 (38%) — x = +1.68
  if (pick < 0.76) {
    const part = rng.rand();
    if (part < 0.44) {
      for (let attempt = 0; attempt < 4; attempt++) {
        const [x, y, z] = sampleEllipsoidShell(rng, 1.65, 5.65, 0.0, 1.56, 1.42, 1.38, 0.08);
        if (z < -0.92) {
          // 熊猫招牌眼圈轮廓（柔和深靛紫点缀 + 中间高光留白）
          const dL = Math.hypot((x - 1.15) * 1.15, y - 5.74);
          const dR = Math.hypot((x - 2.15) * 1.15, y - 5.74);
          if (dL < 0.22 || dR < 0.22) continue;
          if (dL < 0.36 || dR < 0.36) {
            return [x, y, z, 1.15, 0.95, 1.55, 0.86];
          }
          if (Math.hypot(x - 0.85, y - 5.42) < 0.26 || Math.hypot(x - 2.48, y - 5.42) < 0.26) {
            return [x, y, z, 3.7, 1.32, 1.62, 0.94];
          }
        }
        return [x, y, z, 2.82, 2.78, 2.95, 0.88];
      }
    }
    if (part < 0.56) {
      // 熊猫黑（炫彩靛蓝/紫金）圆圆双耳
      const s = rng.rand() < 0.5 ? -1 : 1;
      const [x, y, z] = sampleEllipsoidShell(rng, 1.65 + s * 1.18, 6.82, 0.05, 0.44, 0.44, 0.34, 0.10);
      return [x, y, z, 1.25, 1.05, 1.85, 0.88];
    }
    if (part < 0.90) {
      const [x, y, z] = sampleEllipsoidShell(rng, 1.68, 2.95, 0.12, 1.45, 1.72, 1.32, 0.09);
      // 熊猫肩带/小腿深色装饰感
      if (y > 3.75 || y < 1.85) {
        return [x, y, z, 1.35, 1.15, 1.85, 0.85];
      }
      return [x, y, z, 2.78, 2.76, 2.92, 0.88];
    }
    // 一二红围巾
    const [x, y, z] = sampleTorus(rng, 1.65, 4.35, 0.04, 1.06, 0.22, 'xz');
    return [x, y, z, 3.55, 0.82, 0.85, 0.95];
  }

  // 3. 中间举杯干杯的两杯发光奶茶 (10%)
  if (pick < 0.86) {
    const s = rng.rand() < 0.5 ? -1 : 1;
    const h = rng.rand();
    const r = (0.30 + 0.12 * h) * (0.9 + 0.1 * rng.rand());
    const a = rng.between(0, TAU);
    const cx = s * 0.46;
    const cy = 3.25 + h * 1.02;
    const cz = -1.32;
    if (h > 0.88) {
      // 吸管 + 奶盖高光
      if (rng.rand() < 0.35) {
        const [sx, sy, sz] = sampleSegment(rng, [cx, 4.22, cz], [cx + s * 0.08, 4.72, cz], 0.035);
        return [sx, sy, sz, 3.85, 1.55, 1.95, 0.94];
      }
      return [cx + r * Math.cos(a), cy, cz + r * Math.sin(a), 3.35, 3.15, 2.85, 0.90];
    }
    return [cx + r * Math.cos(a), cy, cz + r * Math.sin(a), 3.25, 2.38, 1.25, 0.92];
  }

  // 4. 头顶飘浮的巨型璀璨粉金爱心 + 两颗小爱心 (14%)
  const sub = rng.rand();
  if (sub < 0.72) {
    const [hx, hy, hz] = sampleHeart(rng, 0, 8.28, -0.25, 1.28, 0.24);
    return [hx, hy, hz, 3.95, 1.22, 1.82, 0.95];
  }
  const side = rng.rand() < 0.5 ? -1 : 1;
  const [hx, hy, hz] = sampleHeart(rng, side * 2.85, 7.65, -0.35, 0.55, 0.14);
  return [hx, hy, hz, 3.95, 2.35, 1.45, 0.94];
}

/**
 * 生成「建议 Cat」（圆滚滚橘白猫 + 标志性圆金眼镜 + 举爪指天 + 头顶发光灵感大灯泡 + 小木牌）
 */
function generateCatPoint(rng) {
  const pick = rng.rand();

  // 1. 胖嘟嘟猫头 (28%)
  if (pick < 0.28) {
    for (let attempt = 0; attempt < 5; attempt++) {
      const [x, y, z] = sampleEllipsoidShell(rng, 0, 5.75, 0.05, 1.88, 1.52, 1.50, 0.08);
      if (z < -0.92) {
        if (Math.hypot(x + 0.62, y - 5.82) < 0.23 || Math.hypot(x - 0.62, y - 5.82) < 0.23) continue;
        if (Math.hypot(x + 1.15, y - 5.45) < 0.28 || Math.hypot(x - 1.15, y - 5.45) < 0.28) {
          return [x, y, z, 3.7, 1.32, 1.55, 0.93];
        }
      }
      // 额头橘猫虎斑花纹
      if (y > 6.32 && Math.abs(x) < 1.35) {
        return [x, y, z, 3.35, 1.92, 0.88, 0.92];
      }
      return [x, y, z, 2.75, 2.62, 2.48, 0.86];
    }
  }

  // 2. 尖尖猫耳两只 + 粉色内耳 (9%)
  if (pick < 0.37) {
    const side = rng.rand() < 0.5 ? -1 : 1;
    const [x, y, z, h] = sampleCone(rng, side * 1.24, 6.82, 0.02, 0.58, 1.05, side * 0.22);
    if (z < -0.05 && h > 0.15 && h < 0.72) {
      return [x, y, z, 3.65, 1.55, 1.72, 0.92];
    }
    return [x, y, z, 3.32, 1.92, 0.88, 0.92];
  }

  // 3. 标志性圆金框眼镜 + 眼神高光 + 三根胡须 (10%)
  if (pick < 0.47) {
    const sub = rng.rand();
    if (sub < 0.68) {
      const side = rng.rand() < 0.5 ? -1 : 1;
      const [x, y, z] = sampleTorus(rng, side * 0.64, 5.82, -1.56, 0.52, 0.065, 'xy');
      return [x, y, z, 4.15, 3.15, 1.15, 0.96];
    }
    if (sub < 0.78) {
      // 镜梁
      const [x, y, z] = sampleSegment(rng, [-0.14, 5.84, -1.58], [0.14, 5.84, -1.58], 0.045);
      return [x, y, z, 4.15, 3.15, 1.15, 0.96];
    }
    // 两侧小胡须
    const side = rng.rand() < 0.5 ? -1 : 1;
    const row = Math.floor(rng.rand() * 3) - 1;
    const [x, y, z] = sampleSegment(
      rng,
      [side * 1.38, 5.55 + row * 0.16, -1.22],
      [side * 2.15, 5.55 + row * 0.28, -1.08],
      0.032
    );
    return [x, y, z, 3.45, 2.85, 1.75, 0.90];
  }

  // 4. 超级圆润胖橘大肚子 + 翘起橘纹尾巴 (26%)
  if (pick < 0.73) {
    if (rng.rand() < 0.88) {
      const [x, y, z] = sampleEllipsoidShell(rng, 0, 2.95, 0.12, 2.12, 1.88, 1.72, 0.09);
      const sideTabby = Math.abs(x) > 1.48 && Math.sin(y * 5.2) > 0.1;
      if (sideTabby) return [x, y, z, 3.25, 1.85, 0.82, 0.90];
      return [x, y, z, 2.68, 2.55, 2.42, 0.84];
    }
    // 翘起卷尾
    const t = rng.rand();
    const tx = 1.65 + t * 1.25;
    const ty = 1.65 + Math.pow(t, 1.35) * 1.95;
    const tz = 0.85 + Math.sin(t * 2.2) * 0.55;
    const stripe = Math.sin(t * 15) > 0;
    return [
      tx + rng.normal(0, 0.18),
      ty + rng.normal(0, 0.18),
      tz + rng.normal(0, 0.18),
      stripe ? 3.35 : 2.85,
      stripe ? 1.88 : 2.62,
      stripe ? 0.85 : 2.38,
      0.90,
    ];
  }

  // 5. 举起小爪爪指天 + 另一爪高举「建议牌」框框 (13%)
  if (pick < 0.86) {
    if (rng.rand() < 0.36) {
      const [x, y, z] = sampleSegment(rng, [-1.62, 4.15, -0.55], [-2.35, 5.88, -0.92], 0.25);
      return [x, y, z, 2.85, 2.55, 2.35, 0.88];
    }
    // 右侧小木牌杆与框
    const sub = rng.rand();
    if (sub < 0.22) {
      const [x, y, z] = sampleSegment(rng, [2.15, 3.85, -0.75], [2.52, 5.25, -0.92], 0.09);
      return [x, y, z, 3.15, 2.25, 1.25, 0.92];
    }
    // 牌子四周发光边框 + 柔和牌面
    const edge = rng.rand();
    const cx = 2.65;
    const cy = 5.95;
    const cz = -0.95;
    const w = 1.02;
    const h = 0.72;
    let lx, ly;
    if (edge < 0.65) {
      const s = Math.floor(rng.rand() * 4);
      const u = rng.between(-1, 1);
      if (s === 0) { lx = u * w; ly = h; }
      else if (s === 1) { lx = u * w; ly = -h; }
      else if (s === 2) { lx = -w; ly = u * h; }
      else { lx = w; ly = u * h; }
      return [cx + lx, cy + ly, cz + rng.normal(0, 0.04), 3.75, 2.85, 1.45, 0.94];
    }
    lx = rng.between(-w * 0.85, w * 0.85);
    ly = rng.between(-h * 0.8, h * 0.8);
    return [cx + lx, cy + ly, cz + rng.normal(0, 0.03), 2.55, 2.35, 1.85, 0.82];
  }

  // 6. 头顶闪耀「灵感大灯泡」+ 放射光芒 (14%)
  const sub = rng.rand();
  if (sub < 0.56) {
    // 灯泡玻璃球
    const [x, y, z] = sampleEllipsoidShell(rng, 0, 8.75, -0.15, 0.72, 0.76, 0.68, 0.12);
    return [x, y, z, 4.35, 3.45, 1.18, 0.96];
  }
  if (sub < 0.70) {
    // 灯泡螺旋灯座
    const [x, y, z] = sampleEllipsoidShell(rng, 0, 7.92, -0.15, 0.30, 0.24, 0.28, 0.14);
    return [x, y, z, 2.45, 2.55, 2.85, 0.90];
  }
  // 8 道光芒射线
  const idx = Math.floor(rng.rand() * 8);
  const angle = -0.35 + (idx / 7) * (Math.PI + 0.70);
  const dist = rng.between(0.95, 1.55);
  return [
    Math.cos(angle) * dist,
    8.78 + Math.sin(angle) * dist,
    -0.15 + rng.normal(0, 0.05),
    4.45, 3.65, 1.45, 0.98,
  ];
}

/**
 * 为给定的树体粒子数量生成指定萌宠雕塑的扁平 Float32Array 位置与色彩属性。
 */
export function buildMascotSculptureData(sculptureId, count) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 4);
  const seedMap = { puppy: 202701, bears: 202702, cat: 202703 };
  const rng = new RNG(seedMap[sculptureId] || 202799);
  const generator =
    sculptureId === 'puppy'
      ? generatePuppyPoint
      : sculptureId === 'bears'
        ? generateBearsPoint
        : generateCatPoint;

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
