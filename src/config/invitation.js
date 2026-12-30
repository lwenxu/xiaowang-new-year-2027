/**
 * 2027 元旦三天假期 · 致小王的萌宠星河邀请函内容与互动剧本
 */

export const INVITE_TARGET_TIME = '2027-01-01T00:00:00+08:00';
export const INVITE_RECIPIENT = '小王';

export const SCULPTURE_MODES = [
  { id: 'tree', icon: '🎄', label: '星愿树', title: '2027 萌宠星愿树', themeHint: 'newYearLantern' },
  { id: 'puppy', icon: '🐶', label: '线条小狗', title: '线条小狗 · 元旦撒欢', themeHint: 'pinkGold' },
  { id: 'bears', icon: '🐻', label: '布布一二', title: '布布和一二 · 逛吃贴贴', themeHint: 'bubuCocoa' },
  { id: 'cat', icon: '🐱', label: '建议Cat', title: '建议 Cat · 本喵有一计', themeHint: 'violetNebula' },
];

export const MASCOT_ACTORS = [
  {
    id: 'puppy',
    name: '线条小狗',
    chapterId: 'day1',
    image: 'images/sticker-puppy.png',
    position: [4.55, 1.85, -3.55],
    scale: 2.85,
    bobSpeed: 2.35,
    bobAmp: 0.24,
    tiltAmp: 0.08,
    phase: 0.2,
    haloColor: '#ffd584',
    quotes: [
      '小王！2027 第一天不许赖床，快跟小狗出来撒欢！',
      '火锅咕嘟咕嘟响，爆米花管够，就差小王入座啦～',
      '点我一下，新年好运和快乐直接翻倍旺旺旺！',
      '小白和小金毛已经戴好派对帽等你咯 🥳',
    ],
  },
  {
    id: 'bears',
    name: '布布和一二',
    chapterId: 'day2',
    image: 'images/sticker-bubu-yier.png',
    position: [0.0, 1.62, -4.85],
    scale: 2.75,
    bobSpeed: 1.95,
    bobAmp: 0.18,
    tiltAmp: 0.065,
    phase: 2.1,
    haloColor: '#ff9ec4',
    quotes: [
      '布布负责干饭买单奶茶，一二负责拍大片，小王负责开心！',
      '元旦第二天一起逛夜市看摩天轮，快乐不打烊～',
      '两杯波霸奶茶干杯！小王这三天必须和我们贴贴 🧋',
      '答应布布，2027 的好心情从这三天小长假开始！',
    ],
  },
  {
    id: 'cat',
    name: '建议 Cat',
    chapterId: 'day3',
    image: 'images/sticker-advice-cat.png',
    signText: '建议一起玩!',
    position: [-4.55, 1.90, -3.55],
    scale: 2.85,
    bobSpeed: 2.15,
    bobAmp: 0.20,
    tiltAmp: 0.055,
    phase: 4.0,
    haloColor: '#98f0df',
    quotes: [
      '本喵有一计：元旦三天假期全勤一起玩，血赚不亏！',
      '经本喵精密测算，小王赴约后 2027 幸运值将飙升至 100% 💡',
      '周日慢悠悠喝拿铁、吃草莓蛋糕、拆新年小盲盒，完美收官！',
      '严肃提醒：拒绝一只戴眼镜的建议猫，后果是会被小狗追着撒娇。',
    ],
  },
];

export const INVITATION_CHAPTERS = [
  {
    id: 'intro',
    tab: '序章',
    sculpture: 'tree',
    dateBadge: '2027.01.01 — 01.03 · 元旦三天',
    mascotImage: 'images/scene-group-fireworks.jpg',
    mascotTag: '✨ 三大萌宠天团联合发出',
    title: '小王，元旦三天一起玩呀！',
    quote: '“2026 的忙碌一键清空，2027 的第一个三天小长假，线条小狗、布布和一二、还有建议 Cat 已经帮你把快乐排满啦！”',
    highlights: [
      { icon: '🍲', label: 'Day 1 暖冬干饭', desc: '睡到自然醒 + 热辣火锅 + 贺岁大片' },
      { icon: '🎡', label: 'Day 2 逛吃游园', desc: 'Citywalk 奶茶 + 游戏局 + 夜市烟火' },
      { icon: '☕', label: 'Day 3 懒人充电', desc: '冬日咖啡甜品 + 互换盲盒 + 满电收假' },
    ],
    tip: '💡 点击 3D 舞台上的萌宠，会有惊喜冒泡和 8 万粒子变形动效！',
  },
  {
    id: 'day1',
    tab: 'Day 1',
    sculpture: 'puppy',
    dateBadge: '2027.01.01 · 周五 · 元旦',
    mascotImage: 'images/scene-day1-hotpot.jpg',
    mascotTag: '🐶 线条小狗主理 · 撒欢干饭日',
    title: '新年第一天，热热闹闹见个面',
    quote: '“小王！别一个人躺平刷手机啦，小白和小金毛已经点好仙女棒，等你一起开启 2027 第一份快乐！”',
    activities: [
      { id: 'd1-sleep', icon: '☀️', label: '睡到自然醒再集合', sub: '绝不当特种兵，松弛感拉满', defaultChecked: true },
      { id: 'd1-hotpot', icon: '🍲', label: '热气腾腾暖冬火锅 / 烤肉局', sub: '2027 第一顿必须香迷糊', defaultChecked: true },
      { id: 'd1-movie', icon: '🎬', label: '元旦档电影 + 焦糖爆米花', sub: '选一部最想看的快乐贺岁片', defaultChecked: true },
      { id: 'd1-sparkler', icon: '✨', label: '夜游拍合照 · 玩仙女棒', sub: '留住新年第一晚的星光瞬间', defaultChecked: false },
    ],
  },
  {
    id: 'day2',
    tab: 'Day 2',
    sculpture: 'bears',
    dateBadge: '2027.01.02 · 周六 · 狂欢',
    mascotImage: 'images/scene-day2-carnival.jpg',
    mascotTag: '🐻🐼 布布和一二主理 · 逛吃暴走日',
    title: '逛吃逛吃，快乐额度拉到 200%',
    quote: '“布布负责拎奶茶找好吃的，一二负责狂按快门出大片，小王今天的 KPI 就是玩到不想回家！”',
    activities: [
      { id: 'd2-walk', icon: '🧋', label: '宝藏街区 Citywalk + 奶茶续命', sub: '边逛边打卡可爱小店与冬日市集', defaultChecked: true },
      { id: 'd2-game', icon: '🎮', label: '电玩城 / 桌游 / 密室大乱斗', sub: '看看谁是 2027 开年游戏王', defaultChecked: true },
      { id: 'd2-ferris', icon: '🎡', label: '傍晚看落日 · 逛灯火夜市', sub: '吹着冬日微风拍氛围感大片', defaultChecked: true },
      { id: 'd2-bbq', icon: '🍢', label: '暖心夜宵 / 甜品局加场', sub: '假期定律：晚上吃的那顿最香', defaultChecked: false },
    ],
  },
  {
    id: 'day3',
    tab: 'Day 3',
    sculpture: 'cat',
    dateBadge: '2027.01.03 · 周日 · 治愈',
    mascotImage: 'images/scene-day3-cafe.jpg',
    mascotTag: '🐱 建议 Cat 主理 · 懒洋洋充电日',
    title: '本喵有一计：把治愈留到最后一刻',
    quote: '“本喵经精密计算后郑重建议：周日放慢节奏喝杯热拿铁、互相拆个新年小礼物，把好心情充到 100% 再收假！”',
    activities: [
      { id: 'd3-cafe', icon: '☕', label: '窗边暖阳下午茶 / 撸猫猫咖', sub: '热拿铁 + 草莓蛋糕，温柔治愈', defaultChecked: true },
      { id: 'd3-gift', icon: '🎁', label: '互换 2027 新年小盲盒', sub: '不贵但走心，拆出整年好运气', defaultChecked: true },
      { id: 'd3-photo', icon: '📸', label: '整理三天搞笑丑照 + 写新年心愿', sub: '立下 2027 一起去玩的下一个 Flag', defaultChecked: true },
      { id: 'd3-chill', icon: '🔋', label: '舒舒服服满血收假', sub: '元旦余额清零，快乐无限续航', defaultChecked: false },
    ],
  },
  {
    id: 'rsvp',
    tab: '签收',
    sculpture: 'tree',
    dateBadge: 'VIP INVITATION · 致小王',
    mascotImage: 'images/scene-group-fireworks.jpg',
    mascotTag: '🎟️ 2027 元旦专属赴约签收台',
    title: '小王，这份三天快乐企划签收吗？',
    quote: '“点击同意立刻点亮 2027 专属跨年烟花秀，并生成你的元旦三天 VIP 快乐通行证（可保存纪念图）！”',
  },
];

export const DODGE_REACTIONS = [
  {
    mascotId: 'puppy',
    badge: '🐶 线条小狗委屈巴巴',
    text: '小王你真的忍心拒绝戴派对帽的小狗吗 🥺 再点一下右边嘛！',
    btnLabel: '我再犹豫一下下…',
  },
  {
    mascotId: 'bears',
    badge: '🐻 布布一把拉住衣角',
    text: '奶茶三分糖去冰加波霸都给你想好了！不许点拒绝 🧋',
    btnLabel: '其实我有点动心…',
  },
  {
    mascotId: 'cat',
    badge: '🐱 建议 Cat 紧急举牌',
    text: '本喵严正建议：立刻撤回刚才的想法，点击发光按钮直接血赚！',
    btnLabel: '别劝了别劝了…',
  },
  {
    mascotId: 'bears',
    badge: '🐼 一二发出快乐预警',
    text: '警报！拒绝本次邀约将导致 2027 元旦快乐值直降 99% ⚠️',
    btnLabel: '快按不住同意键了',
  },
  {
    mascotId: 'puppy',
    badge: '🎉 全员萌宠包围成功',
    text: '逃跑失败！五大萌宠已一致投票通过：小王元旦三天必须出席！',
    btnLabel: '😆 好啦好啦我一定去！',
    surrender: true,
  },
];

// 默认预装到 3D 圆形星河画廊与粒子照片烟花秀的 7 张萌宠剧照（优先走阿里云 OSS）
export const DEFAULT_GALLERY_CARDS = [
  { id: 'preset-group', relPath: 'images/scene-group-fireworks.jpg', title: '五大萌宠跨年烟花夜' },
  { id: 'preset-day1', relPath: 'images/scene-day1-hotpot.jpg', title: 'Day 1 · 线条小狗暖冬火锅局' },
  { id: 'preset-day2', relPath: 'images/scene-day2-carnival.jpg', title: 'Day 2 · 布布一二夜市摩天轮' },
  { id: 'preset-day3', relPath: 'images/scene-day3-cafe.jpg', title: 'Day 3 · 建议 Cat 懒洋洋下午茶' },
  { id: 'preset-puppy', relPath: 'images/sticker-puppy.png', title: '线条小狗派对邀约' },
  { id: 'preset-bears', relPath: 'images/sticker-bubu-yier.png', title: '布布和一二干杯奶茶' },
  { id: 'preset-cat', relPath: 'images/sticker-advice-cat.png', title: '建议 Cat · 建议一起玩!' },
];
