/**
 * 2027 元旦萌宠邀请函 · 主题预设与画质档位配置
 * 每个主题包含 5 组 HDR 调色板颜色（供着色器平滑插值）、顶部星芒色彩、
 * 夜空渐变、地面薄雾、螺旋丝带色、以及界面祝福语与星光粒子色彩。
 */

export const THEMES = {
  newYearLantern: {
    id: 'newYearLantern',
    name: '元旦赤金',
    swatch: 'linear-gradient(135deg, #ffd584 0%, #ff6e6c 100%)',
    accent: '#ffd584',
    accentSoft: 'rgba(255, 213, 132, 0.25)',
    palette: [
      [2.85, 2.08, 0.92], // 0: 香槟鎏金主光
      [2.95, 0.92, 0.88], // 1: 灯笼暖珊瑚红
      [3.28, 3.04, 2.66], // 2: 暖月牙珍珠白
      [1.82, 0.56, 0.72], // 3: 绯红灯影内体积
      [3.95, 2.95, 1.38], // 4: 跨年璀璨烟花金
    ],
    starBody: [3.75, 2.48, 0.84],
    starCore: [9.8, 8.9, 6.9],
    skyBase: [0.008, 0.004, 0.011],
    skyGlow: [0.020, 0.008, 0.010],
    floorHaze: [0.036, 0.015, 0.012],
    ribbonColor: [3.05, 2.28, 1.48],
    textColor: '#fff3e4',
    textShadow: '0 1px 3px rgba(0,0,0,0.9), 0 0 8px #ffd584, 0 0 22px rgba(255, 110, 108, 0.65)',
    sparkColors: [
      [4.0, 3.0, 1.25],
      [3.9, 1.45, 1.35],
      [4.2, 3.9, 3.4],
    ],
  },
  pinkGold: {
    id: 'pinkGold',
    name: '小狗奶糖',
    swatch: 'linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)',
    accent: '#f9dda0',
    accentSoft: 'rgba(249, 221, 160, 0.24)',
    palette: [
      [2.35, 1.85, 0.96], // 0: 香槟金主光
      [2.15, 1.18, 1.72], // 1: 草莓奶霜粉
      [3.15, 2.86, 3.00], // 2: 棉花糖珍珠白
      [1.65, 0.78, 1.32], // 3: 樱花粉内体积
      [3.65, 2.85, 1.65], // 4: 仙女棒金星
    ],
    starBody: [3.55, 2.26, 0.75],
    starCore: [9.5, 8.6, 6.8],
    skyBase: [0.006, 0.004, 0.008],
    skyGlow: [0.016, 0.007, 0.009],
    floorHaze: [0.030, 0.015, 0.012],
    ribbonColor: [2.75, 2.18, 2.52],
    textColor: '#f7e4f0',
    textShadow: '0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc',
    sparkColors: [
      [3.8, 2.8, 1.4],
      [3.6, 2.1, 2.9],
      [4.2, 3.9, 3.5],
    ],
  },
  bubuCocoa: {
    id: 'bubuCocoa',
    name: '布布可可',
    swatch: 'linear-gradient(135deg, #f3ba72 0%, #c87447 100%)',
    accent: '#f7c985',
    accentSoft: 'rgba(247, 201, 133, 0.25)',
    palette: [
      [2.78, 1.92, 0.96], // 0: 焦糖琥珀金
      [2.28, 1.24, 0.74], // 1: 暖可可奶茶棕
      [3.22, 2.98, 2.58], // 2: 奶油奶盖白
      [1.62, 0.82, 0.56], // 3: 烘焙榛果暖棕
      [3.72, 1.86, 1.52], // 4: 蜜桃爱心星芒
    ],
    starBody: [3.65, 2.38, 0.92],
    starCore: [9.6, 8.9, 7.1],
    skyBase: [0.007, 0.005, 0.004],
    skyGlow: [0.018, 0.010, 0.005],
    floorHaze: [0.032, 0.018, 0.008],
    ribbonColor: [2.98, 2.24, 1.55],
    textColor: '#fff0dc',
    textShadow: '0 1px 2px #000, 0 0 6px #f7c985, 0 0 18px #c87447',
    sparkColors: [
      [3.9, 2.7, 1.3],
      [3.8, 1.9, 1.6],
      [4.2, 3.8, 3.2],
    ],
  },
  violetNebula: {
    id: 'violetNebula',
    name: '星夜幻紫',
    swatch: 'linear-gradient(135deg, #c9a0ff 0%, #7ce8d0 100%)',
    accent: '#dbb6ff',
    accentSoft: 'rgba(219, 182, 255, 0.24)',
    palette: [
      [1.92, 1.48, 2.85], // 0: 梦幻星月紫
      [1.35, 2.48, 2.45], // 1: 极光薄荷青
      [3.12, 2.86, 3.48], // 2: 月光银白
      [1.18, 0.72, 2.05], // 3: 深空靛紫
      [3.65, 2.85, 1.55], // 4: 灵感小灯泡暖金
    ],
    starBody: [2.95, 2.28, 3.75],
    starCore: [9.4, 9.0, 10.2],
    skyBase: [0.005, 0.004, 0.012],
    skyGlow: [0.013, 0.008, 0.023],
    floorHaze: [0.020, 0.014, 0.034],
    ribbonColor: [2.58, 2.15, 3.25],
    textColor: '#f3e7ff',
    textShadow: '0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #8e63ff',
    sparkColors: [
      [3.4, 2.4, 4.2],
      [1.8, 3.8, 3.4],
      [4.2, 3.5, 1.8],
    ],
  },
  // 兼容原仓库分享与单元测试的主题 ID
  auroraIce: {
    id: 'auroraIce',
    name: '冰蓝极光',
    swatch: 'linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)',
    accent: '#9eeeff',
    accentSoft: 'rgba(158, 238, 255, 0.24)',
    palette: [
      [1.35, 2.30, 2.85],
      [0.95, 2.35, 2.05],
      [2.85, 3.15, 3.45],
      [0.68, 1.28, 2.15],
      [2.60, 3.55, 3.85],
    ],
    starBody: [1.65, 2.85, 3.85],
    starCore: [8.4, 9.5, 10.2],
    skyBase: [0.003, 0.006, 0.011],
    skyGlow: [0.005, 0.013, 0.020],
    floorHaze: [0.008, 0.022, 0.036],
    ribbonColor: [1.85, 2.85, 3.35],
    textColor: '#e4f6ff',
    textShadow: '0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff',
    sparkColors: [
      [1.9, 3.4, 4.1],
      [1.6, 3.8, 3.1],
      [3.8, 4.1, 4.4],
    ],
  },
  classicEmerald: {
    id: 'classicEmerald',
    name: '经典绿金',
    swatch: 'linear-gradient(135deg, #f8d47b 0%, #37b874 100%)',
    accent: '#f8d47b',
    accentSoft: 'rgba(248, 212, 123, 0.24)',
    palette: [
      [2.55, 2.00, 0.88],
      [0.82, 2.05, 1.18],
      [3.15, 2.95, 2.35],
      [0.48, 1.38, 0.76],
      [3.65, 1.72, 1.15],
    ],
    starBody: [3.65, 2.35, 0.72],
    starCore: [9.8, 8.9, 6.5],
    skyBase: [0.004, 0.007, 0.005],
    skyGlow: [0.007, 0.015, 0.008],
    floorHaze: [0.020, 0.024, 0.009],
    ribbonColor: [2.95, 2.48, 1.48],
    textColor: '#fdf2d6',
    textShadow: '0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35',
    sparkColors: [
      [3.9, 2.9, 1.1],
      [1.6, 3.3, 1.9],
      [4.0, 2.0, 1.4],
    ],
  },
};

export const THEME_ORDER = ['newYearLantern', 'pinkGold', 'bubuCocoa', 'violetNebula'];

export const QUALITY_PRESETS = {
  low: {
    id: 'low',
    label: '流畅',
    scaleDesktop: 0.16,
    scaleMobile: 0.12,
    maxDpr: 1.0,
    maxDim: 1280,
    sizeBoost: 1.24,
  },
  medium: {
    id: 'medium',
    label: '标准',
    scaleDesktop: 0.30,
    scaleMobile: 0.20,
    maxDpr: 1.25,
    maxDim: 1600,
    sizeBoost: 1.14,
  },
  high: {
    id: 'high',
    label: '精细',
    scaleDesktop: 0.56,
    scaleMobile: 0.35,
    maxDpr: 1.5,
    maxDim: 1920,
    sizeBoost: 1.04,
  },
};
