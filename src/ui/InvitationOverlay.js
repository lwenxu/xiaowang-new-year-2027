import {
  INVITE_TARGET_TIME,
  INVITE_RECIPIENT,
  SCULPTURE_MODES,
  INVITATION_CHAPTERS,
  DODGE_REACTIONS,
  BUDGET_SUMMARY,
} from '../config/invitation.js';
import { applyImageWithFallback, loadImageWithFallback } from '../config/cdn.js';

const STORAGE_PICKS_KEY = 'xiaowang_ny2027_picks_v2';
const STORAGE_RSVP_KEY = 'xiaowang_ny2027_rsvp_v2';

function defaultPickedSet() {
  const set = new Set();
  for (const ch of INVITATION_CHAPTERS) {
    for (const act of ch.activities || []) {
      if (act.defaultChecked) set.add(act.id);
    }
  }
  return set;
}

function loadPickedSet() {
  try {
    const raw = localStorage.getItem(STORAGE_PICKS_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return new Set(arr);
    }
  } catch {}
  return defaultPickedSet();
}

function loadRsvpState() {
  try {
    const raw = localStorage.getItem(STORAGE_RSVP_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { accepted: false, note: '', acceptedAt: '' };
}

function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

async function renderVipPassCanvas({ pickedIds, note }) {
  const W = 900;
  const H = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // 1. 午夜星河绒面背景渐变
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#130a24');
  bg.addColorStop(0.5, '#1d102c');
  bg.addColorStop(1, '#261020');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 暖金星光光晕
  const rad1 = ctx.createRadialGradient(W * 0.5, 290, 20, W * 0.5, 290, 420);
  rad1.addColorStop(0, 'rgba(255, 213, 132, 0.28)');
  rad1.addColorStop(0.55, 'rgba(255, 110, 108, 0.10)');
  rad1.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = rad1;
  ctx.fillRect(0, 0, W, H);

  // 点缀星尘
  for (let i = 0; i < 85; i++) {
    const sx = ((i * 197 + 43) % (W - 80)) + 40;
    const sy = ((i * 313 + 71) % (H - 80)) + 40;
    const sr = (i % 4 === 0) ? 2.4 : 1.3;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 218, 146, 0.72)' : 'rgba(255, 244, 232, 0.45)';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. 票券双层鎏金边框 + 两侧撕口凹槽
  const pad = 38;
  ctx.save();
  roundRectPath(ctx, pad, pad, W - pad * 2, H - pad * 2, 34);
  ctx.fillStyle = 'rgba(18, 12, 30, 0.78)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(255, 213, 132, 0.65)';
  ctx.stroke();

  roundRectPath(ctx, pad + 12, pad + 12, W - (pad + 12) * 2, H - (pad + 12) * 2, 26);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(255, 213, 132, 0.28)';
  ctx.stroke();
  ctx.restore();

  // 3. 顶部抬头
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd584';
  ctx.font = '600 22px system-ui, -apple-system, "PingFang SC", sans-serif';
  ctx.fillText('✦  2027 HANGZHOU NEW YEAR · VIP PASS  ✦', W / 2, 108);

  ctx.fillStyle = '#fff5e6';
  ctx.font = '800 46px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
  ctx.fillText(`致${INVITE_RECIPIENT} · 杭州跨年 3.5 天通行证`, W / 2, 174);

  ctx.fillStyle = 'rgba(255, 232, 200, 0.80)';
  ctx.font = '500 21px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('2026.12.31 晚 — 2027.01.03  ·  零绕路高性价比全勤有效', W / 2, 218);

  // 4. 加载三大萌宠透明立绘并排展示（线条小狗 / 一二布布 / Jellycat）
  const stickerPaths = [
    'images/sticker-puppy.png',
    'images/sticker-bubu-yier.png',
    'images/sticker-jellycat.png',
  ];
  const loaded = await Promise.all(
    stickerPaths.map((p) => loadImageWithFallback(p).then((r) => r.img).catch(() => null))
  );
  const slotXs = [206, 450, 694];
  loaded.forEach((img, idx) => {
    const cx = slotXs[idx];
    const cy = 342;
    const halo = ctx.createRadialGradient(cx, cy, 18, cx, cy, 108);
    halo.addColorStop(0, idx === 1 ? 'rgba(255, 162, 198, 0.34)' : 'rgba(255, 213, 132, 0.30)');
    halo.addColorStop(1, 'rgba(255, 213, 132, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, 108, 0, Math.PI * 2);
    ctx.fill();
    if (img) {
      const sz = idx === 2 ? 216 : 194;
      ctx.drawImage(img, cx - sz / 2, cy - sz / 2, sz, sz);
    }
  });

  // 票券虚线分割线 + 左右半圆撕口
  const splitY = 468;
  ctx.save();
  ctx.setLineDash([10, 10]);
  ctx.strokeStyle = 'rgba(255, 213, 132, 0.42)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad + 24, splitY);
  ctx.lineTo(W - pad - 24, splitY);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#180d25';
  for (const nx of [pad, W - pad]) {
    ctx.beginPath();
    ctx.arc(nx, splitY, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 213, 132, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // 5. 四段杭州 3.5 天精选行程卡片（今晚 12.31 + Day 1 + Day 2 + Day 3）
  const dayChapters = INVITATION_CHAPTERS.filter((c) => c.activities);
  let y = 500;
  for (const ch of dayChapters) {
    const picked = ch.activities.filter((a) => pickedIds.has(a.id));
    const list = picked.length ? picked : ch.activities.slice(0, 2);
    const boxH = 128;

    roundRectPath(ctx, 76, y, W - 152, boxH, 18);
    ctx.fillStyle = 'rgba(255, 240, 220, 0.065)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 213, 132, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffd584';
    ctx.font = '700 22px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(`${ch.dateBadge}  ·  ${ch.title}`, 102, y + 38);

    ctx.fillStyle = '#fff3e4';
    ctx.font = '500 19px "PingFang SC", "Microsoft YaHei", sans-serif';
    const itemsText = list.map((a) => `${a.icon} ${a.label.replace(/（.*?）/g, '')}`);
    const line1 = itemsText.slice(0, 2).join('   ');
    const line2 = itemsText.slice(2, 4).join('   ');
    ctx.fillText(line1, 102, y + 76);
    if (line2) ctx.fillText(line2, 102, y + 108);
    y += boxH + 14;
  }

  // 6. 备注条与底部盖章
  const footerY = y + 8;
  roundRectPath(ctx, 76, footerY, W - 152, 92, 16);
  ctx.fillStyle = 'rgba(255, 110, 108, 0.12)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 140, 136, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffbfa8';
  ctx.font = '600 19px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('💌 小王的跨年许愿留言（双人 3.5 天全包预估 ¥1,690–1,980）：', 102, footerY + 35);
  ctx.fillStyle = '#fff5e6';
  ctx.font = '500 20px "PingFang SC", "Microsoft YaHei", sans-serif';
  const noteText = (note || '').trim() || '今晚 18:00 出发！花灯飘雪摇橹温泉全拿下～';
  ctx.fillText(noteText.slice(0, 26), 102, footerY + 71);

  // 红色鎏金认证印章
  ctx.save();
  ctx.translate(W - 172, footerY + 46);
  ctx.rotate(-0.22);
  ctx.beginPath();
  ctx.arc(0, 0, 58, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 86, 86, 0.18)';
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#ff7b78';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd584';
  ctx.font = '800 21px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('已签收赴约', 0, -4);
  ctx.fillStyle = '#ff9a96';
  ctx.font = '700 15px system-ui, sans-serif';
  ctx.fillText('2027 VIP ✓', 0, 21);
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255, 224, 184, 0.56)';
  ctx.font = '500 18px system-ui, "PingFang SC", sans-serif';
  ctx.fillText('线条小狗 · 一二布布 · Jellycat 联合盖章签发  |  截图发给我即可锁座！', W / 2, H - 68);

  return canvas;
}

export class InvitationOverlay {
  constructor({ experience, sound, onCelebrate, onThemeHint }) {
    this.experience = experience;
    this.sound = sound;
    this.onCelebrate = onCelebrate || (() => {});
    this.onThemeHint = onThemeHint || (() => {});

    this.panelEl = document.getElementById('invite-panel');
    this.tabsEl = document.getElementById('invite-tabs');
    this.bodyEl = document.getElementById('invite-body');
    this.btnToggleEl = document.getElementById('btn-invite-toggle');
    this.btnExpandEl = document.getElementById('btn-invite-expand');
    this.btnPrevEl = document.getElementById('btn-invite-prev');
    this.btnNextEl = document.getElementById('btn-invite-next');
    this.countdownEl = document.getElementById('ny-countdown');
    this.dockEl = document.getElementById('sculpture-dock');
    this.bubbleEl = document.getElementById('mascot-bubble');
    this.bubbleNameEl = document.getElementById('mascot-bubble-name');
    this.bubbleTextEl = document.getElementById('mascot-bubble-text');

    this.passModalEl = document.getElementById('vip-pass-modal');
    this.passPreviewWrap = document.getElementById('vip-pass-preview');
    this.btnPassClose = document.getElementById('btn-pass-close');
    this.btnPassDownload = document.getElementById('btn-pass-download');
    this.btnPassFireworks = document.getElementById('btn-pass-fireworks');

    this.chapterIdx = 0;
    this.collapsed = false;
    this.pickedIds = loadPickedSet();
    this.rsvp = loadRsvpState();
    this.dodgeCount = 0;
    this.bubbleTimer = 0;
    this.countdownTimer = 0;
    this.lastPassCanvas = null;

    this._initDock();
    this._initTabs();
    this._initEvents();
    this._startCountdown();
    this.renderChapter(0, { syncSculpture: false });
    this._syncStageOffset();
  }

  _initDock() {
    if (!this.dockEl) return;
    this.dockButtons = new Map();
    const frag = document.createDocumentFragment();
    for (const item of SCULPTURE_MODES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dock-btn';
      btn.dataset.sculpture = item.id;
      btn.title = item.title;
      btn.innerHTML = `<span class="dock-ico" aria-hidden="true">${item.icon}</span><span class="dock-lbl">${item.label}</span>`;
      btn.addEventListener('click', () => {
        this.selectSculpture(item.id, { syncChapter: true, poke: item.id !== 'tree' });
      });
      frag.appendChild(btn);
      this.dockButtons.set(item.id, btn);
    }

    const divider = document.createElement('span');
    divider.className = 'dock-sep';
    divider.setAttribute('aria-hidden', 'true');
    frag.appendChild(divider);

    const fwBtn = document.createElement('button');
    fwBtn.type = 'button';
    fwBtn.id = 'btn-dock-fireworks';
    fwBtn.className = 'dock-btn dock-btn-festive';
    fwBtn.innerHTML = `<span class="dock-ico" aria-hidden="true">🎆</span><span class="dock-lbl">烟花秀</span>`;
    fwBtn.addEventListener('click', () => {
      this.onCelebrate({ openPass: false, mode: 'photo' });
    });
    frag.appendChild(fwBtn);
    this.dockFireworksBtn = fwBtn;

    this.dockEl.replaceChildren(frag);
    this.syncDockActive('tree');
  }

  _initTabs() {
    if (!this.tabsEl) return;
    this.tabButtons = [];
    const frag = document.createDocumentFragment();
    INVITATION_CHAPTERS.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'invite-tab';
      btn.textContent = ch.tab;
      btn.addEventListener('click', () => {
        this.renderChapter(idx, { syncSculpture: true });
      });
      frag.appendChild(btn);
      this.tabButtons.push(btn);
    });
    this.tabsEl.replaceChildren(frag);
  }

  _initEvents() {
    this.btnToggleEl?.addEventListener('click', () => this.setCollapsed(true));
    this.btnExpandEl?.addEventListener('click', () => this.setCollapsed(false));

    this.btnPrevEl?.addEventListener('click', () => {
      const prev = (this.chapterIdx - 1 + INVITATION_CHAPTERS.length) % INVITATION_CHAPTERS.length;
      this.renderChapter(prev, { syncSculpture: true });
    });
    this.btnNextEl?.addEventListener('click', () => {
      const next = (this.chapterIdx + 1) % INVITATION_CHAPTERS.length;
      this.renderChapter(next, { syncSculpture: true });
    });

    this.countdownEl?.addEventListener('click', () => {
      this.experience.celebrateMascots(5.5);
      this.onCelebrate({ openPass: false, mode: 'text' });
    });

    this.btnPassClose?.addEventListener('click', () => this.closePassModal());
    this.passModalEl?.addEventListener('click', (e) => {
      if (e.target === this.passModalEl) this.closePassModal();
    });
    this.btnPassDownload?.addEventListener('click', () => this._downloadPass());
    this.btnPassFireworks?.addEventListener('click', () => {
      this.closePassModal();
      this.onCelebrate({ openPass: false, mode: 'photo' });
    });

    window.addEventListener('resize', () => this._syncStageOffset());
  }

  _startCountdown() {
    if (!this.countdownEl) return;
    const targetMs = new Date(INVITE_TARGET_TIME).getTime();
    const pad2 = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');
    const update = () => {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        this.countdownEl.innerHTML = `<span class="cd-dot"></span><span>🎉 2027 元旦快乐 · 假期游玩模式 ON!</span>`;
        return;
      }
      const totalSec = Math.floor(diff / 1000);
      const d = Math.floor(totalSec / 86400);
      const h = Math.floor((totalSec % 86400) / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;
      const dayPart = d > 0 ? `${d}天 ` : '';
      this.countdownEl.innerHTML = `<span class="cd-dot"></span><span>距 2027 元旦 <strong>${dayPart}${pad2(h)}:${pad2(m)}:${pad2(s)}</strong> · 点我放烟花</span>`;
    };
    update();
    this.countdownTimer = setInterval(update, 1000);
  }

  setCollapsed(collapsed) {
    this.collapsed = Boolean(collapsed);
    this.panelEl?.classList.toggle('is-collapsed', this.collapsed);
    this.btnExpandEl?.classList.toggle('hidden', !this.collapsed);
    document.body.classList.toggle('invite-panel-collapsed', this.collapsed);
    this._syncStageOffset();
  }

  setHiddenForShow(hidden) {
    document.body.classList.toggle('invite-cinema-mode', Boolean(hidden));
  }

  _syncStageOffset() {
    const w = window.innerWidth;
    // 相机在 -Z 侧望向 +Z，相机右侧为 -X：偏移 -2.45 可把 3D 舞台居中展示在左侧开阔区，避开右侧邀请函卡片
    if (!this.collapsed && w >= 980) {
      this.experience.setStageOffsetX(-2.45);
      this.experience.setStageOffsetY(0);
    } else if (!this.collapsed && w <= 860) {
      // 移动端展开底部邀请函抽屉时，把 3D 舞台视点略往下移让萌宠与星愿树居中展现在上半屏
      this.experience.setStageOffsetX(0);
      this.experience.setStageOffsetY(-1.85);
    } else {
      this.experience.setStageOffsetX(0);
      this.experience.setStageOffsetY(0);
    }
  }

  syncDockActive(sculptureId) {
    if (!this.dockButtons) return;
    for (const [id, btn] of this.dockButtons) {
      btn.classList.toggle('active', id === sculptureId);
    }
  }

  selectSculpture(sculptureId, { syncChapter = false, poke = false } = {}) {
    const changed = this.experience.setSculpture(sculptureId);
    this.syncDockActive(sculptureId);
    if (changed) {
      this.sound?.playSfx('theme');
    }
    const mode = SCULPTURE_MODES.find((m) => m.id === sculptureId);
    if (mode?.themeHint) {
      this.onThemeHint(mode.themeHint);
    }
    if (poke && sculptureId !== 'tree') {
      const hit = this.experience.pokeMascot(sculptureId);
      if (hit) this.showMascotBubble(hit.name, hit.text);
    }
    if (syncChapter) {
      const matchIdx = INVITATION_CHAPTERS.findIndex((c) => c.sculpture === sculptureId);
      if (matchIdx !== -1 && matchIdx !== this.chapterIdx) {
        this.renderChapter(matchIdx, { syncSculpture: false });
      }
    }
  }

  handleMascotPoke(hit) {
    if (!hit) return;
    this.sound?.playSfx('flip');
    this.showMascotBubble(hit.name, hit.text);
    this.experience.setSculpture(hit.id);
    this.syncDockActive(hit.id);
    const mode = SCULPTURE_MODES.find((m) => m.id === hit.id);
    if (mode?.themeHint) this.onThemeHint(mode.themeHint);
    const idx = INVITATION_CHAPTERS.findIndex((c) => c.id === hit.chapterId);
    if (idx !== -1) {
      this.renderChapter(idx, { syncSculpture: false });
    }
  }

  showMascotBubble(name, text, durationMs = 4600) {
    if (!this.bubbleEl) return;
    clearTimeout(this.bubbleTimer);
    this.bubbleNameEl.textContent = name;
    this.bubbleTextEl.textContent = text;
    this.bubbleEl.classList.remove('hidden');
    this.bubbleEl.classList.remove('pop-in');
    void this.bubbleEl.offsetWidth;
    this.bubbleEl.classList.add('pop-in');
    this.bubbleTimer = setTimeout(() => {
      this.bubbleEl.classList.add('hidden');
    }, durationMs);
  }

  hideMascotBubble() {
    clearTimeout(this.bubbleTimer);
    this.bubbleEl?.classList.add('hidden');
  }

  updateBubblePosition(screenPos) {
    if (!this.bubbleEl || this.bubbleEl.classList.contains('hidden')) return;
    if (this.experience.mode !== 'TREE') {
      this.hideMascotBubble();
      return;
    }
    if (!screenPos) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // 留足右侧邀请函宽度（364px + 间距）+ 气泡半宽（145px），移动端限定在抽屉上方
    const maxX = vw >= 980 && !this.collapsed ? vw - 560 : vw - 148;
    const maxY = vw <= 860 && !this.collapsed ? vh * 0.45 : vh - 150;
    const x = Math.max(142, Math.min(maxX, screenPos.x));
    const y = Math.max(106, Math.min(maxY, screenPos.y - 18));
    this.bubbleEl.style.left = `${x.toFixed(1)}px`;
    this.bubbleEl.style.top = `${y.toFixed(1)}px`;
  }

  _savePicks() {
    try {
      localStorage.setItem(STORAGE_PICKS_KEY, JSON.stringify([...this.pickedIds]));
    } catch {}
  }

  _saveRsvp() {
    try {
      localStorage.setItem(STORAGE_RSVP_KEY, JSON.stringify(this.rsvp));
    } catch {}
  }

  renderChapter(index, { syncSculpture = true } = {}) {
    const idx = Math.max(0, Math.min(INVITATION_CHAPTERS.length - 1, index));
    this.chapterIdx = idx;
    const ch = INVITATION_CHAPTERS[idx];

    this.tabButtons?.forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
    });

    if (syncSculpture && ch.sculpture) {
      this.selectSculpture(ch.sculpture, {
        syncChapter: false,
        poke: ch.sculpture !== 'tree',
      });
    }

    if (this.btnPrevEl) {
      this.btnPrevEl.textContent = idx === 0 ? '◀ 签收页' : `◀ ${INVITATION_CHAPTERS[idx - 1].tab}`;
    }
    if (this.btnNextEl) {
      this.btnNextEl.textContent =
        idx === INVITATION_CHAPTERS.length - 1
          ? '回到序章 ↺'
          : `${INVITATION_CHAPTERS[idx + 1].tab} ▶`;
    }

    if (!this.bodyEl) return;
    const container = document.createElement('div');
    container.className = 'invite-chapter-view';

    // 1. 顶部插画横幅
    const hero = document.createElement('div');
    hero.className = 'invite-hero-card';
    const heroImg = document.createElement('img');
    heroImg.className = 'invite-hero-img';
    heroImg.alt = ch.title;
    applyImageWithFallback(heroImg, ch.mascotImage);
    const heroOverlay = document.createElement('div');
    heroOverlay.className = 'invite-hero-overlay';
    heroOverlay.innerHTML = `
      <span class="invite-date-pill">${ch.dateBadge}</span>
      <span class="invite-host-tag">${ch.mascotTag}</span>
    `;
    hero.append(heroImg, heroOverlay);
    container.appendChild(hero);

    // 2. 标题与萌宠台词气泡
    const titleEl = document.createElement('h2');
    titleEl.className = 'invite-title';
    titleEl.textContent = ch.title;
    container.appendChild(titleEl);

    const quoteEl = document.createElement('p');
    quoteEl.className = 'invite-quote';
    quoteEl.textContent = ch.quote;
    container.appendChild(quoteEl);

    // 3. 序章亮点列表
    if (ch.highlights) {
      const hlList = document.createElement('div');
      hlList.className = 'invite-highlights';
      ch.highlights.forEach((h, i) => {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'invite-hl-row';
        row.innerHTML = `
          <span class="invite-hl-ico">${h.icon}</span>
          <span class="invite-hl-main">
            <strong>${h.label}</strong>
            <small>${h.desc}</small>
          </span>
          <span class="invite-hl-arrow">›</span>
        `;
        row.addEventListener('click', () => {
          this.renderChapter(i + 1, { syncSculpture: true });
        });
        hlList.appendChild(row);
      });
      container.appendChild(hlList);

      if (ch.tip) {
        const tip = document.createElement('div');
        tip.className = 'invite-tip';
        tip.textContent = ch.tip;
        container.appendChild(tip);
      }
    }

    // 4. 每日可勾选行程清单（含时间节点与省钱预算条）
    if (ch.activities) {
      if (ch.budgetBadge) {
        const bPill = document.createElement('div');
        bPill.className = 'invite-budget-pill';
        bPill.textContent = ch.budgetBadge;
        container.appendChild(bPill);
      }

      const sectionHead = document.createElement('div');
      sectionHead.className = 'invite-list-head';
      sectionHead.innerHTML = `<span>点击可勾选/调整，自动同步到专属通行证</span>`;
      container.appendChild(sectionHead);

      const list = document.createElement('div');
      list.className = 'invite-activities';
      for (const act of ch.activities) {
        const checked = this.pickedIds.has(act.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `invite-act-item${checked ? ' is-picked' : ''}`;
        btn.setAttribute('aria-pressed', String(checked));
        const timeTag = act.time ? `<span class="act-time">${act.time}</span>` : '';
        btn.innerHTML = `
          <span class="act-ico">${act.icon}</span>
          <span class="act-copy">
            <span class="act-head-line">${timeTag}<strong>${act.label}</strong></span>
            <small>${act.sub}</small>
          </span>
          <span class="act-check" aria-hidden="true">${checked ? '✓' : '+'}</span>
        `;
        btn.addEventListener('click', () => {
          if (this.pickedIds.has(act.id)) {
            this.pickedIds.delete(act.id);
          } else {
            this.pickedIds.add(act.id);
          }
          this._savePicks();
          const nowChecked = this.pickedIds.has(act.id);
          btn.classList.toggle('is-picked', nowChecked);
          btn.setAttribute('aria-pressed', String(nowChecked));
          btn.querySelector('.act-check').textContent = nowChecked ? '✓' : '+';
          this.sound?.playSfx('flip');
        });
        list.appendChild(btn);
      }
      container.appendChild(list);
    }

    // 5. 签收赴约终章（含 3.5 天双人精打细算总账 & 调皮逃跑按钮 & 盛大烟花 & VIP 通行证）
    if (ch.id === 'rsvp') {
      const budgetCard = document.createElement('div');
      budgetCard.className = 'rsvp-budget-card';
      budgetCard.innerHTML = `
        <div class="rsvp-budget-head">💰 双人总花销明细（精打细算版）</div>
        ${BUDGET_SUMMARY.map((b) => `
          <div class="rsvp-budget-row">
            <span class="rsvp-b-day">${b.label}</span>
            <span class="rsvp-b-detail">${b.detail}</span>
            <strong class="rsvp-b-cost">${b.cost}</strong>
          </div>
        `).join('')}
        <div class="rsvp-budget-total">
          <span>3.5 天吃喝玩乐泡全包（*山姆另算）</span>
          <strong>约 ¥1,690–1,980（人均 ¥845–990）</strong>
        </div>
      `;
      container.appendChild(budgetCard);

      const count = this.pickedIds.size;
      const summaryPill = document.createElement('div');
      summaryPill.className = 'rsvp-summary-pill';
      summaryPill.innerHTML = `<span>✨ 小王已锁定 <strong>${count}</strong> 项跨年元旦打卡计划</span>`;
      container.appendChild(summaryPill);

      const noteWrap = document.createElement('label');
      noteWrap.className = 'rsvp-note-wrap';
      noteWrap.innerHTML = `<span>给邀请人捎句话（选填，将印在通行证上）</span>`;
      const noteInput = document.createElement('input');
      noteInput.type = 'text';
      noteInput.maxLength = 32;
      noteInput.className = 'rsvp-note-input';
      noteInput.placeholder = '比如：今晚 18:00 准时出发，我要吃爆汤源榴莲！';
      noteInput.value = this.rsvp.note || '';
      noteInput.addEventListener('input', () => {
        this.rsvp.note = noteInput.value;
        this._saveRsvp();
      });
      noteWrap.appendChild(noteInput);
      container.appendChild(noteWrap);

      const reactionBox = document.createElement('div');
      reactionBox.className = 'rsvp-reaction hidden';
      container.appendChild(reactionBox);

      const actions = document.createElement('div');
      actions.className = 'rsvp-actions';

      const acceptBtn = document.createElement('button');
      acceptBtn.type = 'button';
      acceptBtn.className = 'rsvp-btn-accept';
      acceptBtn.textContent = this.rsvp.accepted
        ? '🎟️ 查看杭州 3.5 天 VIP 通行证 & 再放烟花'
        : '🎆 好耶！3.5 天全程锁座赴约！';
      acceptBtn.addEventListener('click', () => this._acceptInvitation());

      const dodgeZone = document.createElement('div');
      dodgeZone.className = 'rsvp-dodge-zone';
      const dodgeBtn = document.createElement('button');
      dodgeBtn.type = 'button';
      dodgeBtn.className = 'rsvp-btn-dodge';
      dodgeBtn.textContent = '🤔 让我再考虑亿下…';

      const triggerDodge = (e) => {
        if (this.dodgeCount >= DODGE_REACTIONS.length) {
          this._acceptInvitation();
          return;
        }
        e.preventDefault();
        const react = DODGE_REACTIONS[this.dodgeCount];
        this.dodgeCount += 1;

        reactionBox.classList.remove('hidden');
        reactionBox.innerHTML = `<strong>${react.badge}</strong><span>${react.text}</span>`;
        dodgeBtn.textContent = react.btnLabel;

        // 触发对应 3D 萌宠跳起吐槽！
        const hit = this.experience.pokeMascot(react.mascotId);
        if (hit) {
          this.showMascotBubble(react.badge, react.text, 4800);
        }
        this.sound?.playSfx('flip');

        if (react.surrender) {
          dodgeBtn.classList.add('is-surrendered');
          dodgeBtn.style.transform = 'translate(0px, 0px)';
        } else {
          // 调皮左右小幅闪避，始终安全留在按钮区内
          const offsets = [
            [46, -6],
            [-52, 6],
            [56, 8],
            [-42, -8],
          ];
          const [ox, oy] = offsets[(this.dodgeCount - 1) % offsets.length];
          dodgeBtn.style.transform = `translate(${ox}px, ${oy}px) scale(${Math.max(0.84, 1 - this.dodgeCount * 0.035)})`;
        }
      };

      dodgeBtn.addEventListener('click', triggerDodge);
      dodgeBtn.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && this.dodgeCount < DODGE_REACTIONS.length - 1) {
          triggerDodge(e);
        }
      });

      dodgeZone.appendChild(dodgeBtn);
      actions.append(acceptBtn, dodgeZone);
      container.appendChild(actions);
    }

    this.bodyEl.replaceChildren(container);
    this.bodyEl.scrollTop = 0;
  }

  async _acceptInvitation() {
    this.rsvp.accepted = true;
    this.rsvp.acceptedAt = new Date().toISOString();
    this._saveRsvp();

    this.experience.celebrateMascots(8.5);
    this.showMascotBubble('🎉 全员欢呼', '太棒啦！小王已签收 2027 元旦三天快乐邀约！', 5500);
    this.onCelebrate({ openPass: true, mode: 'text' });
    this.renderChapter(this.chapterIdx, { syncSculpture: false });

    // 短暂让 3D 烟花升空绽放后，优雅弹出专属 VIP 通行证
    setTimeout(() => {
      this.openPassModal();
    }, 1100);
  }

  async openPassModal() {
    if (!this.passModalEl || !this.passPreviewWrap) return;
    this.passModalEl.classList.remove('hidden');
    this.passPreviewWrap.innerHTML = `<div class="pass-loading">正在为小王盖章生成 2027 元旦 VIP 通行证…</div>`;

    const canvas = await renderVipPassCanvas({
      pickedIds: this.pickedIds,
      note: this.rsvp.note,
    });
    this.lastPassCanvas = canvas;
    const img = document.createElement('img');
    img.className = 'vip-pass-img';
    img.src = canvas.toDataURL('image/png');
    img.alt = '致小王 2027 元旦三天快乐通行证';
    this.passPreviewWrap.replaceChildren(img);
  }

  closePassModal() {
    this.passModalEl?.classList.add('hidden');
  }

  _downloadPass() {
    if (!this.lastPassCanvas) return;
    const url = this.lastPassCanvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = '小王-2027元旦三天快乐通行证.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  dispose() {
    clearInterval(this.countdownTimer);
    clearTimeout(this.bubbleTimer);
  }
}
