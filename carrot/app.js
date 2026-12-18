/* 콩이의 당근 밭 연산 — 화면과 기록 (연산 온천 앱과 같은 방식, 1학년부터) */
(function () {
'use strict';
const E = window.Engine, A = window.Art;
const $app = document.getElementById('app');
const KEY = 'carrot.v1'; // 같은 주소(github.io)의 연산 온천 기록과 섞이지 않게 다른 이름
const BGM_KEY = 'carrot_bgm'; // 배경음악 옛 켜짐/꺼짐 저장 이름 (새 설정은 S.settings.bgmVol)
const APP_VER = 'v2.21.1';
// 두 손가락 핀치 확대(줌) 막기 — iOS Safari 제스처 + 안드로이드·데스크톱 멀티터치
['gesturestart', 'gesturechange'].forEach(n => document.addEventListener(n, e => e.preventDefault(), { passive: false }));
['touchstart', 'touchmove'].forEach(n => document.addEventListener(n, e => { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false }));
// 꾸미기 배경 — 1번은 처음부터 무료로 가지고, 2~6번은 꾸미기 가게에서 당근으로 산다
const STK_PAGES = [
  { name: '🥕 당근밭', title: '당근밭', emoji: '🥕', price: 0 },
  { name: '🍓 딸기 소풍', title: '딸기 소풍', emoji: '🍓', price: 15 },
  { name: '🌈 무지개 구름', title: '무지개 구름', emoji: '🌈', price: 25 },
  { name: '🏴‍☠️ 해적선', title: '해적선', emoji: '🏴‍☠️', price: 30 },
  { name: '🏰 마법의 성', title: '마법의 성', emoji: '🏰', price: 35, isNew: true },
  { name: '🎡 놀이공원', title: '놀이공원', emoji: '🎡', price: 40, isNew: true }
];
// 고른 꾸미기 배경의 SVG 풍경(bgart.js)을 무대 맨 뒤에 깔아 둔다
function bgArtHTML(pg) { const a = window.BGArt; return '<div class="scenebg" aria-hidden="true">' + ((a && a[pg]) || '') + '</div>'; }
const INTERVALS = [1, 2, 4, 8, 16]; // 복습 간격(일)
const MASTER_N = 20, MASTER_OK = 18, MASTER_DAYS = 14;  // 서로 다른 날 14일 이상 풀고, 최근 20문제 중 18문제 이상이면 익힘
const DIAG_MS = 6 * 60 * 1000;

// ---------- 날짜 (기기 시간 기준) ----------
const pad2 = n => String(n).padStart(2, '0');
const dstr = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const today = () => dstr(new Date());
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return dstr(new Date(y, m - 1, d + n)); };
const daysBetween = (a, b) => { const [y1, m1, d1] = a.split('-').map(Number), [y2, m2, d2] = b.split('-').map(Number); return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 864e5); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- 저장 ----------
function fresh() {
  return { v: 1, name: '', created: today(), settings: { perDay: 10, sound: true, bgmVol: 0.25, sfxVol: 0.55, bgmPrev: 0.55 }, bananas: 0, streak: { count: 0, last: '', bonus: [] },
    stages: {}, reviews: [], log: [], sessions: [], checks: [], pin: '8908', items: { owned: [], stickers: [], equip: {}, stk: 2 }, diagDone: false,
    luckyChestDate: '', reviewBonusDate: '' };
}
let mem = null;
function load() {
  try { const s = localStorage.getItem(KEY); if (s) return Object.assign(fresh(), JSON.parse(s)); } catch (e) {}
  return mem || fresh();
}
let S = load();
// 12/16: 하루 문제 수 기본값을 10으로 바꿈 (이미 쓰던 기기도 한 번만 10으로)
if (!S.perDay10) { S.settings.perDay = 10; S.perDay10 = true; save(); }
// 12/17: 꾸미기를 부위별로 여러 개 입을 수 있게 (예전 기록 옮기기)
if (typeof S.items.equip === 'string') { const old = S.items.equip; S.items.equip = {}; if (old) S.items.equip[old === 'scarf' ? 'neck' : 'head'] = old; save(); }
// 12/17: 부위별로 하나씩 입던 꾸미기 → 콩이·마당 위에 자유롭게 붙이는 스티커로 (한 번만 옮긴다)
stkMigrate();
// 12/18: 스티커가 캐릭터와 함께 움직이도록 붙은 곳(anchor)을 화면 자리로 한 번 다시 정한다
if (!S.stkAnchorFix2) { (S.items.stickers || []).forEach(k => { k.anchor = ''; }); S.stkAnchorFix2 = 1; save(); }
// 12/19: 스티커를 캐릭터 뒤(back)·앞(front) 두 층으로 나눈다. 배경 소품(bg)은 뒤층에서 시작
if (!S.stkLayer1) { (S.items.stickers || []).forEach(k => { k.layer = stkDefaultLayer(k.id); }); S.stkLayer1 = 1; save(); }
if (!S.bestStreak) S.bestStreak = S.streak.count || 0;
// 12/20: 연속 출석 마일스톤 보너스를 받은 날 목록 (예전 기록에는 없으니 한 번 만들어 둔다)
if (!S.streak.bonus) S.streak.bonus = [];
// 12/21: 꾸미기 배경 — 예전에는 조건을 채우면 2·3페이지(마당)가 열렸는데, 이제 꾸미기 가게에서 산다.
// 예전 기록에서 이미 열어 둔 배경은 그대로 가지고 있게 한 번 옮긴다 (S.bgOwned = 가진 배경 번호)
function bgMigrate() {
  if (!Array.isArray(S.bgOwned)) {
    const oldN = Math.max(1, Math.min(STK_PAGES.length, S.stkPages | 0));
    const m = E.STAGES.filter(sg => S.stages && S.stages[sg.id] && S.stages[sg.id].mastered).length;
    const st = (S.streak && S.streak.count) | 0;
    const dd = {}; (S.log || []).forEach(l => { if (l && l.d) dd[l.d] = 1; });
    const days = Object.keys(dd).length;
    const opened = Math.max(oldN, 1 + ((st >= 3 || days >= 3 || m >= 3) ? 1 : 0) + ((st >= 7 || days >= 7 || m >= 6) ? 1 : 0));
    S.bgOwned = [];
    for (let i = 0; i < Math.min(STK_PAGES.length, opened); i++) S.bgOwned.push(i);
    S.pageNew = -1; S.pageNewN = 0;
  }
  S.bgOwned = S.bgOwned.filter((v, i, a) => isFinite(v) && v === (v | 0) && v >= 0 && v < STK_PAGES.length && a.indexOf(v) === i).sort((a, b) => a - b);
  if (S.bgOwned.indexOf(0) < 0) S.bgOwned.unshift(0);
  if (S.bgOwned.indexOf(S.stkPage | 0) < 0) S.stkPage = 0;
  save();
}
bgMigrate();
// 12/17: 학년 기록 (처음엔 2026학년도 1학년, 학습 리포트에서 바꿀 수 있음)
if (!S.grade) { S.grade = { g: 1, sy: 2026 }; save(); }
if (!S.lastGrade) { S.lastGrade = Math.max(1, Math.min(6, S.grade.g + (new Date().getMonth() >= 2 ? new Date().getFullYear() : new Date().getFullYear() - 1) - S.grade.sy)); save(); }
// 12/18: 소리를 4단계 음량(끔 0 · 작게 .25 · 보통 .55 · 크게 1)으로 저장한다. 예전 설정(sound·BGM_KEY)을 옮긴다
const VOL_VALS = [0, 0.25, 0.55, 1], VOL_LABELS = ['끔', '작게', '보통', '크게'];
function fixVols(fromLoad) {
  const st = S.settings || (S.settings = {});
  if (st.bgmVol == null) { let off = false; if (fromLoad !== false) { try { off = localStorage.getItem(BGM_KEY) === '0'; } catch (e) {} } st.bgmVol = off ? 0 : 0.25; }
  if (VOL_VALS.indexOf(st.bgmVol) < 0) st.bgmVol = st.bgmVol > 0 ? 0.55 : 0;
  if (st.sfxVol == null) st.sfxVol = st.sound === false ? 0 : 0.55;
  if (VOL_VALS.indexOf(st.sfxVol) < 0) st.sfxVol = st.sfxVol > 0 ? 0.55 : 0;
  if (!(st.bgmPrev > 0) || VOL_VALS.indexOf(st.bgmPrev) < 0) st.bgmPrev = st.bgmVol > 0 ? st.bgmVol : 0.55;
  st.sound = st.sfxVol > 0;
}
fixVols();
// 12/18: 익힘 조건 강화 — 단계마다 푼 날짜(x.days)를 따로 적는다. 예전 기록은 풀이 기록(S.log)에서 날짜를 모아 채운다
function fixStageDays() {
  let ch = false;
  for (const k in S.stages) { const x = S.stages[k]; if (!Array.isArray(x.days)) { const d = {}; (S.log || []).forEach(l => { if (l && l.st === k && l.d && l.src !== 'diag') d[l.d] = 1; }); x.days = Object.keys(d).sort(); ch = true; } }
  if (ch) save();
}
fixStageDays();
// 12/18: 처음부터 학습 리포트를 8908로 잠가 둔다 (비어 있으면 8908, 리포트 안에서 바꿀 수 있음)
if (!S.pin) { S.pin = '8908'; save(); }
function save() { mem = S; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function st(id) { return S.stages[id] || (S.stages[id] = { hist: [], days: [], mastered: false, via: '', at: '' }); }

// ---------- 소리 ----------
// 아이폰에서 창을 내렸다 올리거나 오래 두면 AudioContext가 멈춰 소리가 끊겼다.
// 그래서 AudioContext를 쓰지 않고, 처음에 짧은 wav 소리 파일을 만들어 두고 누를 때마다 새 <audio>로 재생한다.
// (민상법·일본어 앱에서 효과를 본 방식. 아이폰 무음 스위치를 켜면 index.html의 audioSession(ambient) 설정으로 조용해진다)
const SR = 22050;
const SFXD = { // [주파수 또는 [시작,끝], 시작 시각, 길이, 파형, 크기]
  good: [[660, 0, .12, 'sine', .2], [880, .1, .2, 'sine', .2]],
  bad: [[300, 0, .16, 'triangle', .16], [240, .13, .22, 'triangle', .16]],
  tap: [[[480, 620], 0, .05, 'sine', .12]],
  yay: [523, 659, 784, 1046].map((f, i) => [f, i * .1, i === 3 ? .32 : .14, 'triangle', .18])
};
const SFXU = {};
function wavURL(notes) {
  const len = Math.ceil(SR * Math.max(...notes.map(n => n[1] + n[2] + .03))), buf = new Float32Array(len);
  notes.forEach(([f, t0, d, type, v]) => {
    const s0 = Math.floor(t0 * SR), n = Math.floor(d * SR); let ph = 0;
    for (let i = 0; i < n && s0 + i < len; i++) {
      const t = i / SR, fr = Array.isArray(f) ? f[0] + (f[1] - f[0]) * t / d : f; ph += fr / SR; const x = ph % 1;
      const w = type === 'triangle' ? 1 - 4 * Math.abs(x - .5) : Math.sin(2 * Math.PI * ph);
      buf[s0 + i] += w * v * 2.2 * Math.min(1, i / (.008 * SR)) * Math.min(1, (n - i) / (.02 * SR)) * Math.exp(-3 * t / d);
    }
  });
  const b = new DataView(new ArrayBuffer(44 + len * 2)), W = (o, str) => { for (let i = 0; i < str.length; i++) b.setUint8(o + i, str.charCodeAt(i)); };
  W(0, 'RIFF'); b.setUint32(4, 36 + len * 2, true); W(8, 'WAVE'); W(12, 'fmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
  b.setUint32(24, SR, true); b.setUint32(28, SR * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); W(36, 'data'); b.setUint32(40, len * 2, true);
  for (let i = 0; i < len; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, buf[i])) * 32767, true);
  return URL.createObjectURL(new Blob([b.buffer], { type: 'audio/wav' }));
}
try { for (const k in SFXD) SFXU[k] = wavURL(SFXD[k]); } catch (e) {}
function sfx(k) {
  const v = S.settings.sfxVol; if (!(v > 0) || !SFXU[k]) return;
  try { const a = new Audio(SFXU[k]); a.setAttribute('playsinline', ''); a.volume = v; const pr = a.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {}
}
function applySfx() {} // 다음에 울리는 효과음(<audio>.volume)부터 새 음량이 바로 쓰인다
const sGood = () => sfx('good');
const sBad = () => sfx('bad');
const sTap = () => sfx('tap');
const sYay = () => sfx('yay');
// 읽어 주기(speechSynthesis)도 창을 내렸다 올리면 멈춰 있는 경우가 있어 깨워 둔다
document.addEventListener('visibilitychange', () => {
  try { if (document.hidden) speechSynthesis.cancel(); else { speechSynthesis.cancel(); speechSynthesis.resume(); speechSynthesis.getVoices(); } } catch (e) {}
});
addEventListener('pageshow', e => { if (e.persisted) try { speechSynthesis.cancel(); } catch (x) {} });
try { speechSynthesis.getVoices(); } catch (e) {}

// ---------- 진도 ----------
// ---------- 학년 (3월마다 한 학년씩 저절로 올라감) ----------
function schoolYear(d) { d = d || new Date(); return d.getMonth() >= 2 ? d.getFullYear() : d.getFullYear() - 1; } // 3월에 새 학년
function semester(d) { d = d || new Date(); const m = d.getMonth() + 1; return m >= 3 && m <= 8 ? 1 : 2; }
function curGrade() { const g = S.grade || { g: 1, sy: 2026 }; return Math.max(1, Math.min(6, g.g + schoolYear() - g.sy)); }
function inRange(s) { return s.g <= curGrade(); } // 지금 학년까지 배우는 단계
function expectedNow(s) { const g = curGrade(); return s.g < g || (s.g === g && s.sem <= semester()); } // 학교 진도로 지금쯤 배웠을 단계
function schoolNow(s) { return s.g === curGrade() && s.sem === semester(); }
function focusStage() {
  for (const s of E.STAGES) if (inRange(s) && !st(s.id).mastered) return s.id;
  for (const s of E.STAGES) if (!st(s.id).mastered) return s.id; // 학년 단계를 다 익히면 다음 학년 미리 하기
  return E.STAGES[E.STAGES.length - 1].id;
}
function unlocked(id) { // 익힌 단계 + 지금 단계
  return st(id).mastered || id === focusStage();
}
function recentAcc(id) { const h = st(id).hist.slice(-MASTER_N); return h.length ? h.filter(Boolean).length / h.length : null; }
// 익힘 조건: 서로 다른 날 14일 이상 풀고 + 최근 20문제 중 18문제 이상 맞히기 (둘 다 채워야 다음 단계)
function masteryInfo(id) {
  const x = st(id), h = (x.hist || []).slice(-MASTER_N), ok = h.filter(Boolean).length, days = (x.days || []).length;
  return { days, ok, n: h.length, daysNeed: MASTER_DAYS, okNeed: MASTER_OK, nNeed: MASTER_N,
    done: days >= MASTER_DAYS && h.length >= MASTER_N && ok >= MASTER_OK };
}
function masteryProgress(id) { const m = masteryInfo(id); return Math.min(1, m.days / m.daysNeed, m.ok / m.okNeed); }
function masteryText(id) { const m = masteryInfo(id); return m.days + '/' + m.daysNeed + '일 · ' + m.ok + '/' + m.nNeed + '문제'; }
function lastCheckDate() { const c = S.checks[S.checks.length - 1]; return c ? c.date : ''; }
function weeklyDue() { const l = lastCheckDate(); return S.diagDone && l && daysBetween(l, today()) >= 7; }
function dailyDone() { return S.sessions.some(x => x.date === today() && x.type === 'daily'); }
function dueReviews() { const t = today(); return S.reviews.filter(r => r.due <= t); }

// ---------- 문제 세트 ----------
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function buildDaily() {
  const n = S.settings.perDay, f = focusStage();
  const rev = shuffle(dueReviews().slice()).slice(0, Math.min(4, Math.floor(n / 4))).map(r => Object.assign({}, r.p, { review: r.id }));
  const mastered = E.STAGES.filter(s => st(s.id).mastered).map(s => s.id);
  const keep = mastered.length ? [0, 1].map(() => E.generate(mastered[Math.floor(Math.random() * mastered.length)])) : [];
  const mix = shuffle(rev.concat(keep));
  const out = [E.generate(f), E.generate(f)];
  while (out.length + mix.length < n) out.push(E.generate(f));
  // 지금 단계 문제 사이에 복습을 섞는다
  mix.forEach((p, i) => out.splice(2 + i * 2, 0, p));
  return out.slice(0, n);
}
function buildWeekly() {
  const f = focusStage();
  const mastered = E.STAGES.filter(s => st(s.id).mastered).map(s => s.id);
  const recent = mastered.slice(-4), older = mastered.slice(0, -4);
  const qs = [];
  for (let i = 0; i < 4; i++) qs.push(E.generate(f));
  for (let i = 0; i < 6; i++) qs.push(E.generate(recent.length ? recent[i % recent.length] : f));
  for (let i = 0; i < 2; i++) qs.push(E.generate((older.length ? older : recent.length ? recent : [f])[Math.floor(Math.random() * Math.max(1, (older.length ? older : recent).length))] || f));
  return shuffle(qs);
}

// ---------- 하단 플로팅 독 ----------
// 홈·단계 지도·꾸미기 가게에서만 보인다. 스티커 꾸미기·문제 풀이·설정·리포트에서는 숨겨 집중하게 한다.
const DOCK_IC = {
  home: '<svg viewBox="0 0 24 24"><path d="M4 11.2 12 4.5l8 6.7"/><path d="M6.2 9.6V19a1 1 0 0 0 1 1h3.3v-5h3v5h3.3a1 1 0 0 0 1-1V9.6"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="M9 5 4 7v12l5-2 6 2 5-2V5l-5 2z"/><path d="M9 5v12M15 7v12"/></svg>',
  deco: '<svg viewBox="0 0 24 24"><path d="M12 3.5l1.9 4.6 4.6 1.9-4.6 1.9L12 16.5l-1.9-4.6L5.5 10l4.6-1.9z"/><path d="M18.5 15.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z"/></svg>',
  shop: '<svg viewBox="0 0 24 24"><path d="M5 8.5h14l-1.1 10.6a1.5 1.5 0 0 1-1.5 1.4H7.6a1.5 1.5 0 0 1-1.5-1.4z"/><path d="M9 10V7.5a3 3 0 0 1 6 0V10"/></svg>'
};
function dockSet(tab) {
  let d = document.getElementById('dock');
  if (!tab) { if (d) d.hidden = true; document.body.classList.remove('hasdock'); return; }
  if (!d) {
    d = document.createElement('nav'); d.id = 'dock'; d.className = 'dock'; d.setAttribute('aria-label', '아래 메뉴');
    document.body.appendChild(d);
    d.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const k = b.dataset.tab; if (typeof sTap === 'function' && k !== 'daily') sTap();
      if (k === 'home') { stkEdit = false; stkSel = null; go('home'); }
      else if (k === 'map') go('map');
      else if (k === 'daily') startSession('daily', buildDaily());
      else if (k === 'deco') { if (document.getElementById('stkDone')) return; stkSel = null; stkEdit = true; go('home'); }
      else if (k === 'shop') { shopTab = 'all'; tryId = ''; tryBg = -1; go('shop'); }
    });
  }
  const done = dailyDone(), nw = shopNew();
  const bt = (k, lab) => '<button type="button" data-tab="' + k + '"' + (tab === k ? ' class="on" aria-current="page"' : '') + '>' + DOCK_IC[k] + '<span>' + lab + '</span>' +
    (k === 'shop' && nw ? '<i class="dot" aria-label="새 아이템">N</i>' : '') + '</button>';
  d.innerHTML = bt('home', '홈') + bt('map', '지도') +
    '<button type="button" data-tab="daily" class="dmain' + (done ? ' done' : '') + '" aria-label="' + (done ? '오늘의 연산 한 번 더 하기' : '오늘의 연산 ' + S.settings.perDay + '문제 시작') + '">' +
    '<span class="face"><img src="assets/dock-face.png" alt=""></span><span>' + (done ? '한 번 더' : '오늘의 연산') + '</span></button>' +
    bt('deco', '꾸미기') + bt('shop', '가게');
  d.hidden = false;
  document.body.classList.add('hasdock');
}
// ---------- 꾸미기 화면 한 화면 고정 ----------
// 무대(.scene)는 크기·좌표를 그대로 두고 그림만 transform: scale로 줄인다. 스티커 자리(무대 %)와
// 캐릭터 발끝 계산은 무대의 원래 크기(clientWidth·offsetLeft)로 하므로 줄여도 붙인 자리가 그대로이고,
// 손가락 위치는 getBoundingClientRect 비율로 재서 줄어든 그림 위에서도 1:1로 맞는다.
function stkFit() {
  const stage = document.getElementById('stkStage'), sc = stage && stage.querySelector('.scene');
  if (!stkEdit || !stage || !sc) return;
  sc.style.transform = 'none';
  const bgMode = yardEditChar === 'bg';
  // v2.17: 캐릭터 탭은 배경 배지(페이지 막대)를 숨겨 무대를 더 크게 쓰고, 배경 탭에서는 배경을 바꿀 수 있게 보여 준다
  const pb = document.querySelector('#app .pagebar'); if (pb) pb.style.display = bgMode ? '' : 'none';
  sc.classList.toggle('edit-char', !bgMode);
  sc.classList.toggle('edit-bg', bgMode);
  const vh = window.innerHeight || 800;
  const dock = document.getElementById('dock');
  const dockSpace = dock && !dock.hidden ? vh - dock.getBoundingClientRect().top + 8 : 16;
  const top = stage.getBoundingClientRect().top + (window.scrollY || 0);
  // 아래 패널(캐릭터 막대·고른 스티커 막대·스티커함 한 줄)은 높이가 정해져 있으니, 남는 높이를 모두 무대에 준다
  const pn = document.getElementById('stkpanel'), panelH = pn ? pn.offsetHeight : 300;
  const avail = Math.max(200, Math.floor(vh - top - dockSpace - panelH - 6));
  const cs = getComputedStyle(sc), padT = parseFloat(cs.paddingTop) || 12;
  // v2.17: 편집 무대는 가로 꽉 차게(축소 없음) — 세로는 남는 높이만큼 장면 높이를 직접 키운다
  let edy = Math.max(120, avail - padT);
  sc.style.setProperty('--edy', edy + 'px');
  let natH = sc.offsetHeight || 1;
  if (natH > avail) { edy = Math.max(120, edy - (natH - avail)); sc.style.setProperty('--edy', edy + 'px'); natH = sc.offsetHeight || 1; }
  const f = Math.min(1, avail / natH);
  sc.style.transform = f < .999 ? 'scale(' + f.toFixed(4) + ')' : '';
  stage.style.height = (natH * f).toFixed(1) + 'px';
  stage.style.setProperty('--stkf', f.toFixed(4));
  // 무대 크기·모드가 바뀌면 캐릭터 확대 배율과 스티커 자리를 다시 맞춘다
  if (yard.ready && yard.edit) { yardEnsureRef(); yardCalib(); yardEditApply(); }
}
window.addEventListener('resize', () => { if (stkEdit) stkFit(); });
// ---------- 화면 공통 ----------
let session = null;
function go(view, arg) {
  yardStop();
  if (view !== 'play') session = null;
  if (view !== 'home') stkEdit = false;
  window.scrollTo(0, 0);
  if (view !== 'home') { dockSet(null); document.body.classList.remove('stkfix'); }
  ({ home, onboard, map, shop, parent, settings, result, play })[view](arg);
  if (view === 'map' || view === 'shop') dockSet(view);
  animateIn();
}
// 화면이 바뀔 때 살짝 튀어 오르며 나타나기
function animateIn() {
  $app.classList.remove('enter'); void $app.offsetWidth; $app.classList.add('enter');
  document.querySelectorAll('.scene').forEach(sc => {
    if (sc.querySelector('.bub') || sc.querySelector('.scenebg')) return;   // SVG 풍경 배경이 있는 무대는 그림 안의 김·별이 움직여서 옛 물방울·김을 더하지 않는다
    let h = '';
    for (let i = 0; i < 6; i++) h += '<i class="bub" style="left:' + (8 + i * 16 + Math.random() * 8) + '%;animation-delay:' + (i * .7).toFixed(1) + 's;width:' + (6 + i % 3 * 4) + 'px;height:' + (6 + i % 3 * 4) + 'px"></i>';
    for (let i = 0; i < 3; i++) h += '<i class="steam" style="left:' + (15 + i * 30) + '%;animation-delay:' + (i * 1.6) + 's"></i>';
    sc.insertAdjacentHTML('beforeend', h);
  });
}
// 정답일 때 당근·별이 톡톡 터지기
function confetti(n) {
  const icons = ['🥕', '⭐', '✨', '💗', '🐰'];
  for (let i = 0; i < (n || 12); i++) {
    const el = document.createElement('div'); el.className = 'conf'; el.textContent = icons[i % icons.length];
    const ang = Math.random() * Math.PI * 2, d = 90 + Math.random() * 110;
    el.style.setProperty('--x', Math.cos(ang) * d + 'px'); el.style.setProperty('--y', Math.sin(ang) * d - 40 + 'px');
    el.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg'); el.style.animationDelay = Math.random() * .08 + 's';
    document.body.appendChild(el); setTimeout(() => el.remove(), 1200);
  }
}
function closeFb(fb, then) { fb.classList.add('out'); setTimeout(() => { fb.remove(); then(); }, 230); }
function bananaPill() { return '<span class="pill" id="banCount">' + A.banana(22) + ' ' + S.bananas + '</span>'; }
function streakPill() { return '<span class="pill" title="연속 학습일">🔥 ' + S.streak.count + '일</span>'; }
// 연속 출석 마일스톤: 3·7·14·30일을 채우면 한 번씩 보너스를 준다
const STREAK_BONUS = [{ d: 3, n: 15 }, { d: 7, n: 40 }, { d: 14, n: 80 }, { d: 30, n: 150 }];
function streakBonusFor(n) { const m = STREAK_BONUS.find(x => x.d === n); return m ? m.n : 0; }
function nextStreakBonus(n) { return STREAK_BONUS.find(x => x.d > n) || null; }
function streakHint() {
  const nx = nextStreakBonus(S.streak.count);
  if (!S.streak.count) return '3일 연속이면 보너스 당근 15개, 7일이면 40개!';
  return nx ? '🔥 연속 ' + S.streak.count + '일 · ' + nx.d + '일 되면 보너스 당근 ' + nx.n + '개!' : '🔥 연속 ' + S.streak.count + '일 · 최고 기록이야!';
}
// 배경음악: S.settings.bgmVol(0=끔, .25=작게, .55=보통, 1=크게). 켜고 끄기·음량은 모두 ⚙️ 설정 화면에서 바꾼다
function bgmVol() { return S.settings.bgmVol || 0; }
function bgmOn() { return bgmVol() > 0; }
function gearBtn() { return '<button class="bgmt" id="gear" type="button" aria-label="설정" title="설정">⚙️</button>'; }
function applyBgm() {
  const on = bgmOn(), v = bgmVol();
  if (window.__bgm) window.__bgm.apply(on, v);
}
function syncVolChips() {
  document.querySelectorAll('[data-vol]').forEach(b => { const v = b.dataset.vol === 'bgm' ? S.settings.bgmVol : S.settings.sfxVol, on = VOL_VALS[+b.dataset.i] === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
}
document.addEventListener('click', e => {
  const g = e.target && e.target.closest ? e.target.closest('#gear') : null;
  if (g) { e.preventDefault(); sTap(); go('settings'); }
});
applyBgm();
window.addEventListener('bgmready', applyBgm); // index.html 안쪽 스크립트가 bgm을 만든 뒤 한 번 더 입힌다

// ---------- 처음 화면 ----------
function onboard(step) {
  step = step || 1;
  if (step === 1) {
    $app.innerHTML = '<div class="scene"><div class="chars">' + A.capy() + A.axo({ cheer: true }) + '</div><div class="pool"></div></div>' +
      '<div class="pad stack"><h1>안녕! 나는 아기돼지 콩이야</h1><p>옆에 있는 친구는 토끼 깡총이. 우리랑 같이 하루 10분씩 당근 밭에서 놀자! 문제를 맞힐 때마다 당근을 모을 수 있어.</p>' +
      '<label class="muted" for="nm">뭐라고 불러 줄까? (이 기기에만 저장돼요)</label><input id="nm" maxlength="10" autocomplete="off" placeholder="이름이나 별명">' +
      '<button class="main" id="next">시작하기</button></div>';
    const nm = document.getElementById('nm');
    nm.value = S.name || '';
    document.getElementById('next').onclick = () => { S.name = nm.value.trim().slice(0, 10) || '친구'; save(); onboard(2); };
    return;
  }
  $app.innerHTML = '<div class="pad stack" style="padding-top:28px"><div class="center">' + A.axo({ cheer: true }) + '</div>' +
    '<h2>먼저 실력 확인을 해 볼게!</h2><p>쉬운 문제부터 조금씩 어려워져. 틀려도 괜찮아. ' + esc(S.name) + '한테 딱 맞는 곳에서 시작하려고 보는 거야.</p>' +
    '<p class="muted">5분쯤 걸려요. 모르는 문제는 빈칸 그대로 확인을 눌러 넘어가도 돼요.</p>' +
    '<button class="main" id="go">실력 확인 시작</button></div>';
  document.getElementById('go').onclick = () => startDiag();
}

// ---------- 홈 ----------
function home() {
  if (!S.name) return onboard(1);
  if (!S.diagDone) return onboard(2);
  const cg = curGrade();
  if (cg > (S.lastGrade || cg)) { S.gradeUp = cg; S.bananas += 30; S.lastGrade = cg; save(); }
  const f = E.STAGE[focusStage()], done = dailyDone(), wk = weeklyDue();
  const msg = done ? '오늘 몫 끝! 당근 냠냠. 더 하고 싶으면 지도에서 골라 봐.' :
    wk ? '일주일 지났네! 주간 점검으로 얼마나 컸는지 볼까?' :
    dueReviews().length ? '어제 헷갈린 문제가 다시 놀러 왔어. 이번엔 맞힐 수 있어!' : '오늘도 ' + S.settings.perDay + '문제만 풀면 돼. 같이 가자!';
  $app.innerHTML = (stkEdit ? '<div class="top"><button class="x" id="stkBack" aria-label="닫기">←</button><h2 class="grow" style="margin:0;font-size:22px">스티커 꾸미기</h2><button class="main" id="stkDone" style="min-height:44px;font-size:18px;padding:6px 18px">완료</button></div>' : '') +
    stkPageBarHTML() + '<div class="scene pg' + stkPage + (stkEdit ? ' editing' : '') + '">' + bgArtHTML(stkPage) + '<div class="stats">' + streakPill() + '<span class="jua greet">' + esc(S.name) + ', 안녕!</span>' + bananaPill() + '<span class="topbtns">' + gearBtn() + '</span></div>' +
    '<div class="bubble">' + esc(msg) + '</div>' +
    '<div class="chars yard">' +
    '<div class="actor main" data-act="main"><i class="ashadow"></i><span class="say-bubble"></span><div class="arig"><div class="abody">' + A.capy({ mood: done ? 'happy' : '' }) + '</div></div></div>' +
    '<div class="actor sub" data-act="sub"><i class="ashadow"></i><span class="say-bubble"></span><div class="arig"><div class="abody">' + A.axo({ cheer: done }) + '</div></div></div>' +
    '</div><div class="pool"></div>' + stkBoardHTML() +
    '</div>' +
    (stkEdit ? stkPanelHTML() : '<div class="menu">' +
    (S.gradeUp ? '<button class="goal" id="gup" style="background:#e9fbf5">🎒 <b>' + S.gradeUp + '학년이 된 걸 축하해!</b><span>새 단계가 열렸어. 축하 당근 30개를 받았어! (눌러서 닫기)</span></button>' : '') +
    '<p class="muted center" style="margin:0">' + streakHint() + '</p>' +
    '<div class="card" style="padding:10px 14px;display:grid;gap:5px"><div class="muted" style="display:flex;justify-content:space-between;gap:8px"><span>' + esc(f.name) + ' 익히기</span><span><b>' + masteryText(f.id) + '</b></span></div><div class="meter"><i style="width:' + Math.round(masteryProgress(f.id) * 100) + '%"></i></div><div class="muted" style="font-size:13px">서로 다른 날 14일 이상 풀고 최근 20문제 중 18문제를 맞히면 다음 단계가 열려요.</div></div>' +
    (wk ? '<button class="yel" id="weekly">주간 점검 (12문제)</button>' : '') +
    goalHTML() +
    '<p class="muted center" style="font-size:12px;margin:0">앱 버전 ' + APP_VER + '</p></div>');
  dockSet(stkEdit ? 'deco' : 'home');
  document.body.classList.toggle('stkfix', !!stkEdit);
  if (stkEdit) {
    { const sc = $app.querySelector('.scene'); if (sc && !sc.parentElement.classList.contains('stkstage')) { const w = document.createElement('div'); w.className = 'stkstage'; w.id = 'stkStage'; sc.before(w); w.appendChild(sc); } }
    stkFit();
    stkBind(); stkBindPanel(); stkFixAnchors(); stkSyncAnim(); stkBindPageBar(); yardStart(); stkSelSync();
    document.getElementById('stkDone').onclick = () => { stkEdit = false; stkSel = null; save(); sYay(); go('home'); };
    document.getElementById('stkBack').onclick = () => { stkEdit = false; stkSel = null; go('home'); };
    return;
  }
  stkFixAnchors(); stkSyncAnim(); stkBindPageBar(); yardStart();
  if (yardCelebrate) { yardCelebrate = 0; setTimeout(() => { if (yard.ready && !yard.edit && !yardQuiet) yardDance(1250); }, 450); }
  if (wk) document.getElementById('weekly').onclick = () => startSession('weekly', buildWeekly());
  const gb = document.getElementById('goal'); if (gb) gb.onclick = () => { shopTab = 'all'; tryId = ''; tryBg = -1; go('shop'); };
  const gu = document.getElementById('gup'); if (gu) { setTimeout(() => confetti(20), 400); gu.onclick = () => { S.gradeUp = 0; save(); home(); }; }
}

// ---------- 진단 ----------
function startDiag() {
  const DS = E.STAGES.filter(inRange).map(x => x.id);
  session = { type: 'diag', ds: DS, idx: 0, si: 0, asked: 0, ok: 0, fails: 0, start: Date.now(), results: [], byStage: {}, n: DS.length * 2 };
  session.p = E.generate(DS[0]);
  go('play');
}
function diagNext(correct) {
  const s = session, sid = s.ds[s.si];
  s.asked++; if (correct) s.ok++;
  // 짧은 진단: 한 문제 맞히면 통과, 틀리면 한 번 더 기회
  const decided = correct || s.asked === 2;
  if (decided) {
    const pass = s.ok >= 1;
    s.byStage[sid] = pass;
    if (!pass) s.fails++;
    s.si++; s.asked = 0; s.ok = 0;
    if (s.fails >= 2 || s.si >= s.ds.length || Date.now() - s.start > DIAG_MS) return finishDiag();
  }
  s.p = E.generate(s.ds[s.si]);
  s.idx++;
  play();
}
function finishDiag() {
  const s = session;
  for (const stg of E.STAGES) {
    if (s.byStage[stg.id] === true) { const x = st(stg.id); x.mastered = true; x.via = 'diag'; x.at = today(); x.hist = [1, 1]; }
  }
  const tot = s.results.length, ok = s.results.filter(r => r.ok).length, sec = s.results.reduce((a, r) => a + r.sec, 0);
  S.checks.push({ date: today(), type: 'diag', n: tot, acc: tot ? ok / tot : 0, avgSec: tot ? sec / tot : 0, byStage: s.byStage, focus: focusStage() });
  S.diagDone = true; save();
  go('result', { kind: 'diag', byStage: s.byStage });
}

// ---------- 세션 ----------
function startSession(type, list, stageId) {
  // v2.17: 이미 익힌 단계(stageId)를 복습으로 풀 때는 보상(바나나/당근·연속 출석)을 주지 않는다
  const noReward = type === 'practice' && !!stageId && !!(S.stages && S.stages[stageId] && S.stages[stageId].mastered === true);
  session = { type, kind0: type, origN: list.length, list, idx: 0, n: list.length, results: [], retry: [], earned: 0, stageId, unlocked: [], noReward,
    combo: 0, comboBest: 0, comboGain: 0, comboBadge: '' };
  session.p = list[0];
  go('play');
}

// ---------- 풀이 화면 ----------
let fieldsState = null, t0 = 0;
function fieldsFor(p) {
  if (p.kind === 'qr') return [{ k: 'q', lab: '몫', v: '' }, { k: 'r', lab: '나머지', v: '' }];
  if (p.kind === 'frac') return [{ k: 'w', lab: '자연수', v: '' }, { k: 'n', lab: '분자', v: '' }, { k: 'd', lab: '분모', v: '' }];
  return [{ k: 'v', lab: '', v: '' }];
}
// ---------- 💡 힌트 (풀이 순서 안내) ----------
function hintCardHTML(p, overlay) {
  const steps = E.hintSteps(p) || [], q = E.questionText(p);
  const body = steps.length > 1
    ? steps.map((t, i) => {
        const m = /^([^:]{1,10}):\s*(.*)$/.exec(t);
        return '<div class="hstep"><i>' + (i + 1) + '</i><span>' + (m ? '<b>' + esc(m[1]) + '</b> ' + esc(m[2]) : esc(t)) + '</span></div>';
      }).join('')
    : '<div class="htip">' + esc(steps[0] || '') + '</div>';
  return '<div class="hintcard ' + (overlay ? 'overlay' : 'flow') + '" id="hintCard" role="note" aria-label="풀이 힌트" hidden>' +
    '<div class="hhead"><span class="hq">' + esc(q) + '</span><span class="hsub">이렇게 풀어 봐요</span></div>' +
    '<div class="hbody">' + body + '</div></div>';
}
function mountHint(p) {
  const qa = document.getElementById('qa'); if (!qa) return;
  const work = document.getElementById('work');
  // 세로 나눗셈(몫·나머지 입력칸이 #work 밖에 있음)은 칸 위에 겹쳐 열고, 나머지는 문제 아래에 붙여 연다
  if (p.op === '÷' && p.kind === 'qr' && work) work.insertAdjacentHTML('beforeend', hintCardHTML(p, true));
  else qa.insertAdjacentHTML('beforeend', hintCardHTML(p, false));
}

function play() {
  const s = session; if (!s) return go('home');
  const p = s.p;
  fieldsState = { list: fieldsFor(p), on: p.kind === 'frac' ? 1 : 0 };
  t0 = Date.now();
  const label = s.type === 'diag' ? '실력 확인 · 모르면 빈칸으로 확인' : s.type === 'weekly' ? '주간 점검' : s.type === 'retry' ? '다시 도전' : s.noReward ? '복습 (보상 없음)' : p.review ? '복습 문제' : E.STAGE[p.stage].name;
  const pct = s.type === 'diag' ? Math.min(100, Math.round((Date.now() - s.start) / DIAG_MS * 100)) : Math.round(s.idx / s.n * 100);
  const count = s.type === 'diag' ? '' : (s.idx + 1) + ' / ' + s.n;
  $app.innerHTML = '<div class="top"><button class="x" id="quit" aria-label="그만하기">✕</button><div class="prog"><i style="width:' + pct + '%"></i></div>' + bananaPill() + '</div>' +
    '<div class="qhead"><span>' + (window.speechSynthesis ? '<button class="spk" id="spk" aria-label="문제 읽어 주기">🔊</button>' : '') + esc(label) + '</span><span class="qhead-r"><span>' + count + '</span><button class="hintbtn" id="hintBtn" type="button" aria-expanded="false">💡 힌트</button></span></div>' +
    '<div class="qarea" id="qa">' + problemHTML(p) + '</div>' + keysHTML(p);
  mountHint(p);
  bindPlay(p);
  const qa = document.getElementById('qa'); if (qa) { qa.classList.remove('enter'); void qa.offsetWidth; qa.classList.add('enter'); }
  if (p.layout === 'v') setupCanvas();
  renderFields();
}
function cells(str, w) { // 오른쪽 정렬 칸
  const arr = String(str).split(''); const out = [];
  for (let i = 0; i < w - arr.length; i++) out.push('<span></span>');
  for (const c of arr) out.push(c === '.' ? '<span class="pt">.</span>' : c === '\u2008' ? '<span class="pt"></span>' : '<span>' + esc(c) + '</span>');
  return out.join('');
}
function decAligned(x, fmax) { // 소수점 위치 맞추기: 오른쪽을 빈칸으로 채움
  const s = typeof x === 'string' ? x : E.decStr(x);
  const f = s.includes('.') ? s.split('.')[1].length : 0;
  return { s: s.includes('.') || !fmax ? s : s + '\u2008', padR: fmax - f, hasPt: s.includes('.') };
}
// 1학년 문제: 가로식(□ 칸 어디든), 모으기·가르기 그림, 작은 수는 당근 그림
function carrots(n) { let h = ''; for (let i = 0; i < n; i++) h += A.banana(26); return '<span class="cgrp">' + (n ? h : '<span class="muted">없음</span>') + '</span>'; }
function picsHTML(p) {
  if (!p.pics || p.a > 10 || p.b > 10) return '';
  if (p.op === '+') return '<div class="pics">' + carrots(p.a) + '<b>+</b>' + (p.blank ? '<span class="cgrp q">?</span>' : carrots(p.b)) + '</div>';
  // 빼기: 처음 당근에서 뺀 만큼 흐리게
  let h = ''; for (let i = 0; i < p.a; i++) h += '<span class="' + (i >= p.a - p.b ? 'gone' : '') + '">' + A.banana(26) + '</span>';
  return '<div class="pics"><span class="cgrp">' + h + '</span></div><p class="muted center" style="margin:0">흐린 당근 ' + p.b + '개를 먹었어요</p>';
}
function problemHTML(p) {
  if (p.layout === 'e') {
    const t = p.tok.map(x => x === '□' ? '<span class="box on" id="f0">&nbsp;</span>' : '<span>' + x + '</span>').join('');
    return '<div class="horiz' + (p.tok.length > 5 ? ' long3' : '') + '">' + t + '</div>' + picsHTML(p);
  }
  if (p.layout === 'bond') {
    const c = i => i === p.blank ? '<span class="box on" id="f0">&nbsp;</span>' : '<span class="bn">' + [p.whole, p.parts[0], p.parts[1]][i] + '</span>';
    return '<div class="bondq"><div class="b-top">' + c(0) + '</div><svg class="b-lines" viewBox="0 0 200 50" aria-hidden="true"><path d="M100 4 L40 46 M100 4 L160 46" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg><div class="b-bot">' + c(1) + c(2) + '</div></div>' +
      '<p class="center muted" style="margin:6px 0 0">' + (p.blank === 0 ? '두 수를 모으면 얼마일까?' : '위의 수를 두 수로 갈라 봐!') + '</p>';
  }
  if (p.layout === 'h') {
    if (p.expr) return '<div class="horiz expr"><span>' + esc(p.expr) + '</span><span>=</span><span class="box on" id="f0">&nbsp;</span></div>' + (/[(×÷]/.test(p.expr) && /[+−]/.test(p.expr) ? '<p class="muted center">괄호 → 곱셈·나눗셈 → 덧셈·뺄셈 순서예요.</p>' : '');
    const t = x => p.kind === 'dec' ? E.decStr(x) : x;
    return '<div class="horiz"><span>' + t(p.a) + '</span><span>' + p.op + '</span><span>' + t(p.b) + '</span><span>=</span><span class="box on" id="f0">&nbsp;</span></div>';
  }
  if (p.kind === 'frac') {
    const fr = (f, d) => { d = f.d || d; return (f.w || !f.n ? '<span>' + (f.w || 0) + '</span>' : '') + (f.n ? '<span class="frac"><b>' + f.n + '</b><b>' + d + '</b></span>' : ''); };
    const left = p.b ? '<span class="mixed">' + fr(p.a, p.den) + '</span><span>' + p.op + '</span><span class="mixed">' + fr(p.b, p.den) + '</span>' : '<span class="mixed">' + fr(p.a, p.den) + '</span>';
    return '<div class="fq">' + left + '<span>=</span>' +
      '<span class="mixed"><span class="box" id="f0">&nbsp;</span><span class="frac fin"><b class="box" id="f1">&nbsp;</b><i class="fl"></i><b class="box" id="f2">&nbsp;</b></span></span></div>' +
      '<p class="muted center">' + (p.simplest ? (p.b ? '' : '분자와 분모를 같은 수로 나눠요. ') + '기약분수로 써요. 가분수는 대분수로 바꿔요. 자연수가 없으면 비워 둬요.' : '자연수가 없으면 비워 둬요. 가분수로 써도 맞아요.') + '</p>';
  }
  if (p.op === '÷') {
    const L = String(p.a).length;
    return '<div class="work" id="work"><div class="long"><div class="dv">' + p.b + '</div><div><div class="vrow ans" id="qtop">' + cells('', L) + '</div><div class="bar"><div class="vrow">' + cells(p.a, L) + '</div>' +
      '<div class="vrow"></div><div class="vrow"></div><div class="vrow"></div><div class="vrow"></div></div></div></div><canvas></canvas></div>' +
      toolsHTML() + '<div class="fields" id="fl"></div>';
  }
  // 덧셈 뺄셈 곱셈 (자연수, 소수)
  let a, b, w, rows = '';
  if (p.kind === 'dec') {
    const fmax = Math.max(p.a.p, p.b.p);
    const A = decAligned(p.a, fmax), B = decAligned(p.b, fmax);
    const ansLen = E.hundredthsStr(Math.abs(p.ans)).split('.')[0].length + fmax + 1;
    w = Math.max(A.s.length + A.padR, B.s.length + B.padR + 1, ansLen);
    const pr = x => cells(x.s + ' '.repeat(x.padR).replace(/ /g, ' '), w);
    rows = '<div class="vrow carry"></div><div class="vrow">' + pr(A) + '</div><div class="vrow"><span class="op">' + p.op + '</span>' + pr(B).replace('<span></span>', '') + '</div>';
    session.decF = fmax;
  } else {
    a = String(p.a); b = String(p.b);
    w = Math.max(a.length, b.length + 1, String(p.ans).length);
    rows = '<div class="vrow carry"></div><div class="vrow">' + cells(a, w) + '</div><div class="vrow"><span class="op">' + p.op + '</span>' + cells(b, w - 1) + '</div>';
    if (p.op === '×' && p.b >= 10) rows += '<div class="vrow line"></div><div class="vrow"></div>';
  }
  session.w = w;
  return '<div class="work" id="work">' + rows + '<div class="vrow line ans" id="ansrow">' + cells('', w) + '</div><canvas></canvas></div>' + toolsHTML();
}
function toolsHTML() { return '<div class="tools"><span class="muted">손가락으로 칸에 적어도 돼요</span><button id="undo" disabled>한 획 지우기</button><button id="clr">지우기</button></div>'; }
function keysHTML(p) {
  const k = n => '<button data-k="' + n + '">' + n + '</button>';
  const multi = fieldsFor(p).length > 1, blank = '<button disabled aria-hidden="true"></button>';
  return '<div class="keys" id="keys">' + k(7) + k(8) + k(9) + '<button data-k="del" aria-label="지우기">⌫</button>' +
    k(4) + k(5) + k(6) + '<button data-k="clear_all" aria-label="한꺼번에 지우기" style="font-size:19px">지움</button>' +
    k(1) + k(2) + k(3) + '<button class="ok" data-k="ok">확인</button>' +
    (p.kind === 'dec' ? '<button data-k=".">.</button>' : blank) + k(0) +
    (multi ? '<button data-k="tab" style="font-size:17px">다음 칸</button>' : blank) + '</div>';
}
function renderFields() {
  const p = session.p, F = fieldsState;
  if (p.layout === 'h' || p.layout === 'e' || p.layout === 'bond' || p.kind === 'frac') {
    F.list.forEach((f, i) => { const el = document.getElementById('f' + i); if (el) { el.textContent = f.v || ' '; el.classList.toggle('on', i === F.on); el.onclick = () => { F.on = i; renderFields(); }; } });
    return;
  }
  if (p.op === '÷') {
    const L = String(p.a).length;
    document.getElementById('qtop').innerHTML = cells(F.list[0].v, L);
    document.getElementById('fl').innerHTML = F.list.map((f, i) => '<span class="lab">' + f.lab + '</span><span class="box' + (i === F.on ? ' on' : '') + '" data-i="' + i + '">' + (esc(f.v) || '&nbsp;') + '</span>').join('');
    document.querySelectorAll('#fl .box').forEach(b => b.onclick = () => { F.on = +b.dataset.i; renderFields(); });
    return;
  }
  let v = F.list[0].v;
  if (p.kind === 'dec') { const f = v.includes('.') ? v.split('.')[1].length : 0; const padR = v.includes('.') ? session.decF - f : session.decF + 1; v = v + ' '.repeat(Math.max(0, padR)); }
  document.getElementById('ansrow').innerHTML = cells(v || '', session.w) || '';
}
// 문제 읽어 주기 (글 읽기가 아직 서툰 1학년용, 기기 목소리 사용)
function readAloud(p) {
  try {
    const t = E.questionText(p)
      .replace(/□/g, ' 몇 ')
      .replace(/\+/g, ' 더하기 ')
      .replace(/\s[-−]\s/g, ' 빼기 ')
      .replace(/×/g, ' 곱하기 ')
      .replace(/÷/g, ' 나누기 ')
      .replace(/=/g, ' 은 ');
    const u = new SpeechSynthesisUtterance(t); u.lang = 'ko-KR'; u.rate = .9;
    const v = speechSynthesis.getVoices().find(x => /^ko/i.test(x.lang)); if (v) u.voice = v;
    window.__utt = u; // 사파리가 읽는 도중 지워 버리지 않게 붙잡아 둔다
    const ss = speechSynthesis; ss.resume();
    if (ss.speaking || ss.pending) { ss.cancel(); setTimeout(() => ss.speak(u), 120); } else ss.speak(u);
  } catch (e) {}
}
function bindPlay(p) {
  const hb = document.getElementById('hintBtn'), hc = document.getElementById('hintCard');
  if (hb && hc) hb.onclick = () => {
    const open = hc.hidden;
    hc.hidden = !open;
    hb.setAttribute('aria-expanded', open ? 'true' : 'false');
    hb.classList.toggle('on', open);
    const w = document.getElementById('work'); if (w) w.classList.toggle('hint-on', open);
    sTap();
  };
  const sp = document.getElementById('spk'); if (sp) sp.onclick = () => readAloud(p);
  document.getElementById('quit').onclick = () => quitAsk();
  document.querySelectorAll('.keys button[data-k]').forEach(b => b.onclick = () => key(b.dataset.k));
  const clr = document.getElementById('clr'); if (clr) clr.onclick = () => clearCanvas();
  const undo = document.getElementById('undo'); if (undo) undo.onclick = () => undoCanvas();
}
document.addEventListener('keydown', e => {
  if (!session || document.querySelector('.fb')) { if (e.key === 'Enter' && document.getElementById('fbNext')) document.getElementById('fbNext').click(); return; }
  if (document.querySelector('.fbin')) { if (e.key === 'Enter') { const b = document.getElementById('fbNext'); if (b) b.click(); else if (fbAdvance) fbAdvance(); } return; }
  if (/^[0-9]$/.test(e.key)) key(e.key); else if (e.key === '.') key('.'); else if (e.key === 'Backspace') key('del'); else if (e.key === 'Enter') key('ok'); else if (e.key === 'Tab') { e.preventDefault(); key('tab'); }
});
function key(k) {
  const F = fieldsState; if (!F || !session || document.querySelector('.fb') || document.querySelector('.fbin')) return;
  const f = F.list[F.on];
  if (k !== 'ok') sTap();
  if (k === 'del') f.v = f.v.slice(0, -1);
  else if (k === 'clear_all') f.v = '';
  else if (k === 'tab') F.on = (F.on + 1) % F.list.length;
  else if (k === 'ok') return submit();
  else if (k === '.') { if (!f.v.includes('.')) f.v = (f.v || '0') + '.'; }
  else if (f.v.length < 7) f.v = (f.v === '0' ? '' : f.v) + k;
  renderFields();
}
function response() {
  const p = session.p, F = fieldsState.list, num = s => s === '' ? null : Number(s);
  if (p.kind === 'qr') return { q: num(F[0].v), r: num(F[1].v) };
  if (p.kind === 'frac') return { w: num(F[0].v) || 0, n: num(F[1].v) || 0, d: num(F[2].v) || 0 };
  if (p.kind === 'dec') return { s: F[0].v };
  return { v: num(F[0].v) };
}
function empty() { return fieldsState.list.every(f => f.v === ''); }
// 🔥 연속 정답 콤보: 한 세션에서 3·5·8·12연속을 채우면 그 자리에서 보너스 당근을 준다 (복습 noReward·다시 도전은 제외)
const COMBO_TIERS = [{ n: 3, b: 1 }, { n: 5, b: 2 }, { n: 8, b: 3 }, { n: 12, b: 5 }];
function comboHit() {
  const s = session; if (!s) return;
  s.comboBadge = '';
  if (s.noReward || s.type === 'retry' || s.type === 'weekly' || s.type === 'diag') return;
  s.combo = (s.combo || 0) + 1;
  if (s.combo > (s.comboBest || 0)) s.comboBest = s.combo;
  const t = COMBO_TIERS.find(x => x.n === s.combo);
  if (t) {
    S.bananas += t.b; s.earned += t.b; s.comboGain = (s.comboGain || 0) + t.b;
    s.comboBadge = '🔥 ' + s.combo + '연속 +' + t.b;
    setTimeout(() => confetti(10), 60);
  }
}
function submit() {
  const s = session, p = s.p;
  if (document.querySelector('.fbin')) return; // 피드백이 떠 있는 동안 다시 채점하지 않는다
  if (empty() && s.type !== 'diag') return; // 빈칸으로 제출 방지 (진단에서는 '모르겠어요'로 넘어갈 수 있음)
  if (s.type !== 'diag') { // 몫·나머지, 분수의 빈 칸이 있으면 그 칸으로 옮기고 채점하지 않음
    const F = fieldsState.list;
    let miss = -1;
    if (p.kind === 'qr') miss = F[0].v === '' ? 0 : F[1].v === '' ? 1 : -1;
    if (p.kind === 'frac' && (F[1].v === '') !== (F[2].v === '')) miss = F[1].v === '' ? 1 : 2;
    if (miss >= 0) { fieldsState.on = miss; renderFields(); return; }
  }
  const r = response(), ok = E.isCorrect(p, r), tag = ok ? null : (empty() ? 'skip' : E.classify(p, r));
  const sec = Math.round((Date.now() - t0) / 100) / 10;
  s.results.push({ ok, sec, tag, stage: p.stage });
  S.log.push({ d: today(), st: p.stage, ok, sec: Math.min(sec, 300), tag, src: s.type, q: E.questionText(p) });
  if (S.log.length > 4000) S.log = S.log.slice(-4000);
  if (s.type === 'diag') { save(); if (ok) { sGood(); confetti(6); } else if (!empty()) sBad(); return diagNext(ok); }
  if (s.type === 'daily' || s.type === 'practice' || s.type === 'retry') {
    if (!p.review && s.type !== 'retry') { const x = st(p.stage); x.hist.push(ok ? 1 : 0); if (x.hist.length > 30) x.hist = x.hist.slice(-30); if (!Array.isArray(x.days)) x.days = []; if (x.days.indexOf(today()) < 0) x.days.push(today()); checkMastery(p.stage); }
    if (p.review) updateReview(p.review, ok);
    else if (!ok) addReview(p);
  } else if (s.type === 'weekly' && !ok) addReview(p);
  if (s.type === 'weekly') { if (ok) { S.bananas++; s.earned++; } save(); return next(); }
  if (ok) {
    if (s.type !== 'retry' && !s.noReward) { S.bananas++; s.earned++; }
    comboHit();
    save(); sGood(); if (!s.noReward) flyBanana(); showGood();
  }
  else { s.combo = 0; s.comboBadge = ''; if (s.type !== 'retry' && s.retry.length < 3) s.retry.push(stripReview(p)); save(); sBad(); showBad(p, tag); }
}
function stripReview(p) { const q = Object.assign({}, p); delete q.review; return q; }
function checkMastery(id) {
  const x = st(id); if (x.mastered) return;
  const h = x.hist.slice(-MASTER_N);
  if (h.length >= MASTER_N && h.filter(Boolean).length >= MASTER_OK && (x.days || []).length >= MASTER_DAYS) { x.mastered = true; x.via = 'practice'; x.at = today(); session.unlocked.push(id); S.bananas += 10; }
}
function addReview(p) {
  const q = E.questionText(p);
  if (S.reviews.some(r => r.q === q)) return;
  S.reviews.push({ id: 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), q, p: stripReview(p), box: 0, due: addDays(today(), 1) });
  if (S.reviews.length > 60) S.reviews = S.reviews.slice(-60);
}
function updateReview(id, ok) {
  const r = S.reviews.find(x => x.id === id); if (!r) return;
  if (ok) { r.box++; if (r.box >= INTERVALS.length) S.reviews = S.reviews.filter(x => x !== r); else r.due = addDays(today(), INTERVALS[r.box]); }
  else { r.box = 0; r.due = addDays(today(), 1); }
}
const CHEERS = ['좋아! 당근 하나 더!', '정답! 콩이가 꿀꿀 신났어!', '와, 척척이다!', '맞았어! 깡총이가 깡충깡충 뛰어!', '최고야!'];
const CHEERS_NO_REWARD = ['정답! 복습도 척척이야!', '맞았어! 기억이 더 단단해졌어!', '와, 또 맞혔어!', '복습도 잘하고 있어!'];
// 정답·오답은 밑에서 올라오는 팝업 시트 대신, 키패드 자리에 제자리에서 바뀐다
function fbOpen(html) {
  const z = document.getElementById('keys'); if (!z) return null;
  if (!z.dataset.h) z.dataset.h = z.offsetHeight; // 원래 키패드 높이만큼 자리를 지켜 화면이 출렁이지 않게
  z.style.minHeight = z.dataset.h + 'px';
  z.classList.add('fbzone');
  z.setAttribute('aria-live', 'polite');
  z.innerHTML = html;
  return z;
}
let fbNextT = null, fbAdvance = null; // 피드백에서 다음 문제로 넘기는 함수 (맞았어 카드를 눌러도 넘어간다)
function showGood() {
  // 밑에서 올라오는 팝업 시트 대신 키패드 자리에서 제자리로 (0.95초 뒤 저절로 다음 문제)
  const ch = (session && session.noReward) ? CHEERS_NO_REWARD : CHEERS;
  const badge = session && session.comboBadge ? '<span class="combo-badge">' + esc(session.comboBadge) + '</span>' : '';
  const z = fbOpen('<div class="fbin good"><span class="fig">' + A.capy({ mood: 'happy' }) + '</span><div><div class="msg">⭕ 맞았어!' + badge + '</div><div class="sub">' + ch[Math.floor(Math.random() * ch.length)] + '</div></div></div>');
  const w = document.getElementById('work') || document.getElementById('qa'); if (w) w.classList.add('glow');
  const go2 = () => { if (!fbNextT) return; clearTimeout(fbNextT); fbNextT = null; fbAdvance = null; if (!document.querySelector('.fb')) next(); };
  // 확인 버튼을 누른 그 클릭이 키패드 영역까지 올라오므로, 새로 그린 카드에만 손가락을 받는다
  const card = z && z.querySelector('.fbin'); if (card) card.onclick = go2;
  fbAdvance = go2;
  fbNextT = setTimeout(go2, 950);
}
function showBad(p, tag) {
  const T = E.TAGS[tag] || E.TAGS.slip;
  const w = document.getElementById('work') || document.getElementById('qa'); if (w) w.classList.add('shake');
  fbOpen('<div class="fbin bad"><span class="fig">' + A.axo({ cheer: true }) + '</span><div class="grow"><div class="ansline">정답은 <b>' + esc(E.solvedText(p)) + '</b></div><div class="sub"><span class="tag">' + esc(T.label) + '</span> 천천히 다시 확인해 봐요.</div><div class="sub2">이 문제는 이따 한 번 더 나와요.</div></div></div>' +
    '<button class="main fbnext" id="fbNext">다음 문제</button>');
  fbAdvance = next;
  const b = document.getElementById('fbNext'); if (b) b.onclick = () => next();
}
function flyBanana() {
  const tgt = document.getElementById('banCount'); if (!tgt) return;
  const r = tgt.getBoundingClientRect(), el = document.createElement('div');
  el.className = 'fly'; el.innerHTML = A.banana(48);
  const x = innerWidth / 2 - 24, y = innerHeight / 2 - 24;
  el.style.left = x + 'px'; el.style.top = y + 'px';
  el.style.setProperty('--dx', (r.left - x) + 'px'); el.style.setProperty('--dy', (r.top - y) + 'px');
  document.body.appendChild(el); setTimeout(() => el.remove(), 850);
  setTimeout(() => { tgt.innerHTML = A.banana(22) + ' ' + S.bananas; tgt.classList.remove('bump'); void tgt.offsetWidth; tgt.classList.add('bump'); }, 700);
}
function next() {
  const s = session;
  s.idx++;
  if (s.idx < s.list.length) { s.p = s.list[s.idx]; return play(); }
  if (s.retry.length && s.type !== 'retry' && s.type !== 'weekly') { // 틀린 문제 다시 도전
    s.type = 'retry'; s.list = s.list.concat(s.retry); s.n = s.list.length; s.retry = []; s.p = s.list[s.idx]; return play();
  }
  finishSession();
}
function finishSession() {
  const s = session;
  const res = s.results.slice(0, s.origN); // 다시 도전 문제는 점수에서 뺀다
  const kind = s.kind0;
  const tot = res.length, ok = res.filter(r => r.ok).length, sec = res.reduce((a, r) => a + r.sec, 0);
  const tags = {}; res.forEach(r => { if (r.tag) tags[r.tag] = (tags[r.tag] || 0) + 1; });
  let streakUp = false, streakBonus = 0;
  const noReward = !!s.noReward;
  if (kind === 'daily' || kind === 'practice') {
    S.sessions.push({ date: today(), type: kind === 'daily' && !dailyDone() ? 'daily' : 'extra', n: tot, ok, avgSec: tot ? sec / tot : 0, stage: s.stageId || focusStage(), tags });
    if (!noReward && S.streak.last !== today()) {   // 이미 익힌 단계 복습(noReward)은 연속 출석·마일스톤 보너스를 주지 않는다
      const cont = S.streak.last === addDays(today(), -1);
      S.streak.count = cont ? S.streak.count + 1 : 1;
      if (!cont) S.streak.bonus = []; // 새 연속 기록이 시작되면 마일스톤도 다시 센다
      S.streak.last = today(); S.bestStreak = Math.max(S.bestStreak || 0, S.streak.count); streakUp = true; S.bananas += 5; s.earned += 5;
      // 3·7·14·30일 마일스톤 보너스 (오늘 이미 받았으면 아래에서 걸러 낸다)
      const bn = streakBonusFor(S.streak.count);
      if (bn && !(S.streak.bonus || []).includes(S.streak.count)) { S.streak.bonus = S.streak.bonus || []; S.streak.bonus.push(S.streak.count); S.bananas += bn; s.earned += bn; streakBonus = bn; }
    }
  }
  if (kind === 'weekly') S.checks.push({ date: today(), type: 'weekly', n: tot, acc: tot ? ok / tot : 0, avgSec: tot ? sec / tot : 0, focus: focusStage(), tags });
  // 🔄 하루 1번 복습 보너스: 이미 익힌 단계(noReward)를 복습으로 끝내면 하루 첫 1회만 +3
  let reviewBonus = 0;
  if (kind === 'practice' && noReward && tot > 0 && S.reviewBonusDate !== today()) { S.reviewBonusDate = today(); S.bananas += 3; s.earned += 3; reviewBonus = 3; }
  if (kind === 'daily') yardCelebrate = 1;
  save();
  go('result', { kind, tot, ok, earned: s.earned, unlocked: s.unlocked, streakUp, streakBonus, noReward, avg: tot ? sec / tot : 0, reviewBonus,
    comboGain: s.comboGain || 0, comboBest: s.comboBest || 0, chest: kind === 'daily' && S.luckyChestDate !== today() });
}
function quitAsk() {
  if (document.querySelector('.fb')) return;
  const fb = document.createElement('div'); fb.className = 'fb';
  fb.innerHTML = '<div class="who">' + A.axo() + '<div class="ans" style="font-size:22px">여기서 그만할까? 푼 문제는 기록돼.</div></div><div class="row" style="margin-top:12px"><button class="grow" id="no">계속하기</button><button class="grow main" id="yes">그만하기</button></div>';
  document.body.appendChild(fb);
  document.getElementById('no').onclick = () => fb.remove();
  document.getElementById('yes').onclick = () => { fb.remove(); if (session && session.type === 'diag') { finishDiag(); } else { save(); go('home'); } };
}

// ---------- 세로셈 연습칸 (손가락으로 쓰기) ----------
let cv = null, cx = null, drawing = false, strokes = [], cur = null;
function setupCanvas() {
  const work = document.getElementById('work'); if (!work) return;
  cv = work.querySelector('canvas'); cx = cv.getContext('2d');
  strokes = []; cur = null; // 새 문제라 그린 획을 비운다
  // 칸 크기를 화면에 맞춰 키운다 (휴대폰에서 손가락으로 쓰기 쉽게)
  const sizeCells = () => {
    let cols = 0; work.querySelectorAll('.vrow').forEach(r => { cols = Math.max(cols, r.querySelectorAll('span').length); });
    const dv = work.querySelector('.dv'); if (dv) cols += dv.textContent.length * 0.8 + 0.4;
    work.style.setProperty('--cw', '44px');
    const byW = (work.clientWidth - 28) / (cols + 0.5);
    const units = (work.offsetHeight - 20) / 44;
    let other = 40; ['.top', '.qhead', '.tools', '.keys', '#fl'].forEach(q => { const el = document.querySelector(q); if (el) other += el.offsetHeight; });
    const byH = (innerHeight - other) / units;
    let cw = Math.floor(Math.max(44, Math.min(byW, Math.max(byH, 44), 84)));
    work.style.setProperty('--cw', cw + 'px');
    // 한 화면(예: 390×844)을 넘으면 칸을 조금씩 줄여 키패드가 잘리지 않게 한다
    while (cw > 44 && document.documentElement.scrollHeight > innerHeight) { cw = Math.max(44, cw - 2); work.style.setProperty('--cw', cw + 'px'); }
    return cw;
  };
  const fit = () => { const cw = sizeCells(); const r = work.getBoundingClientRect(), d = devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; cx.setTransform(d, 0, 0, d, 0, 0); cx.lineWidth = Math.max(3.2, cw / 13); cx.lineCap = cx.lineJoin = 'round'; cx.strokeStyle = '#e8483b'; redraw(); };
  fit();
  updateUndo();
  onresize = () => { if (document.body.contains(work)) fit(); };
  const pt = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.onpointerdown = e => { drawing = true; cv.setPointerCapture(e.pointerId); const [x, y] = pt(e); cur = [[x, y]]; strokes.push(cur); cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + .1, y + .1); cx.stroke(); updateUndo(); };
  cv.onpointermove = e => { if (!drawing || !cur) return; const [x, y] = pt(e); cur.push([x, y]); cx.lineTo(x, y); cx.stroke(); };
  cv.onpointerup = cv.onpointercancel = () => { drawing = false; cur = null; updateUndo(); };
}
function updateUndo() { const b = document.getElementById('undo'); if (b) b.disabled = strokes.length === 0; }
function redraw() { // 남은 획을 처음부터 다시 그린다 (한 획 지우기, 화면 크기가 바뀔 때)
  if (!cv || !cx) return;
  cx.clearRect(0, 0, cv.width, cv.height);
  strokes.forEach(st => {
    if (!st.length) return;
    cx.beginPath(); cx.moveTo(st[0][0], st[0][1]);
    if (st.length === 1) cx.lineTo(st[0][0] + .1, st[0][1] + .1); else st.slice(1).forEach(p => cx.lineTo(p[0], p[1]));
    cx.stroke();
  });
}
function undoCanvas() { if (!strokes.length) return; strokes.pop(); redraw(); updateUndo(); }
function clearCanvas() { strokes = []; cur = null; if (cv && cx) cx.clearRect(0, 0, cv.width, cv.height); updateUndo(); }

// ---------- 결과 ----------
function result(o) {
  if (o.kind === 'diag') {
    const f = E.STAGE[focusStage()];
    const passed = E.STAGES.filter(s => o.byStage[s.id] === true).length;
    $app.innerHTML = '<div class="pad stack" style="padding-top:24px"><div class="center">' + A.capy({ mood: 'happy' }) + '</div>' +
      '<h2>실력 확인 끝! 수고했어</h2><p>' + passed + '개 단계는 벌써 잘해서 건너뛸게. 오늘부터 <b>' + esc(f.name) + '</b>부터 시작하자!</p>' +
      '<div class="card">' + E.STAGES.filter(inRange).map(s => '<div class="row" style="justify-content:space-between"><span>' + esc(s.name) + '</span><span class="muted">' + (o.byStage[s.id] === true ? '통과' : o.byStage[s.id] === false ? '여기부터 연습' : '아직 안 봄') + '</span></div>').join('') + '</div>' +
      '<button class="main" id="h">좋아!</button></div>';
    document.getElementById('h').onclick = () => go('home');
    return;
  }
  const pct = o.tot ? Math.round(o.ok / o.tot * 100) : 0;
  const un = (o.unlocked || []).map(id => E.STAGE[id].name);
  const f = E.STAGE[focusStage()];
  $app.innerHTML = '<div class="pad stack" style="padding-top:24px"><div class="center pop">' + A.capy({ mood: 'happy' }) + '</div>' +
    '<h2 class="center">' + (o.noReward ? '복습 완료!' : o.kind === 'weekly' ? '주간 점검 끝!' : '오늘 몫 완료!') + '</h2>' +
    (o.noReward ? '<div class="card center" style="background:#eef7ff"><h3 style="margin:0">📚 이미 익힌 단계 복습 완료!</h3><p style="margin:6px 0 0">' + (o.reviewBonus ? '🔄 오늘 첫 복습 보너스로 <b>당근 ' + o.reviewBonus + '개</b>를 받았어!' : '연습 모드라 당근 보상은 없어요. 하루 첫 복습 때는 보너스 +3!') + '</p></div>' : '') +
    '<div class="kpis"><div><b>' + o.ok + '/' + o.tot + '</b>맞힘</div><div><b id="kpiEarn">' + (o.earned || 0) + '</b>당근</div><div><b>' + S.streak.count + '일</b>연속</div></div>' +
    (o.streakBonus ? '<div class="card center pop" style="background:linear-gradient(135deg,#fff3c4,#ffd6e7)"><h3 style="margin:0">🔥 ' + S.streak.count + '일 연속 달성!</h3><p style="margin:6px 0 0">연속 출석 보너스 <b>당근 ' + o.streakBonus + '개</b>를 받았어!</p></div>' : '') +
    (o.reviewBonus ? '<div class="card center pop" style="background:linear-gradient(135deg,#e3f7ff,#e7e9ff)"><h3 style="margin:0">🔄 복습 보너스 +' + o.reviewBonus + '!</h3><p style="margin:6px 0 0">오늘 첫 복습을 마쳤어. 보너스 당근 <b>' + o.reviewBonus + '개</b>를 받았어!</p></div>' : '') +
    (o.comboGain ? '<div class="card center" style="background:#fff6e0"><h3 style="margin:0">🔥 연속 정답 콤보 보너스 +' + o.comboGain + '!</h3><p style="margin:6px 0 0">최고 <b>' + o.comboBest + '연속</b>까지 맞혔어. 콤보로 당근 ' + o.comboGain + '개를 더 받았어!</p></div>' : '') +
    (o.chest ? '<div class="card center lucky" id="luckyCard" style="background:linear-gradient(135deg,#ffe9f5,#efe3ff)"><h3 style="margin:0">🎁 오늘의 행운 상자</h3><p style="margin:6px 0 10px">오늘의 연산을 끝냈어! 상자를 열면 당근이 <b>5~15개</b> 나와.</p><button class="main" id="luckyBtn" type="button">🎁 행운 상자 열기</button></div>' : '') +
    (un.length ? '<div class="card center"><h3>새 단계 열림!</h3><p>' + un.map(esc).join(', ') + ' 익힘 완료. 보너스 당근 10개!</p></div>' : '') +
    (o.kind !== 'weekly' ? '<div class="card"><div class="muted">' + esc(f.name) + ' 익히기</div><div class="meter"><i style="width:' + Math.round(masteryProgress(f.id) * 100) + '%"></i></div><div class="muted" style="margin-top:4px"><b>' + masteryText(f.id) + '</b> · 서로 다른 날 14일 이상 풀고, 최근 20문제 중 18문제를 맞히면 다음 단계가 열려요.</div></div>' : '') +
    '<p class="center">' + (o.noReward ? '익힌 단계를 다시 한 번 풀어 봤어! 아주 좋아.' : pct >= 90 ? '완벽에 가까워! 콩이가 당근 파티를 열었어.' : pct >= 70 ? '잘했어! 헷갈린 건 깡총이가 내일 다시 가져올게.' : '오늘도 끝까지 했다는 게 제일 멋져. 내일 또 하자!') + '</p>' +
    '<button class="main" id="h">홈으로</button></div>';
  if (un.length || pct >= 90 || o.streakBonus || o.reviewBonus) { sYay(); setTimeout(() => confetti(o.streakBonus ? 36 : 24), 300); }
  const gotSp = grantSpecials(); if (gotSp.length) setTimeout(() => celebrate(gotSp[0], '특별 선물을 받았어!'), 900);
  const luckyBtn = document.getElementById('luckyBtn'); if (luckyBtn) luckyBtn.onclick = () => openLuckyChest(o);
  document.getElementById('h').onclick = () => go('home');
}
// 🎁 오늘의 행운 상자: 오늘의 연산을 마치면 하루 한 번 열어 당근 5~15개를 받는다
function openLuckyChest(o) {
  if (S.luckyChestDate === today()) return;
  const amt = 5 + Math.floor(Math.random() * 11); // 5 ~ 15
  S.luckyChestDate = today(); S.bananas += amt; save();
  sTap(); sYay(); confetti(36);
  if (o && typeof o.earned === 'number') o.earned += amt;
  const card = document.getElementById('luckyCard');
  if (card) {
    card.classList.add('opened');
    card.innerHTML = '<div class="lucky-gift pop">' + A.banana(64) + '</div><h3 style="margin:0">🎉 행운 상자 열림!</h3><p style="margin:6px 0 0">당근 <b>' + amt + '개</b>를 받았어!</p><div class="lucky-amt pop">+' + amt + '</div>';
  }
  const kpi = document.getElementById('kpiEarn'); if (kpi) { kpi.textContent = (o && o.earned) || amt; const box = kpi.parentElement; box.classList.remove('bump'); void box.offsetWidth; box.style.animation = 'bump .5s var(--spring)'; }
}

// ---------- 단계 지도 ----------
function map() {
  dockSet('map');
  const f = focusStage();
  $app.innerHTML = '<div class="top"><button class="x" id="back" aria-label="뒤로">←</button><h2 style="margin:0" class="grow">단계 지도</h2>' + bananaPill() + '</div>' +
    '<p class="pad muted" style="margin:0;padding-top:0">지금 ' + curGrade() + '학년 ' + semester() + '학기예요. 익힌 단계와 지금 단계는 눌러서 따로 연습할 수 있어요.</p>' +
    '<div class="path">' + E.STAGES.map((s, i) => {
      const x = st(s.id), cls = x.mastered ? 'ok' : s.id === f ? 'cur' : 'lock', future = !inRange(s);
      return '<button class="stone ' + cls + '" data-id="' + s.id + '"><span class="n">' + (x.mastered ? '★' : i + 1) + '</span><span class="grow">' + esc(s.name) +
        '<small>' + s.grade + ' ' + s.sem + '학기' + (s.id === f ? ' · 지금 여기!' : schoolNow(s) ? ' · 학교에서 지금 배워요' : future && !x.mastered ? ' · ' + s.g + '학년이 되면 열려요' : '') + (x.mastered ? ' · 복습 (보상 없음)' : '') + '</small>' + (s.id === f ? '<span class="meter"><i style="width:' + Math.round(masteryProgress(s.id) * 100) + '%"></i></span><small>익히기 ' + masteryText(s.id) + ' (14일 · 18/20문제 필요)</small>' : '') + '</span></button>';
    }).join('') + '</div>';
  document.getElementById('back').onclick = () => go('home');
  document.querySelectorAll('.stone').forEach(b => b.onclick = () => {
    const id = b.dataset.id;
    if (!unlocked(id)) { const sg = E.STAGE[id]; b.querySelector('small').textContent = inRange(sg) ? '앞 단계를 먼저 익히면 열려요' : sg.g + '학년이 되면 열려요. 지금 학년 단계를 다 익히면 미리 할 수 있어요'; return; }
    const list = []; for (let i = 0; i < S.settings.perDay; i++) list.push(E.generate(id));
    startSession('practice', list, id);
  });
}

// ---------- 꾸미기 배경 (마당) ----------
// 1번 배경은 처음부터 무료로 가지고, 2·3·4번 배경은 꾸미기 가게에서 당근으로 산다.
let stkPage = Math.min(STK_PAGES.length - 1, Math.max(0, S.stkPage | 0));
function bgOwned(i) { return i === 0 || (Array.isArray(S.bgOwned) && S.bgOwned.indexOf(i) >= 0); }
function bgOwnedCount() { return STK_PAGES.filter((_, i) => bgOwned(i)).length; }
let bgPickOpen = false;
function closeBgPick() { const el = document.getElementById('bgPick'); if (el) el.remove(); bgPickOpen = false; }
// 홈 화면 배경 배지에서 여는 '배경 고르기' — 가진 배경은 눌러서 바로 바꾸고, 잠긴 배경은 꾸미기 가게로 안내
function openBgPick() {
  closeBgPick();
  const rows = STK_PAGES.map((p, i) => {
    const mine = bgOwned(i), cur = stkPage === i;
    return '<button class="bgopt' + (cur ? ' on' : '') + (mine ? '' : ' lock') + '" data-' + (mine ? 'bgset' : 'bgbuy') + '="' + i + '">' +
      '<span class="bgsw pg' + i + '">' + p.emoji + '</span><span class="grow" style="text-align:left"><b class="jua">' + esc(p.title) + '</b>' +
      '<small>' + (cur ? '지금 이 배경이에요 ✓' : mine ? '눌러서 이 배경으로 바꾸기' : '🔒 ' + A.banana(14) + ' ' + p.price + ' · 꾸미기 가게에서 사요') + '</small></span></button>';
  }).join('');
  const fb = document.createElement('div');
  fb.className = 'fb bgpick'; fb.id = 'bgPick';
  fb.innerHTML = '<div class="row" style="justify-content:space-between;margin-bottom:10px"><b class="jua" style="font-size:22px">🖼️ 배경 고르기</b><button class="x" id="bgPickClose" aria-label="닫기">✕</button></div><div class="bgopts">' + rows + '</div>';
  document.body.appendChild(fb);
  bgPickOpen = true;
  document.getElementById('bgPickClose').onclick = () => { sTap(); closeBgPick(); };
  fb.querySelectorAll('[data-bgset]').forEach(b => b.onclick = () => { const i = +b.dataset.bgset; closeBgPick(); stkPageGo(i); });
  fb.querySelectorAll('[data-bgbuy]').forEach(b => b.onclick = () => { const i = +b.dataset.bgbuy; closeBgPick(); bgShopGo(i); });
}
// 아직 안 산 배경을 누르면 꾸미기 가게의 '배경' 칸으로 데려가 그 배경을 골라 둔다
function bgShopGo(i) {
  closeBgPick();
  shopTab = 'bgpage'; tryBg = i; tryId = '';
  if (i >= 0 && !bgOwned(i)) toast('🔒 ' + STK_PAGES[i].name + ' — 꾸미기 가게에서 당근 ' + STK_PAGES[i].price + '개로 살 수 있어요!');
  go('shop');
}
function stkPageBarHTML() {
  const p = stkPage, n = STK_PAGES.length, pv = p - 1, nx = p + 1;
  const pvLock = pv >= 0 && !bgOwned(pv), nxLock = nx < n && !bgOwned(nx);
  return '<div class="pagebar">' +
    '<button class="pgarr' + (pv < 0 ? ' off' : '') + '" data-pgd="-1" aria-label="앞 배경">' + (pvLock ? '🔒' : '◀') + '</button>' +
    '<button class="pgname" data-pgpick="1" aria-label="배경 고르기">' + esc(STK_PAGES[p].name) + '<span class="pgno">' + (p + 1) + '/' + n + '</span><span class="pgdown">▾</span></button>' +
    '<button class="pgarr' + (nx >= n ? ' off' : '') + '" data-pgd="1" aria-label="다음 배경">' + (nxLock ? '🔒' : '▶') + '</button>' +
    '</div>';
}
function stkBindPageBar() {
  document.querySelectorAll('[data-pgd]').forEach(b => b.onclick = () => stkPageGo(stkPage + (+b.dataset.pgd)));
  const pick = document.querySelector('[data-pgpick]'); if (pick) pick.onclick = () => { sTap(); openBgPick(); };
}
function stkPageGo(i) {
  if (i < 0 || i >= STK_PAGES.length || i === stkPage) return;
  if (!bgOwned(i)) { sTap(); bgShopGo(i); return; }   // 아직 안 산 배경은 꾸미기 가게로 안내
  closeBgPick();
  stkPage = i; stkSel = null; S.stkPage = i; save(); sTap(); go('home');
}
function toast(msg) {
  const old = document.getElementById('toast'); if (old) old.remove();
  const el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.textContent = msg;
  document.body.appendChild(el); setTimeout(() => { el.remove(); }, 2800);
}

// ---------- 스티커 꾸미기 (산 아이템을 캐릭터·마당 위에 자유롭게) ----------
let stkEdit = false, stkSel = null;
function stkList() {
  if (!Array.isArray(S.items.stickers)) S.items.stickers = [];
  const num = (v, d) => isFinite(+v) ? +v : d;
  S.items.stickers.forEach(k => {
    k.x = num(k.x, 50); k.y = num(k.y, 50); k.s = num(k.s, 1); k.r = num(k.r, 0);
    // 캐릭터와 함께 움직일지(붙은 곳): main(보리·콩이) · sub(몽글이·깡총이) · bg(배경)
    // 비어 있으면 화면을 보고 정한다 (stkFixAnchors)
    if (k.anchor !== 'main' && k.anchor !== 'sub' && k.anchor !== 'bg') k.anchor = '';
    // 캐릭터 앞(front)에 그릴지 뒤(back)에 그릴지. 비어 있으면 부위로 정한다
    if (k.layer !== 'back' && k.layer !== 'front') k.layer = stkDefaultLayer(k.id);
    // 어느 마당(페이지)에 붙인 스티커인지. 예전 기록은 1페이지로 친다
    if ((k.page | 0) !== k.page || k.page < 0 || k.page >= STK_PAGES.length) k.page = 0; // 마당 번호(0부터) — 예전 기록·바뀐 마당 수에 맞게
    // 어느 면에 붙인 스티커인지. 예전 기록은 앞면으로 친다
    if (k.side !== 'back') k.side = 'front';
  });
  return S.items.stickers;
}
function stkPageList() { return stkList().filter(k => k.page === stkPage); }
function stkOf(id) { return stkPageList().find(k => k.id === id); }
function stkPlaced() { const o = {}; stkPageList().forEach(k => { o[k.id] = k; }); return o; }
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
// 예전 부위별 착용(equip)을 스티커로 한 번만 옮긴다. 입고 있던 것이 사라지지 않게.
function stkMigrate() {
  if (!S.items || typeof S.items !== 'object') S.items = { owned: [], stickers: [], equip: {}, stk: 2 };
  if (!Array.isArray(S.items.owned)) S.items.owned = [];
  if (!Array.isArray(S.items.stickers)) S.items.stickers = [];
  if (S.items.stk === 2) return;
  const eq = S.items.equip || {};
  Object.keys(eq).forEach(slot => {
    const id = eq[slot]; if (!id || S.items.stickers.some(k => k.id === id)) return;
    const p = (A.STK_POS && A.STK_POS[slot]) || [50, 50];
    S.items.stickers.push({ id: id, x: p[0], y: p[1], s: 1, r: 0 });
  });
  S.items.equip = {}; S.items.stk = 2; save();
}
// 가진 스티커 하나를 스티커판에 붙인다 (이미 붙어 있으면 그대로 둔다)
// 새 스티커를 처음 붙일 자리: 지금 그려진 캐릭터의 부위에 맞춘다 (마당 크기가 바뀌어도 제자리)
function yardDefaultPos(slot) {
  if ((slot === 'bg' && !yard.edit) || (yard.edit && yardEditChar === 'bg')) return null;
  const sc = document.querySelector('.scene'); if (!sc) return null;
  const want = yard.edit ? (yardEditChar === 'sub' ? '.axo' : '.capy') : (slot === 'axo' ? '.axo' : '.capy');
  const ch = sc.querySelector('.chars ' + want);
  const fr = STK_DEF_FR[slot];
  if (ch) {
    const b = sc.getBoundingClientRect(), r = ch.getBoundingClientRect();
    if (b.width && b.height && r.width && r.height) {
      const cx = (r.left - b.left + r.width / 2) / b.width * 100;
      const cy = (r.top - b.top) / b.height * 100 + r.height / b.height * 100 * (fr == null ? .4 : fr);
      return [cx, cy];
    }
  }
  // 가게 미리보기처럼 홈 무대가 화면에 없을 때: 마지막으로 잰 홈 무대 기준으로 같은 자리를 계산한다
  const g = yard.geo; if (!g) return null;
  const A0 = g.actors[slot === 'axo' ? 'sub' : 'main']; if (!A0) return null;
  return [A0.hf.x / g.sw * 100, (A0.hf.y + ((fr == null ? .4 : fr) - 1) * A0.H) / g.sh * 100];
}
function stkTabTarget() { return yardEditChar === 'bg' ? 'bg' : (yardEditChar === 'sub' ? 'sub' : 'main'); }
// 스티커를 어느 면에 붙였는지: 정면(front) · 뒷모습(back). 예전 기록은 정면으로 친다
function stkSideOf(k) { return k && k.side === 'back' ? 'back' : 'front'; }
// v2.18: 이 스티커가 지금 편집 중인 탭(보리·몽글이·배경 + 앞모습·뒷모습)에 붙어 있는지
// (편집이 아니면 붙어 있기만 하면 참). 캐릭터는 지금 보는 면에 붙은 스티커만 이 탭으로 친다
function stkOnTab(k) {
  if (!k) return false;
  if (!yard.edit) return true;
  const an = k.anchor || stkAnchorBySlot(k.id);
  if (an !== stkTabTarget()) return false;
  return an === 'bg' || stkSideOf(k) === yardEditSide;
}
// 지금 탭에는 없지만 다른 곳(다른 면·다른 캐릭터·배경)에 붙어 있는 스티커 안내
function stkOtherPlaceText(k) {
  const an = k && (k.anchor || stkAnchorBySlot(k.id));
  if (yard.edit && an === stkTabTarget() && an !== 'bg') return (stkSideOf(k) === 'back' ? '뒷모습에' : '앞모습에') + ' 붙어 있어요';
  return '다른 곳에 붙어 있어요';
}
function stkPlacedHere() { const o = {}; stkPageList().forEach(k => { if (stkOnTab(k)) o[k.id] = k; }); return o; }
function stkPlace(id) {
  const it = A.SHOP.find(x => x.id === id);
  if (!it || S.items.owned.indexOf(id) < 0) return;
  const ex = stkOf(id);
  if (ex && stkOnTab(ex)) { stkSel = id; save(); return; }   // 이미 이 탭에 붙어 있다
  if (ex) {
    // 다른 탭(다른 캐릭터·배경)에 붙어 있던 스티커 → 지금 탭으로 옮겨 붙인다 (v2.17 슬롯 경계 없음)
    const p = yardDefaultPos(it.slot) || (A.STK_POS && A.STK_POS[it.slot]) || [50, 50];
    ex.anchor = stkTabTarget(); ex.side = stkTabTarget() === 'bg' ? 'front' : yardEditSide; ex.x = p[0]; ex.y = p[1];
    yardAdopt(ex);
    const el = stkEl(id); if (el) el.dataset.anchor = ex.anchor;
    stkSel = id; save(); return;
  }
  if (!ex) {
    const p = yardDefaultPos(it.slot) || (A.STK_POS && A.STK_POS[it.slot]) || [50, 50];
    let h = 0; for (const c of id) h += c.charCodeAt(0);
    const k = { id: id, x: clampN(p[0] + (h % 13) - 6, 12, 88), y: clampN(p[1] + (h % 9) - 4, 10, 90), s: 1, r: 0, page: stkPage };
    if (yard.edit) {
      // v2.17: 아이템의 캐릭터 슬롯 구분 없이, 지금 고른 탭(보리·몽글이·배경)에 그대로 붙인다
      k.anchor = stkTabTarget(); k.side = stkTabTarget() === 'bg' ? 'front' : yardEditSide;
    } else {
      k.anchor = stkAnchorFor(id, k.x, k.y); k.side = 'front'; k.layer = stkDefaultLayer(id);
    }
    stkList().push(k);
    yardAdopt(k);      // 편집 모드에서 크게 본 자리라면 마당 크기 기준으로
  }
  stkSel = id; save();
}
// 스티커판에서만 떼고 보유 목록(owned)에는 그대로 남긴다
function stkUnstick(id) { const k = stkOf(id); S.items.stickers = stkList().filter(x => x !== k); save(); }   // 고른 표시는 남겨 '붙이기'로 바로 다시 붙일 수 있게
// ---------- 층: 캐릭터 뒤(back) · 캐릭터 앞(front) ----------
// 배경 소품(bg)은 처음 붙여도 캐릭터를 가리지 않게 뒤층에서 시작한다
function stkDefaultLayer(id) {
  return (A.SHOP.find(x => x.id === id) || {}).slot === 'bg' ? 'back' : 'front';
}
function stkLayerOf(k) { return k && k.layer === 'back' ? 'back' : 'front'; }
// 배열 순서 = 그 층 안의 겹침 순서(뒤→앞). 뒤층을 항상 앞에 모아 둔다
function stkNormalize() {
  const L = stkList(), out = [];
  // 배열 순서 = 겹침 순서. 마당(페이지)별로 모으고, 그 안에서 뒤층 → 앞층 순으로 둔다
  for (let p = 0; p < STK_PAGES.length; p++) {
    const inP = L.filter(k => k.page === p);
    inP.filter(k => stkLayerOf(k) === 'back').forEach(k => out.push(k));
    inP.filter(k => stkLayerOf(k) === 'front').forEach(k => out.push(k));
  }
  out.forEach((k, i) => { L[i] = k; });
  L.length = out.length;
  return L.filter(k => k.page === stkPage && stkLayerOf(k) === 'back').length;
}
// 각 스티커의 z-index: 캐릭터가 100이므로 뒤층은 1~99, 앞층은 101~199에 고르게 편다
function stkZMap() {
  stkNormalize();
  const L = stkPageList(), back = L.filter(k => stkLayerOf(k) === 'back'), front = L.filter(k => stkLayerOf(k) === 'front'), map = {};
  back.forEach((k, i) => { map[k.id] = back.length > 1 ? Math.round(1 + i * 98 / (back.length - 1)) : 50; });
  front.forEach((k, i) => { map[k.id] = front.length > 1 ? Math.round(101 + i * 98 / (front.length - 1)) : 150; });
  return map;
}
function stkZOf(id) { return stkZMap()[id] || 150; }
// 앞으로(+1)·뒤로(-1): 같은 층에서 한 칸씩. 그 층의 끝에서는 캐릭터 반대쪽 층으로 넘어간다
function stkStep(id, d) {
  const k = stkOf(id); if (!k) return;
  const L = stkPageList(), layer = stkLayerOf(k), same = L.filter(x => stkLayerOf(x) === layer);
  const r = same.indexOf(k), all = stkList();
  // 같은 층 안에서 이웃과 자리를 맞바꾼다 (다른 마당 스티커는 건드리지 않는다)
  const swap = (x, y) => { const i = all.indexOf(x), j = all.indexOf(y); if (i > -1 && j > -1) { all[i] = y; all[j] = x; } };
  if (d > 0) {
    if (r >= 0 && r < same.length - 1) swap(k, same[r + 1]);
    else if (layer === 'back') { k.layer = 'front'; }   // 캐릭터 뒤 맨 앞 → 캐릭터 앞(가장 가까이)
  } else {
    if (r > 0) swap(k, same[r - 1]);
    else if (layer === 'front') { k.layer = 'back'; }   // 캐릭터 앞 맨 뒤 → 캐릭터 뒤(가장 가까이)
  }
  stkNormalize(); save();
}
function stkScale(id, mul) { const k = stkOf(id); if (!k) return; k.s = clampN(Math.round((k.s || 1) * mul * 100) / 100, .45, 3); save(); }
function stkRot(id) { const k = stkOf(id); if (!k) return; k.r = ((Math.round(k.r || 0) + 15) % 360 + 360) % 360; save(); }
// 스티커 크기: 긴 쪽(가로·세로 중 큰 쪽)이 기준이 되게 해서 세로로 긴 아이템이 화면을 덮지 않게 한다
function stkW(id, an) {
  const it = A.SHOP.find(x => x.id === id), k = stkOf(id);
  const base = (A.STK_W && it && A.STK_W[it.slot]) || 24;
  const r = A.itemRatio ? A.itemRatio(id) : 1;
  // v2.17: 슬롯이 아니라 붙은 곳을 기준으로 크기를 정한다 — 배경에 붙으면 크게, 캐릭터에 붙으면 아담하게
  const anchor = an || (k && k.anchor) || stkAnchorBySlot(id);
  const fit = anchor === 'bg' ? 1 : .55;
  return base * Math.min(1, r) * ((k && k.s) || 1) * fit;
}
// ---------- 캐릭터와 함께 움직이기 ----------
// 스티커가 붙은 곳: main(보리·콩이) · sub(몽글이·깡총이) · bg(배경)
function stkAnchorBySlot(id) {
  const it = A.SHOP.find(x => x.id === id), slot = it && it.slot;
  if (slot === 'bg') return 'bg';
  if (slot === 'axo') return 'sub';
  return 'main';
}
// 캐릭터가 스티커판에서 차지하는 자리(%)
function stkCharZone(sel) {
  const sc = document.querySelector('.scene'), ch = sc && sc.querySelector('.chars ' + sel);
  if (!sc || !ch) return null;
  const b = sc.getBoundingClientRect(), r = ch.getBoundingClientRect();
  if (!b.width || !b.height || !r.width || !r.height) return null;
  return { x0: (r.left - b.left) / b.width * 100, x1: (r.right - b.left) / b.width * 100, y0: (r.top - b.top) / b.height * 100, y1: (r.bottom - b.top) / b.height * 100 };
}
// 그 자리(x, y)에 붙은 스티커가 어느 캐릭터를 따라 움직여야 하는지 (화면을 못 재면 null)
function stkAnchorAt(x, y) {
  const m = stkCharZone('.capy'), s = stkCharZone('.axo');
  if (!m && !s) return null;
  const inz = (z, pad) => !!z && x >= z.x0 - pad && x <= z.x1 + pad && y >= z.y0 - pad && y <= z.y1 + pad;
  if (inz(m, 4)) return 'main';
  if (inz(s, 2)) return 'sub';
  return 'bg';
}
// 캐릭터와 스티커가 같은 박자로 움직이게 애니메이션 시작 시각을 맞춘다
function stkSyncAnim() {
  const sc = document.querySelector('.scene'); if (!sc) return;
  [['main', '.capy'], ['sub', '.axo']].forEach(p => {
    const ch = sc.querySelector('.chars ' + p[1]);
    if (!ch || !ch.getAnimations) return;
    const ca = ch.getAnimations(); if (!ca.length) return;
    const t = ca[0].currentTime;
    sc.querySelectorAll('.stk[data-anchor="' + p[0] + '"]').forEach(el => {
      const mv = el.querySelector('.stkmv');
      if (!mv || !mv.getAnimations) return;
      const a = mv.getAnimations(); if (!a.length) return;
      try { a[0].currentTime = t; } catch (e) {}
    });
  });
}
// 스티커 한 개의 DOM(문자열). 전체를 다시 그리지 않고 이 조각만 붙였다 뗀다.
// 붙은 곳 정하기: 배경 소품(bg 부위)은 배경에 고정, 나머지는 실제로 그려진 캐릭터 자리로 정한다
function stkAnchorFor(id, x, y) {
  // v2.17: 슬롯으로 캐릭터를 가리지 않는다 — 놓인 자리를 보고 붙을 곳을 정하고, 잴 수 없을 때만 슬롯을 참고한다
  const a = stkAnchorAt(x, y);
  return a || stkAnchorBySlot(id);
}
// 화면에 그려진 캐릭터 자리를 보고, 아직 정해지지 않은 스티커의 붙은 곳을 한 번 정해 둔다
function stkFixAnchors() {
  let changed = false;
  stkPageList().forEach(k => {
    if (k.anchor) return;
    if (!stkCharZone('.capy') && !stkCharZone('.axo')) return;
    const a = stkAnchorFor(k.id, k.x, k.y); if (!a) return;
    k.anchor = a; changed = true;
    const el = stkEl(k.id); if (el) el.dataset.anchor = a;
  });
  if (changed) { save(); stkSyncAnim(); }
}
function stkNodeHTML(k, zm) {
  const pic = A.item(k.id); if (!pic) return '';
  const on = stkEdit && stkSel === k.id;
  const nm = (A.SHOP.find(x => x.id === k.id) || {}).name || k.id;
  const z = (zm && zm[k.id]) || stkZOf(k.id), ly = stkLayerOf(k);
  const an = k.anchor || stkAnchorBySlot(k.id);
  return '<div class="stk' + (on ? ' sel' : '') + '" data-stk="' + esc(k.id) + '" data-anchor="' + an + '" data-layer="' + ly + '" role="img" aria-label="' + esc(nm) + ' 스티커" style="left:' + k.x.toFixed(1) + '%;top:' + k.y.toFixed(1) + '%;width:' + stkW(k.id, an).toFixed(1) + '%;transform:translate(-50%,-50%);z-index:' + z + '">' +
    '<div class="stkmv"><div class="stkrt" style="transform:rotate(' + (k.r || 0) + 'deg)">' + pic + '</div></div>' +
    (on ? '<button class="stkx" data-unstick="' + esc(k.id) + '" aria-label="떼기">✕</button>' : '') + '</div>';
}
function stkBoardHTML(extra, page) {
  const zm = stkZMap();
  const L = (page == null || page === stkPage) ? stkPageList() : stkList().filter(k => k.page === page);
  return '<div class="stkboard' + (stkEdit ? ' edit' : '') + '" id="board">' + L.map(k => stkNodeHTML(k, zm)).join('') + (extra || '') + '</div>';
}
// 보드 위에서 그 스티커의 DOM 요소를 찾는다
function stkEl(id) {
  const board = document.getElementById('board'); if (!board) return null;
  return Array.prototype.find.call(board.querySelectorAll('.stk'), el => el.dataset.stk === id) || null;
}
// 크기·회전은 그 스티커 요소에만 바로 반영한다 (전체 다시 그리기 없음 → 깜빡임 없음)
function stkApplyStyle(id) {
  const el = stkEl(id), k = stkOf(id); if (!el || !k) return;
  el.style.width = stkW(id, k.anchor || stkAnchorBySlot(id)).toFixed(1) + '%';
  const rt = el.querySelector('.stkrt');
  if (rt) rt.style.transform = 'rotate(' + (k.r || 0) + 'deg)';
}
// 겹침 순서(앞으로/뒤로)를 z-index로 반영한다. 층(캐릭터 앞/뒤)이 바뀌면 표시도 같이 바꾼다
// v2.17: 편집 모드의 캐릭터 스티커는 캐릭터 몸(z-index zA) 기준 앞/뒤로 그리고, 그 안에서 층(뒤→앞) 순서를 지킨다
function stkEditZOf(k, zm, a) {
  const zA = 100 + Math.round(a.y * 2), z = (zm && zm[k.id]) || 150;
  const matched = (stkSideOf(k) === 'back') === !!a.back;
  return matched ? zA + 1 + z : zA - 200 + z;
}
function stkApplyZ() {
  const zm = stkZMap();
  const editChar = yard.edit && yardEditChar !== 'bg' && yard.ready;
  stkPageList().forEach(k => {
    const el = stkEl(k.id); if (!el) return;
    const an = k.anchor || stkAnchorBySlot(k.id);
    let z = zm[k.id] || 150;
    if (editChar && (an === 'main' || an === 'sub')) {
      const a = yard.actors.filter(x => x.key === an)[0];
      if (a) z = stkEditZOf(k, zm, a);
    }
    el.style.zIndex = String(z);
    el.dataset.layer = stkLayerOf(k);
  });
  if (editChar) yardFollow();   // 캐릭터 스티커 z를 바로 다시 맞춘다 (깜빡임·지연 없음)
}
// 스티커를 보드에 붙이거나 뗀다 — 캐릭터·버튼 영역은 건드리지 않는다
function stkAddNode(id) {
  const board = document.getElementById('board'), k = stkOf(id);
  if (!board || !k) return;
  let el = stkEl(id);
  if (!el) { board.insertAdjacentHTML('beforeend', stkNodeHTML(k)); el = stkEl(id); if (el) stkBindEl(el, board); stkSyncAnim(); yardRecalib(); return; }
  // 이미 있던 노드를 다른 탭으로 옮겨 붙인 경우: 붙은 곳 표시·크기(배경/캐릭터 비율)·겹침 순서를 다시 맞춘다
  el.dataset.anchor = k.anchor || stkAnchorBySlot(id);
  stkSyncAnim(); yardRecalib(); stkApplyStyle(id); stkApplyZ();
}
function stkRemoveNode(id) { const el = stkEl(id); if (el) el.remove(); stkApplyZ(); yardRecalib(); }
function stkMarkSel() {
  const board = document.getElementById('board'); if (!board) return;
  board.querySelectorAll('.stk').forEach(el => {
    const on = el.dataset.stk === stkSel;
    el.classList.toggle('sel', on);
    const x = el.querySelector('.stkx');
    if (on && !x) el.insertAdjacentHTML('beforeend', '<button class="stkx" data-unstick="' + esc(el.dataset.stk) + '" aria-label="떼기">✕</button>');
    if (!on && x) x.remove();
  });
  stkBindUnstick();
}
function stkBindUnstick() {
  const board = document.getElementById('board'); if (!board) return;
  board.querySelectorAll('[data-unstick]').forEach(b => b.onclick = e => {
    e.stopPropagation(); sTap();
    const id = b.dataset.unstick;
    stkUnstick(id); stkRemoveNode(id); stkMarkSel(); stkSelSync();
  });
}
// 스티커 꾸미기 끌기 범위: 배경 아이템은 무대(보드) 전체, 캐릭터 아이템은 그 캐릭터 몸 영역 주변 안
function stkDragBounds(k, el) {
  const board = document.getElementById('board'); if (!board) return { x1: 2, x2: 98, y1: 2, y2: 98 };
  const br = board.getBoundingClientRect(); if (!br.width || !br.height) return { x1: 0, x2: 100, y1: 0, y2: 100 };
  const er = el.getBoundingClientRect();
  const hw = (er.width / 2) / br.width * 100, hh = (er.height / 2) / br.height * 100;
  const an = (yard.edit && yardEditChar === 'bg') ? 'bg' : (k.anchor || stkAnchorBySlot(k.id));
  const sx = Math.max(3, Math.min(20, hw)), sy = Math.max(4, Math.min(20, hh));
  if (an === 'bg') {
    // 배경(무대) 전체 — 스티커가 무대 밖으로 잘리지 않는 만큼만 가장자리를 남긴다
    const mx = Math.max(3, Math.min(45, hw)), my = Math.max(4, Math.min(45, hh));
    return { x1: mx, x2: 100 - mx, y1: my, y2: 100 - my };
  }
  // 캐릭터 아이템: 지금 화면에 그려진 그 캐릭터 몸 영역에 살짝 여유를 둔 안에서만 (무대 밖으로는 나가지 않게)
  const z = stkCharZone(an === 'sub' ? '.axo' : '.capy');
  if (!z) return { x1: sx, x2: 100 - sx, y1: sy, y2: 100 - sy };
  const px = (z.x1 - z.x0) * .18, py = (z.y1 - z.y0) * .14;
  const b = { x1: Math.max(z.x0 - px, sx), x2: Math.min(z.x1 + px, 100 - sx), y1: Math.max(z.y0 - py, sy), y2: Math.min(z.y1 + py, 100 - sy) };
  if (b.x1 > b.x2) b.x1 = b.x2 = clampN((z.x0 + z.x1) / 2, sx, 100 - sx);
  if (b.y1 > b.y2) b.y1 = b.y2 = clampN((z.y0 + z.y1) / 2, sy, 100 - sy);
  return b;
}
let stkDrag = null;
// 스티커 하나에 끌어 옮기기 손잡이를 붙인다 (한 번만)
function stkBindEl(el, board) {
  if (!el || el.__stkBound) return;
  el.__stkBound = true;
  el.addEventListener('pointerdown', e => {
    if (!stkEdit) return;
    if (e.target.closest('[data-unstick]')) return;
    const k = stkOf(el.dataset.stk); if (!k) return;
    e.preventDefault();
    if (stkSel !== k.id) { stkSel = k.id; stkMarkSel(); stkSelSync(); }
    // 편집 모드에서는 캐릭터가 크게(scale) 보여서 화면의 스티커 자리와 저장된 자리(k.x·k.y, 마당 크기 기준)가 다르다.
    // 손가락이 닿은 순간 '지금 보이는 자리'를 보드 기준 %로 잡아, 그 자리에서 손가락과 1:1로 따라오게 한다.
    const r = board.getBoundingClientRect(), er = el.getBoundingClientRect();
    const cx = (er.left + er.width / 2 - r.left) / r.width * 100, cy = (er.top + er.height / 2 - r.top) / r.height * 100;
    k.x = cx; k.y = cy;
    // 끌 수 있는 범위: 배경 아이템은 무대 전체, 캐릭터 아이템은 그 캐릭터 몸 영역 주변 안
    const b = stkDragBounds(k, el);
    stkDrag = { id: k.id, r: r, b: b, ox: cx - ((e.clientX - r.left) / r.width) * 100, oy: cy - ((e.clientY - r.top) / r.height) * 100, el: el };
    try { el.setPointerCapture(e.pointerId); } catch (err) {}
    el.classList.add('grab');
  });
  el.addEventListener('pointermove', e => {
    if (!stkDrag || stkDrag.id !== el.dataset.stk) return;
    e.preventDefault();
    const k = stkOf(stkDrag.id); if (!k) return;
    const r = board.getBoundingClientRect(); stkDrag.r = r;
    k.x = clampN(((e.clientX - r.left) / r.width) * 100 + stkDrag.ox, stkDrag.b.x1, stkDrag.b.x2);
    k.y = clampN(((e.clientY - r.top) / r.height) * 100 + stkDrag.oy, stkDrag.b.y1, stkDrag.b.y2);
    el.style.left = k.x.toFixed(1) + '%'; el.style.top = k.y.toFixed(1) + '%';
  });
  const end = () => {
    if (!stkDrag) return;
    const id = stkDrag.id; stkDrag = null; el.classList.remove('grab');
    // v2.17: 아이템 슬롯 구분 없이 지금 편집 중인 탭을 따른다 (배경 탭 → bg, 캐릭터 탭 → 그 캐릭터)
    const k = stkOf(id); if (k) {
      let an;
      if (yard.edit && yardEditChar === 'bg') an = 'bg';
      else if (k.anchor === 'main' || k.anchor === 'sub') an = k.anchor;
      else an = yardEditChar === 'sub' ? 'sub' : 'main';
      k.anchor = an; el.dataset.anchor = an;
    }
    if (k) yardAdopt(k, true);   // 편집 모드에서 크게 본 자리를 마당 크기 기준 자리로
    save(); stkSyncAnim(); yardRecalib();
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('lostpointercapture', end);
}
function stkBind() {
  const board = document.getElementById('board'); if (!board || !stkEdit) return;
  board.querySelectorAll('.stk').forEach(el => stkBindEl(el, board));
  stkBindUnstick();
}
// 지금 고른 스티커 (보드에 붙어 있을 때만)
// 지금 고른 스티커 (스티커함에 있는 것 — 붙어 있지 않아도 '붙이기'를 할 수 있게 고른 채로 둔다)
function stkSelNow() {
  if (!stkSel || S.items.owned.indexOf(stkSel) < 0) return null;
  return A.SHOP.find(x => x.id === stkSel) || null;
}
function stkCountText() { return '붙인 스티커 ' + Object.keys(yard.edit ? stkPlacedHere() : stkPlaced()).length + ' / ' + S.items.owned.length + '개'; }
function stkSelBarInner() {
  const sel = stkSelNow(); if (!sel) return '';
  const ex = stkOf(sel.id), on = stkOnTab(ex), other = !!ex && !on, dis = ex ? '' : ' disabled';   // 붙어 있으면(반대 면이라도) 크기·회전·층·떼기를 쓸 수 있다
  return '<span class="nm grow"><b class="jua">' + esc(sel.name) + '</b><small class="muted">' + (on ? '붙어 있어요' : other ? stkOtherPlaceText(ex) : '떼어 둔 스티커') + '</small></span>' +
    '<span class="stkops"><button data-stkact="small"' + dis + '>작게</button><button data-stkact="big"' + dis + '>크게</button>' +
    '<button data-stkact="rot"' + dis + '>돌리기</button><button data-stkact="front"' + dis + '>앞으로</button><button data-stkact="back"' + dis + '>뒤로</button></span>' +
    '<span class="stkpair"><button class="stkon" data-stkact="on"' + (on ? ' disabled' : '') + '>붙이기 ＋</button>' +
    '<button class="red" data-stkact="off"' + (ex ? '' : ' disabled') + '>떼기 ✕</button></span>';
}
function stkSelHTML() {
  return stkSelNow() ? '<div class="stksel">' + stkSelBarInner() + '</div>'
    : '<p class="muted stkhint" style="margin:0">' + (stkEdit && yardEditChar === 'bg' ? '배경 소품을 골라 배경을 꾸며 보세요. 위 배경 배지를 누르면 배경도 바꿀 수 있어요.' : '아래 스티커함에서 톡 누르면 붙어요. 붙인 스티커는 손가락으로 끌어 옮겨요.') + '</p>';
}
function stkBindSelBar() {
  const box = document.getElementById('stkSelBox'); if (!box) return;
  box.querySelectorAll('[data-stkact]').forEach(b => b.onclick = () => stkAct(b.dataset.stkact));
}
// 작게·크게·돌리기·앞으로·뒤로·떼기: 보드의 그 스티커만 DOM으로 바로 고친다
// 작게·크게·돌리기·앞으로·뒤로·붙이기·떼기: 보드의 그 스티커만 DOM으로 바로 고친다 (전체 다시 그리기 없음)
function stkAct(a) {
  const id = stkSel; if (!id) return;
  if (a === 'on') { if (stkOnTab(stkOf(id))) return; sTap(); stkPlace(id); stkAddNode(id); stkMarkSel(); stkSelSync(); return; }
  if (!stkOf(id)) return;   // v2.18: 반대 면에 붙어 있어도(지금 보이는 몸 뒤에 그려진 스티커) 고르면 크기·회전·떼기를 할 수 있다
  sTap();
  if (a === 'small') { stkScale(id, 1 / 1.25); stkApplyStyle(id); }
  else if (a === 'big') { stkScale(id, 1.25); stkApplyStyle(id); }
  else if (a === 'rot') { stkRot(id); stkApplyStyle(id); }
  else if (a === 'front') { stkStep(id, 1); stkApplyZ(); }
  else if (a === 'back') { stkStep(id, -1); stkApplyZ(); }
  else if (a === 'off') { stkUnstick(id); stkRemoveNode(id); stkMarkSel(); stkSelSync(); }
}
// 고른 표시(테두리·스티커함 ✓·개수)만 갱신한다. 스티커함을 통째로 다시 그리지 않는다.
// 고른 표시(테두리·스티커함 ✓·개수)와 고른 스티커 막대만 갱신한다. 스티커함·무대는 다시 그리지 않는다.
function stkSelSync() {
  const p = document.getElementById('stkpanel'); if (!p) return;
  const placed = stkPlacedHere();
  p.querySelectorAll('[data-pick]').forEach(b => {
    const id = b.dataset.pick, on = !!placed[id];
    b.classList.toggle('on', on); b.classList.toggle('try', stkSel === id);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    const sp = b.querySelector('span'), it = A.SHOP.find(x => x.id === id);
    if (sp && it) sp.textContent = it.name + (on ? ' ✓' : '');
  });
  const cnt = document.getElementById('stkCount'); if (cnt) cnt.textContent = stkCountText();
  const box = document.getElementById('stkSelBox'); if (!box) return;
  const want = stkSelNow(), bar = box.querySelector('.stksel');
  if (want && bar) bar.innerHTML = stkSelBarInner();
  else box.innerHTML = stkSelHTML();
  stkBindSelBar();
}
function stkPanelInner() {
  return '<div id="yardBarBox">' + yardBarHTML() + '</div><div id="stkSelBox">' + stkSelHTML() + '</div>' +
    '<div class="row" style="justify-content:space-between;padding:0 2px"><b class="jua" style="font-size:18px">내 스티커함</b><span class="muted" id="stkCount">' + stkCountText() + '</span></div>' +
    (S.items.owned.length
      ? '<div class="stklist" id="stkList" role="list" aria-label="내 스티커함 (옆으로 밀어서 더 보기)">' + S.items.owned.map(id => {
          const it = A.SHOP.find(x => x.id === id); if (!it) return '';
          const pic = A.item(id); if (!pic) return '';
          const on = !!stkPlacedHere()[id];
          return '<button class="stkcell' + (on ? ' on' : '') + (stkSel === id ? ' try' : '') + '" data-pick="' + esc(id) + '" aria-pressed="' + on + '">' + pic +
            '<span>' + esc(it.name) + (on ? ' ✓' : '') + '</span></button>';
        }).join('') + '</div>'
      : '<p class="muted" style="margin:0">아직 모은 스티커가 없어요. 꾸미기 가게에서 하나 사 볼까요?</p>');
}
function stkPanelHTML() { return '<div class="stkpanel" id="stkpanel">' + stkPanelInner() + '</div>'; }
function stkPanelSync() { const p = document.getElementById('stkpanel'); if (!p) return; p.innerHTML = stkPanelInner(); stkBindPanel(); }
function stkBindPanel() {
  const p = document.getElementById('stkpanel'); if (!p) return;
  p.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => {
    const id = b.dataset.pick; sTap();
    if (stkOnTab(stkOf(id))) stkSel = id;
    else { stkPlace(id); stkAddNode(id); }
    stkMarkSel(); stkSelSync();
  });
  stkBindSelBar();
  stkBindYardBar();
}
// 캐릭터·앞/뒤 전환: 화면 전체를 다시 그리지 않고 막대·안내·캐릭터 배치만 바꾼다 (깜빡임 없음)
function stkBindYardBar() {
  const box = document.getElementById('yardBarBox'); if (!box) return;
  box.querySelectorAll('[data-ychar]').forEach(b => b.onclick = () => {
    const v = b.dataset.ychar; if (v === yardEditChar) return;
    yardEditChar = v; stkSel = null; sTap(); stkEditSwitch();
  });
  box.querySelectorAll('[data-yside]').forEach(b => b.onclick = () => {
    const v = b.dataset.yside; if (v === yardEditSide) return;
    yardEditSide = v; stkSel = null; sTap(); stkEditSwitch();
  });
}
function stkEditSwitch() {
  const box = document.getElementById('yardBarBox'); if (box) box.innerHTML = yardBarHTML();
  stkBindYardBar(); stkMarkSel(); stkSelSync();
  stkFit();            // 모드(캐릭터/배경)에 맞춰 무대 크기·확대 배율·스티커 자리를 다시 잡는다
  yardEditApply();
}

// ---------- 꾸미기 마당 산책 (캐릭터가 마당을 아장아장 걷는다) ----------
// 편집 모드에서는 꾸밀 캐릭터 한 명만 골라 크게 보고, 앞모습/뒷모습을 따로 꾸민다
const YARD_CHARS = [['main', '콩이'], ['sub', '깡총이']];
let yardEditChar = 'main', yardEditSide = 'front';
function yardBarHTML() {
  const c = yardEditChar, sd = yardEditSide;
  const bt = (key, on, label, attr) => '<button type="button" ' + attr + '="' + key + '" class="' + (on ? 'on' : '') + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + label + '</button>';
  let h = YARD_CHARS.map(x => bt(x[0], c === x[0], x[1], 'data-ychar')).join('') + bt('bg', c === 'bg', '배경', 'data-ychar');
  if (c !== 'bg') h += '<span class="ysep"></span>' + bt('front', sd === 'front', '앞모습', 'data-yside') + bt('back', sd === 'back', '뒷모습', 'data-yside');
  return '<div class="ychar" role="group" aria-label="꾸밀 캐릭터와 면">' + h + '</div>';
}
// 보리·콩이는 .capy, 몽글이·깡총이는 .axo. 화면 안쪽(위, dy < 0)으로 걸으면 뒷모습(*-back.png)으로 바뀐다.
// 꾸미기(편집) 모드에서는 캐릭터가 큼직해져 스티커를 붙이기 쉽고, 끄면 원래 크기로 돌아와 함께 걷는다.
const YARD_TOP = 83, YARD_BOT = 96;                        // 발끝이 오갈 수 있는 위·아래(%) — 풍경 배경의 땅(당근밭·딸기 잔디·구름 바닥) 위만
const YARD_EDIT = { main: { x: 33, y: 96, z: 2.5 }, sub: { x: 80, y: 96, z: 1.85 } };  // 편집 모드 자리·확대 배율
const YARD_K = .55;                                        // 예전 큰 캐릭터 자리에 붙여 둔 스티커를 한 번 옮길 때 쓰는 비율
const AVOID_RX = 20, AVOID_RY = 6.4, AVOID_LOOK = 1.28;     // 산책할 때 두 캐릭터가 서로 비켜 가는 안전 타원 반경·미리 살피는 배율(마당 가로·세로 %)
const STK_DEF_FR = { head: .06, face: .34, neck: .52, back: .44, hand: .6, axo: .32 };  // 새 스티커를 처음 붙일 자리(캐릭터 상자 기준 높이 비율)
const YARD_POKE_LINES = ['반가워요! ✨', '헤헤 좋아요!', '기분 최고예요~', '톡톡 고마워요!'];
const YARD_GRAB_LINES = ['간지러워요!', '어어 어디 가요!', '놓아줘요~', '히히 간질간질!'];
let yardPokeIdx = 0, yardGrabIdx = 0;
const yardQuiet = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const yard = { on: false, raf: 0, last: 0, ready: false, edit: false, actors: [], sk: {}, scene: null, field: null, geo: null };
let yardCelebrate = 0;   // 오늘의 연산을 마치고 홈으로 돌아오면 두 친구가 한 번 기쁨 댄스를 춘다
let yardRef = null;   // 홈 장면 기준 좌표(크기·발끝 자리). 편집 확대 배율과 무관하게 저장 좌표를 변환하는 기준
function yardDepth(y) { return .9 + (clampN(y, YARD_TOP, YARD_BOT) - YARD_TOP) / (YARD_BOT - YARD_TOP) * .13; }
function yardNow() { return (window.performance && performance.now) ? performance.now() : Date.now(); }
function yardStop() {
  yard.on = false; yard.ready = false; yard.last = 0;
  if (yard.raf) cancelAnimationFrame(yard.raf);
  yard.raf = 0;
  yard.actors.forEach(a => {
    if (a.happyTm) { clearTimeout(a.happyTm); a.happyTm = 0; }
    if (a.grabFxTm) { clearInterval(a.grabFxTm); a.grabFxTm = 0; }
    if (a.grabLineTm) { clearInterval(a.grabLineTm); a.grabLineTm = 0; }
    if (a.sayTm) { clearTimeout(a.sayTm); a.sayTm = 0; }
  });
  yard.actors = [];
}
function yardStart() {
  yardStop();
  const field = document.querySelector('.chars.yard'), sc = field && field.closest('.scene');
  if (!sc || !field) return;
  yard.scene = sc; yard.field = field;
  yard.edit = !!sc.classList.contains('editing');
  const make = (key, cls, sel, hx, hy, sp) => {
    const el = field.querySelector('.actor.' + cls); if (!el) return null;
    const svg = el.querySelector(sel), body = el.querySelector('.abody');
    if (!svg || !body) return null;
    const ed = YARD_EDIT[key] || { x: hx, y: hy, z: 1 };
    const bgOnly = yard.edit && yardEditChar === 'bg';      // 배경만 꾸미는 중 — 두 캐릭터는 숨긴다
    const solo = yard.edit && yardEditChar !== 'bg';        // 한 명만 골라 꾸미는 중
    const pick = !solo || yardEditChar === key;             // 지금 꾸미는 캐릭터인가
    const lw = el.offsetWidth || 0, lh = el.offsetHeight || 0;   // 레이아웃 크기(확대 전) — 숨겨져도 잴 수 있게 미리 기억
    const a = { key: key, el: el, svg: svg, body: body, bubble: el.querySelector('.say-bubble'), fx: hx, fy: hy, lw: lw, lh: lh, hidden: bgOnly || (solo && !pick),
      zoom: 1,
      homeX: yard.edit && pick && !bgOnly ? 50 : hx, homeY: yard.edit && pick && !bgOnly ? ed.y : hy,
      x: 0, y: 0, tx: 0, ty: 0, dir: key === 'main' ? 1 : -1, speed: sp,
      rest: 0, dance: 0, mode: '', back: false, shown: '', happy: false, happyOn: false, happyTm: 0, s0: 1,
      grabbed: false, grabbedOn: false, sayTm: 0, grabFxTm: 0, grabLineTm: 0, vx: 0, vy: 0, avoidSide: 0, avoidSideUntil: 0 };
    a.x = a.tx = a.homeX; a.y = a.ty = a.homeY;
    a.s0 = yardDepth(a.fy);
    if (yard.edit && pick && !bgOnly) a.zoom = yardEditZoomFor(a);
    if (a.hidden) el.style.display = 'none';
    el.classList.remove('walk', 'rest', 'dance', 'grabbed');
    // 짧게 톡 = 인사(웃으며 통통), 0.25초 이상 꾹 누르거나 끌기 = 간지럽혀 들고 마당 안에서 옮기기
    yardBind(a);
    return a;
  };
  yard.actors = [
    make('main', 'main', '.capy', 41, 89, 13),
    make('sub', 'sub', '.axo', 67, 93, 10.5)
  ].filter(Boolean);
  if (!yard.actors.length) return;
  yard.ready = true;
  yardMigrate();
  yardGroundMigrate();
  yardCalib();
  yard.actors.forEach(a => yardPose(a, 'rest', yard.edit && yardEditChar === a.key && yardEditSide === 'back'));
  yardFollow(); yardBgVis();
  if (yardQuiet) return;      // 움직임 줄이기 설정이면 제자리에 정면으로 세워 둔다
  yard.on = true;
  yard.raf = requestAnimationFrame(yardTick);
}
// 편집 모드에서 꾸밀 캐릭터·면이 바뀌면, 무대를 다시 그리지 않고 캐릭터 배치·크기·앞뒤만 바꾼다
function yardEditApply() {
  if (!yard.ready || !yard.edit) return;
  const bgOnly = yardEditChar === 'bg';
  yard.actors.forEach(a => {
    const ed = YARD_EDIT[a.key] || { x: a.fx, y: a.fy, z: 1 };
    const pick = !bgOnly && yardEditChar === a.key;
    a.hidden = bgOnly || !pick;
    a.el.style.display = a.hidden ? 'none' : '';
    a.homeX = pick ? 50 : a.fx; a.homeY = pick ? ed.y : a.fy;
    a.x = a.tx = a.homeX; a.y = a.ty = a.homeY; a.dir = 1; a.vx = a.vy = 0; a.avoidSide = 0; a.avoidSideUntil = 0;
    a.zoom = pick ? yardEditZoomFor(a) : 1;   // v2.17.1: 무대 높이와 가로 폭(70%)에 맞춰 캐릭터 크기를 정한다
    yardPose(a, 'rest', pick && yardEditSide === 'back');
  });
  yardFollow(); yardBgVis();
}
// v2.17.1: 편집 무대의 남는 높이와 가로 폭에 맞춰 캐릭터를 확대하는 배율(스튜디오 가운데)
// 메인 캐릭터(콩이·보리)는 v2.17 크기 그대로 두고, 가로가 넓은 서브 캐릭터(깡총이·몽글이)만 가로 폭을 무대의 70%로 제한해
// 무대에 꽉 차지 않고 좌우에 여유 여백이 생기게 한다
function yardEditZoomFor(a) {
  const fh = (yard.field && yard.field.clientHeight) || 0;
  const sw = (yard.scene && yard.scene.clientWidth) || 0;
  if (!fh || !sw || !a) return 1;
  const ey = (YARD_EDIT[a.key] && YARD_EDIT[a.key].y) || a.fy;
  const dep = yardDepth(ey);
  const lw = a.lw || (a.el && a.el.offsetWidth) || 1, lh = a.lh || (a.el && a.el.offsetHeight) || 1;
  const sc = yard.scene;
  const padT = (sc && parseFloat(getComputedStyle(sc).paddingTop)) || 12;
  const maxH = Math.max(60, fh * .92 + padT);   // 발끝(96%) 아래 여백과 위 여백이 같아지게(무대 가운데)
  // v2.17.1: 서브(깡총이·몽글이)는 가로 폭 상한을 무대 폭의 70%(390px 무대에서 273px)로 둔다
  const maxW = Math.max(120, (yardRef ? yardRef.sw : sw) * (a.key === 'sub' ? .70 : .94));
  return Math.max(1.2, Math.min(maxH / (lh * dep), maxW / (lw * dep)));
}
// 캐릭터 발끝의 화면 위치 (마당 칸 기준, px)
function yardFeet(a) {
  const f = yard.field;
  return { x: f.offsetLeft + a.x / 100 * f.offsetWidth, y: f.offsetTop + a.y / 100 * f.offsetHeight };
}
function yardHomeFeet(a) {
  const f = yard.field;
  return { x: f.offsetLeft + a.fx / 100 * f.offsetWidth, y: f.offsetTop + a.fy / 100 * f.offsetHeight };
}
// 캐릭터를 그 자리에 그린다 (모드가 바뀔 때만 클래스도 바꾼다)
function yardPose(a, mode, back) {
  a.mode = mode;
  a.el.style.left = a.x.toFixed(2) + '%';
  a.el.style.top = a.y.toFixed(2) + '%';
  a.el.style.zIndex = a.grabbed ? '999' : String(100 + Math.round(a.y * 2));
  a.el.style.transform = 'translate(-50%,-100%) scale(' + (yardDepth(a.y) * a.zoom).toFixed(3) + ')';
  a.body.style.transform = a.dir < 0 ? 'scaleX(-1)' : 'none';
  if (a.back !== !!back) { a.back = !!back; a.svg.classList.toggle('showback', a.back); }
  yardBodyFace(a);
  if (a.happyOn !== a.happy) { a.happyOn = a.happy; a.svg.classList.toggle('happy', a.happy); }
  if (a.grabbedOn !== !!a.grabbed) { a.grabbedOn = !!a.grabbed; a.el.classList.toggle('grabbed', a.grabbedOn); }
  if (a.shown !== mode) {
    a.shown = mode;
    a.el.classList.toggle('walk', mode === 'walk');
    a.el.classList.toggle('rest', mode === 'rest');
    a.el.classList.toggle('dance', mode === 'dance');
    yardSkMode(a, mode);
  }
}
function yardStep(a, now, dt) {
  if (a.hidden || a.grabbed) return;
  if (yard.edit) {
    // 스티커 붙이기 편하게 제자리로 돌아와 정면으로 선다
    a.dir = 1;
    const dx = a.homeX - a.x, dy = a.homeY - a.y;
    if (Math.abs(dx) + Math.abs(dy) > .3) { a.x += dx * Math.min(1, dt * 6); a.y += dy * Math.min(1, dt * 6); }
    else { a.x = a.homeX; a.y = a.homeY; }
    a.vx = a.vy = 0; a.avoidSide = 0; a.avoidSideUntil = 0;
    yardPose(a, 'rest', yardEditChar === a.key && yardEditSide === 'back');
    return;
  }
  if (now < a.dance) { a.vx *= .5; a.vy *= .5; yardPose(a, 'dance', false); return; }
  if (now < a.rest) { a.vx *= .5; a.vy *= .5; yardPose(a, 'rest', false); return; }
  const other = yardOther(a), minY = YARD_TOP + 2, maxY = YARD_BOT - 1;
  let dx = a.tx - a.x, rawDy = a.ty - a.y, dist = Math.hypot(dx, rawDy * 1.5);
  if (dist < 1.2) {
    // 잠깐 쉬었다가 다음 자리로
    a.rest = now + 900 + Math.random() * 1600;
    if (Math.random() < .45) a.dir = -a.dir;
    a.vx = 0; a.vy = 0; a.avoidSide = 0; a.avoidSideUntil = 0;
    yardPickTarget(a, other, now);
    yardPose(a, 'rest', false);
    return;
  }
  let gx = dx / dist, gy = rawDy / dist, sx = gx, sy = gy;
  if (other && !other.hidden && !other.grabbed) {
    // v2.21.1: 부딪히기 전에 미리(AVOID_LOOK) 살펴 접근 각도·벽 여유를 따져 부드럽게 휘어 돈다
    const nx = (other.x - a.x) / AVOID_RX, ny = (other.y - a.y) / AVOID_RY, d = Math.hypot(nx, ny);
    const otherStill = yardStill(other, now);
    if (d < AVOID_LOOK && d > 1e-4) {
      const ux = nx / d, uy = ny / d;
      const gex = gx / AVOID_RX, gey = gy / AVOID_RY, geLen = Math.hypot(gex, gey) || 1;
      const closing = (gex * ux + gey * uy) / geLen;
      if (closing > .06 || d < 1.12) {
        if (yardEllDist(a.tx, a.ty, other.x, other.y) < .92) {
          yardPickTarget(a, other, now);
          dx = a.tx - a.x; rawDy = a.ty - a.y; dist = Math.hypot(dx, rawDy * 1.5) || 1;
          gx = dx / dist; gy = rawDy / dist;
        }
        let side = a.avoidSide;
        if (!side || now > a.avoidSideUntil) {
          const score = s => {
            const tx = -uy * s, ty = ux * s;
            const px = a.x + tx * AVOID_RX * .55, py = a.y + ty * AVOID_RY * .55;
            const wallPad = Math.min(px - 16, 84 - px, (py - minY) * 3.5, (maxY - py) * 3.5);
            const align = (tx * AVOID_RX * gx + ty * AVOID_RY * gy) / (Math.hypot(tx * AVOID_RX, ty * AVOID_RY) || 1);
            return wallPad * .6 + align * 8;
          };
          side = score(1) >= score(-1) ? 1 : -1;
          a.avoidSide = side; a.avoidSideUntil = now + 750;
        }
        const tx = -uy * side * AVOID_RX, ty = ux * side * AVOID_RY, tLen = Math.hypot(tx, ty) || 1;
        const tanX = tx / tLen, tanY = ty / tLen;
        const prox = clampN((AVOID_LOOK - d) / (AVOID_LOOK - 1.0), 0, 1);
        const w = clampN(prox * (otherStill ? 1.05 : .88), 0, 1);
        const radW = d < 1.08 ? clampN((1.08 - d) / .18, 0, 1) * .65 : 0;
        const outX = -ux * AVOID_RX, outY = -uy * AVOID_RY, outLen = Math.hypot(outX, outY) || 1;
        sx = gx * (1 - w * .85) + tanX * (w * .85) + (outX / outLen) * radW;
        sy = gy * (1 - w * .85) + tanY * (w * .85) + (outY / outLen) * radW;
        const sLen = Math.hypot(sx, sy) || 1; sx /= sLen; sy /= sLen;
      }
    } else if (now > a.avoidSideUntil) a.avoidSide = 0;
  }
  const blend = Math.min(1, dt * 8.5);
  const dvx = sx * a.speed, dvy = sy * a.speed;
  a.vx = a.vx ? a.vx + (dvx - a.vx) * blend : dvx;
  a.vy = a.vy ? a.vy + (dvy - a.vy) * blend : dvy;
  let nxP = a.x + a.vx * dt, nyP = a.y + a.vy * dt;
  if (nxP < 16 || nxP > 84) { a.vx = -a.vx * .35; nxP = clampN(nxP, 16, 84); }
  if (nyP < minY || nyP > maxY) { a.vy = -a.vy * .35; nyP = clampN(nyP, minY, maxY); }
  a.x = nxP; a.y = nyP; yardClampPos(a);
  if (Math.abs(a.vx) > .45) a.dir = a.vx >= 0 ? 1 : -1;
  yardPose(a, 'walk', a.vy < -.18);
}
function yardTick(now) {
  if (!yard.on) { yard.raf = 0; return; }
  if (!yard.scene || !yard.scene.isConnected) { yardStop(); return; }
  const dt = yard.last ? Math.min(.06, (now - yard.last) / 1000) : .016;
  yard.last = now;
  try {
    for (let i = 0; i < yard.actors.length; i++) yardStep(yard.actors[i], now, dt);
    // 산책하는 두 캐릭터가 서로 겹치지 않게 부드럽게 비켜 가게 한다
    if (!yard.edit && yard.actors.length > 1) {
      const m = yard.actors[0], s = yard.actors[1];
      yardAvoidPair(m, s, now, dt);
    }
    yardFollow();
  } catch (e) { yard.on = false; yard.raf = 0; return; }   // 문제가 생기면 걷지 않고 제자리에 둔다
  yard.raf = requestAnimationFrame(yardTick);
}
// ---------- 캐릭터끼리 부드럽게 비켜 가기 (v2.21.1 사전 회피 스티어링 + 타원 분리) ----------
function yardClampPos(a) { a.x = clampN(a.x, 16, 84); a.y = clampN(a.y, YARD_TOP + 2, YARD_BOT - 1); }
function yardOther(a) { const L = yard.actors; if (L.length < 2) return null; return L[0] === a ? L[1] : L[0]; }
function yardStill(a, now) { return !!a && (now < a.dance || now < a.rest || a.mode === 'rest' || a.mode === 'dance' || !!a.grabbed); }
function yardEllDist(ax, ay, bx, by) { return Math.hypot((ax - bx) / AVOID_RX, (ay - by) / AVOID_RY); }
function yardSegEllDist(x1, y1, x2, y2, px, py) {
  const sx1 = x1 / AVOID_RX, sy1 = y1 / AVOID_RY, sx2 = x2 / AVOID_RX, sy2 = y2 / AVOID_RY;
  const spx = px / AVOID_RX, spy = py / AVOID_RY;
  const dx = sx2 - sx1, dy = sy2 - sy1, len2 = dx * dx + dy * dy;
  const t = len2 > 1e-6 ? clampN(((spx - sx1) * dx + (spy - sy1) * dy) / len2, 0, 1) : 0;
  return Math.hypot(spx - (sx1 + dx * t), spy - (sy1 + dy * t));
}
// 다음 목적지를 24곳 후보 중에서 고른다 — 지금 친구와의 거리, 가는 길이 친구를 스칠 거리, 친구의 목적지와의 거리,
// 그리고 너무 짧지 않은 이동 거리를 함께 점수 매겨 겹치거나 정면으로 부딪힐 자리는 피한다
function yardPickTarget(a, other, now) {
  const minY = YARD_TOP + 2, maxY = YARD_BOT - 1, spanY = Math.max(1, maxY - minY);
  const o = (other && !other.hidden && !other.grabbed) ? other : null;
  if (!o) {
    for (let i = 0; i < 24; i++) {
      const cx = 16 + Math.random() * 68, cy = minY + Math.random() * spanY;
      a.tx = cx; a.ty = cy;
      if (Math.hypot(cx - a.x, cy - a.y) >= 14) return;
    }
    return;
  }
  const otherStill = yardStill(o, now);
  const minOtherD = otherStill ? 1.12 : 1.02, minSegD = otherStill ? .85 : .45;
  let bx = a.x, by = a.y, bs = -1e9;
  for (let i = 0; i < 24; i++) {
    const cx = 16 + Math.random() * 68, cy = minY + Math.random() * spanY;
    const moveD = Math.hypot(cx - a.x, cy - a.y);
    if (moveD < 14) continue;
    const dCur = yardEllDist(cx, cy, o.x, o.y);
    const dTgt = yardEllDist(cx, cy, o.tx, o.ty);
    const dSeg = yardSegEllDist(a.x, a.y, cx, cy, o.x, o.y);
    const score = Math.min(dCur, 1.8) * 8 + Math.min(dSeg, 1.2) * 2.5 + Math.min(dTgt, 1.5) * 2 + Math.min(moveD, 36) * .04;
    if (score > bs) { bs = score; bx = cx; by = cy; }
    if (dCur >= minOtherD && dTgt >= .88 && dSeg >= minSegD) { a.tx = cx; a.ty = cy; return; }
  }
  if (bs === -1e9) { bx = clampN(a.x + (Math.random() < .5 ? -20 : 20), 16, 84); by = minY + Math.random() * spanY; }
  a.tx = bx; a.ty = by;
}
function yardAvoidPair(m, s, now, dt) {
  if (!m || !s || m.hidden || s.hidden || m.grabbed || s.grabbed) return false;
  let dx = s.x - m.x, dy = s.y - m.y;
  if (dx === 0 && dy === 0) { dx = 1; dy = .25; }
  const d = yardEllDist(m.x, m.y, s.x, s.y);
  if (d >= 1) return false;
  // 안전 타원(d=1) 안으로 들어오면 둘을 서로 밀어내되, 멈춰 선 쪽은 덜 밀고 걷는 쪽이 더 비켜 선다
  const ux = (dx / AVOID_RX) / d, uy = (dy / AVOID_RY) / d;
  const mStill = yardStill(m, now), sStill = yardStill(s, now);
  const wM = (mStill && !sStill) ? .08 : (!mStill && sStill) ? .92 : .28, wS = 1 - wM;
  const push = (1 - d) * 1.02;
  m.x -= ux * AVOID_RX * push * wM; m.y -= uy * AVOID_RY * push * wM;
  s.x += ux * AVOID_RX * push * wS; s.y += uy * AVOID_RY * push * wS;
  yardClampPos(m); yardClampPos(s);
  let d2 = yardEllDist(m.x, m.y, s.x, s.y);
  if (d2 < 1) {
    const rem = 1.02 - d2, ex = (s.x - m.x) / AVOID_RX, ey = (s.y - m.y) / AVOID_RY, l = Math.hypot(ex, ey) || 1;
    const rx = (ex / l) * AVOID_RX * rem, ry = (ey / l) * AVOID_RY * rem;
    s.x += rx; s.y += ry; yardClampPos(s);
    if (yardEllDist(m.x, m.y, s.x, s.y) < 1) { m.x -= rx; m.y -= ry; yardClampPos(m); }
  }
  yardPose(m, m.mode || 'rest', m.back); yardPose(s, s.mode || 'rest', s.back);
  return true;
}
// ---------- 말풍선·간지럼 반응·롱프레스 들기 ----------
function yardSay(a, text, ms) {
  const b = a && a.bubble; if (!b) return;
  b.textContent = text; b.classList.add('show');
  if (a.sayTm) clearTimeout(a.sayTm);
  if (ms) a.sayTm = setTimeout(() => { b.classList.remove('show'); a.sayTm = 0; }, ms);
}
function yardHideSay(a) {
  if (a.sayTm) { clearTimeout(a.sayTm); a.sayTm = 0; }
  if (a.bubble) a.bubble.classList.remove('show');
}
function yardTickleFx(a) {
  if (!a || !a.el || yardQuiet) return;
  let layer = a.el.querySelector('.tk-layer');
  if (!layer) { layer = document.createElement('div'); layer.className = 'tk-layer'; a.el.appendChild(layer); }
  const pool = a.key === 'main' ? ['✨', '~', '😆', '💛'] : ['~', '✨', '😆', '💖'];
  for (let i = 0; i < 2; i++) {
    const sp = document.createElement('span'); sp.className = 'tk-pop';
    sp.textContent = pool[Math.floor(Math.random() * pool.length)];
    sp.style.left = (20 + Math.random() * 60) + '%';
    sp.style.top = (14 + Math.random() * 34) + '%';
    sp.style.setProperty('--dx', (Math.random() * 44 - 22).toFixed(0) + 'px');
    layer.appendChild(sp);
    setTimeout(() => { if (sp.parentNode) sp.remove(); }, 760);
  }
}
function yardBind(a) {
  const el = a.el;
  let pid = null, startX = 0, startY = 0, downAt = 0, holdTm = 0, offX = 0, offY = 0;
  const fieldPct = e => {
    const r = yard.field.getBoundingClientRect();
    return { x: (e.clientX - r.left) / (r.width || 1) * 100, y: (e.clientY - r.top) / (r.height || 1) * 100 };
  };
  function enterGrab() {
    if (a.grabbed || yard.edit || !a.el) return;
    a.grabbed = true;
    a.rest = 0; a.dance = 0; a.back = false; a.vx = 0; a.vy = 0; a.avoidSide = 0; a.avoidSideUntil = 0;
    if (a.happyTm) { clearTimeout(a.happyTm); a.happyTm = 0; }
    if (a.svg.querySelector('.hp')) { a.happy = true; a.happyOn = true; a.svg.classList.add('happy'); }  // 보리·콩이는 웃는 얼굴로
    yardPose(a, 'rest', false);
    const gi = yardGrabIdx++;
    yardSay(a, YARD_GRAB_LINES[gi % YARD_GRAB_LINES.length], 0);
    yardTickleFx(a);
    if (a.grabFxTm) clearInterval(a.grabFxTm);
    if (a.grabLineTm) clearInterval(a.grabLineTm);
    a.grabFxTm = setInterval(() => yardTickleFx(a), 380);
    a.grabLineTm = setInterval(() => { yardSay(a, YARD_GRAB_LINES[yardGrabIdx++ % YARD_GRAB_LINES.length], 0); }, 850);
  }
  el.addEventListener('pointerdown', e => {
    if (yard.edit || (e.button && e.button > 0)) return;
    e.stopPropagation();
    pid = e.pointerId; startX = e.clientX; startY = e.clientY; downAt = yardNow();
    const p = fieldPct(e); offX = p.x - a.x; offY = p.y - a.y;   // 잡은 지점을 그대로 유지해 캐릭터가 튀지 않는다
    try { el.setPointerCapture(pid); } catch (_) {}
    holdTm = setTimeout(() => { holdTm = 0; enterGrab(); }, 250);
  });
  el.addEventListener('pointermove', e => {
    if (pid === null || e.pointerId !== pid || yard.edit) return;
    if (!a.grabbed) {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) < 8) return;
      if (holdTm) { clearTimeout(holdTm); holdTm = 0; }
      enterGrab();
    }
    if (!a.grabbed) return;
    e.preventDefault();
    const p = fieldPct(e);
    a.x = clampN(p.x - offX, 16, 84);
    a.y = clampN(p.y - offY, YARD_TOP + 2, YARD_BOT - 1);
    a.vx = 0; a.vy = 0;
    yardPose(a, 'rest', false);
  });
  const finish = e => {
    if (pid === null || (e && e.pointerId !== undefined && e.pointerId !== pid)) return;
    if (holdTm) { clearTimeout(holdTm); holdTm = 0; }
    try { el.releasePointerCapture(pid); } catch (_) {}
    const elapsed = yardNow() - downAt;
    pid = null;
    if (a.grabbed) {
      a.grabbed = false;
      if (a.grabLineTm) { clearInterval(a.grabLineTm); a.grabLineTm = 0; }
      if (a.grabFxTm) { clearInterval(a.grabFxTm); a.grabFxTm = 0; }
      yardHideSay(a);
      const tk = el.querySelector('.tk-layer'); if (tk) tk.remove();
      // 놓은 뒤에도 잠깐 웃는 얼굴을 유지하고, 쉬었다가 다시 산책한다
      if (a.svg.querySelector('.hp')) {
        a.happy = true; a.happyOn = true; a.svg.classList.add('happy');
        if (a.happyTm) clearTimeout(a.happyTm);
        a.happyTm = setTimeout(() => { a.happy = false; a.happyOn = true; a.svg.classList.remove('happy'); a.happyTm = 0; yardPose(a, a.mode, a.back); }, 450);
      }
      a.rest = yardNow() + 1100;
      a.tx = a.x; a.ty = a.y; a.vx = 0; a.vy = 0; a.avoidSide = 0; a.avoidSideUntil = 0;
      yardPose(a, 'rest', false);
    } else if (elapsed < 250 && !yard.edit) {
      yardPoke(a);
    }
  };
  el.addEventListener('pointerup', finish);
  el.addEventListener('pointercancel', finish);
}
// v2.21: 캐릭터가 반짝이며 기쁨 댄스를 춘다 — yardDance(ms)는 마당의 두 친구가 함께, yardDance(ms, a)는 그 친구만
function yardDance(ms, a) {
  if (yard.edit || !yard.ready) return;
  if (typeof ms !== 'number') { a = ms; ms = 1250; }
  ms = ms || 1250;
  const list = a ? [a] : yard.actors;
  for (let i = 0; i < list.length; i++) {
    const x = list[i]; if (!x || !x.el || x.hidden || x.grabbed) continue;
    x.dance = yardNow() + ms;
    x.rest = 0; x.dir = 1; x.back = false; x.vx = 0; x.vy = 0; x.avoidSide = 0; x.avoidSideUntil = 0;
    x.svg.classList.remove('showback');
    if (x.svg.querySelector('.hp')) {
      x.happy = true; x.happyOn = true; x.svg.classList.add('happy');
      if (x.happyTm) clearTimeout(x.happyTm);
      x.happyTm = setTimeout(() => { x.happy = false; x.happyOn = true; x.svg.classList.remove('happy'); x.happyTm = 0; }, ms);
    }
    x.el.classList.remove('dance'); void x.el.offsetWidth; x.el.classList.add('dance');
    x.shown = 'dance';
    x.el.classList.remove('walk'); x.el.classList.add('rest');
    yardSparks(x);
  }
}
// 캐릭터를 톡 누르면 정면으로 돌아 웃으며 반짝·하트와 함께 기쁨 댄스를 춘다
function yardPoke(a) {
  if (yard.edit || !yard.ready || !a || !a.el) return;
  yardDance(1250, a);
  yardSay(a, YARD_POKE_LINES[yardPokeIdx++ % YARD_POKE_LINES.length], 1050);
  if (typeof sYay === 'function') sYay(); else if (typeof sTap === 'function') sTap();
}
function yardSparks(a) {
  const old = a.el.querySelectorAll('.yspark'); for (let i = 0; i < old.length; i++) old[i].remove();
  const syms = ['✨', '💛', '⭐'];
  for (let i = 0; i < syms.length; i++) {
    const sp = document.createElement('span'); sp.className = 'yspark'; sp.textContent = syms[i];
    sp.style.left = (32 + i * 18) + '%'; sp.style.top = (18 + (i % 2) * 10) + '%';
    a.el.appendChild(sp);
    setTimeout(() => { if (sp.parentNode) sp.remove(); }, 750);
  }
}
// ---------- 스티커가 캐릭터와 한 몸처럼 따라 움직이기 ----------
// 스티커 자리(k.x·k.y, 화면 %)는 캐릭터가 마당 제자리에 있을 때를 기준으로 잡아 두고,
// 캐릭터가 움직이면 그만큼 같이 옮긴다. 방향을 바꾸면 좌우도 같이 뒤집히고,
// 편집 모드에서 캐릭터가 커지면 스티커도 같은 배율로 커져 붙인 자리가 그대로 유지된다.
function yardEnsureRef() {
  // 홈(축소된 마당) 기준 무대 크기·캐릭터 발끝 자리를 잰다. 편집 중에는 클래스를 잠깐 빼고 홈 배치를 재서
  // 확대 배율이 바뀌어도 저장 좌표(k.x·k.y = 홈 장면 %)의 역변환(yardAdopt·stkNormOf)이 정확히 맞게 한다.
  const sc = yard.scene, field = yard.field;
  if (!sc || !field) return;
  const editing = sc.classList.contains('editing');
  const prevCls = sc.className, prevTf = sc.style.transform;
  if (editing) { sc.classList.remove('editing', 'edit-char', 'edit-bg'); sc.style.transform = 'none'; }
  const disp = yard.actors.map(a => a.el.style.display);
  yard.actors.forEach(a => { a.el.style.display = ''; });   // 숨긴 캐릭터도 레이아웃 크기는 재 둔다
  const sw = sc.clientWidth || 1, sh = sc.clientHeight || 1;
  const hf = {};
  yard.actors.forEach(a => {
    const p = yardHomeFeet(a);
    hf[a.key] = { x: p.x, y: p.y };
    if (a.el.offsetWidth) a.lw = a.el.offsetWidth;
    if (a.el.offsetHeight) a.lh = a.el.offsetHeight;
  });
  yard.actors.forEach((a, i) => { a.el.style.display = disp[i]; });
  if (editing) { sc.className = prevCls; sc.style.transform = prevTf; }
  yardRef = { sw: sw, sh: sh, hf: hf };
}
function yardCalib() {
  const sc = yard.scene, field = yard.field;
  if (!yard.ready || !sc || !field) return;
  yardEnsureRef();
  const R = yardRef || { sw: sc.clientWidth || 1, sh: sc.clientHeight || 1, hf: {} };
  const sw = R.sw, sh = R.sh;   // 홈 장면 기준(저장 좌표 k.x·k.y의 좌표계)
  yard.sk = { main: [], sub: [] };
  const list = stkPageList();
  yard.skBg = list.filter(k => (k.anchor || stkAnchorBySlot(k.id)) === 'bg').map(k => stkEl(k.id)).filter(Boolean);
  // 가게 미리보기(.scene.mini)가 홈과 같은 비율로 스티커를 그릴 수 있게, 캐릭터 홈 자리의 화면 크기·위치를 기억해 둔다
  yard.geo = { sw: sw, sh: sh, actors: {} };
  yard.actors.forEach(a => {
    const hf = R.hf[a.key] || yardHomeFeet(a);
    const vb = (a.svg.getAttribute('viewBox') || '').trim().split(/\s+/).map(Number);
    const ar = vb.length === 4 && vb[3] ? vb[2] / vb[3] : 1;
    const bh = a.lh || a.el.offsetHeight || 0, bw = a.lw || a.el.offsetWidth || bh * ar;
    const s0 = a.s0 || yardDepth(a.fy);
    yard.geo.actors[a.key] = { hf: hf, W: bw * s0, H: bh * s0 };
    yard.sk[a.key] = list.filter(k => (k.anchor || stkAnchorBySlot(k.id)) === a.key).map(k => {
      const el = stkEl(k.id);
      return el ? { el: el, k: k, dx: k.x / 100 * sw - hf.x, dy: k.y / 100 * sh - hf.y } : null;
    }).filter(Boolean);
    yardBodyBuild(a);
  });
}
// ---------- 홈 무대: 캐릭터 스티커를 캐릭터 몸(.abody) 안에 같이 그린다 ----------
// 걷기·숨쉬기·톡·들려 바둥거림(.arig 애니메이션)과 좌우 방향(.abody scaleX)을 몸과 똑같이 받아
// 1픽셀도 떨어지지 않는다. 편집 모드에서는 만들지 않고 기존 .stkboard 스티커를 그대로 쓴다.
// 자리는 캐릭터 상자 기준 비율(u·v·rw)이라 몸의 크기·기울기·흔들림이 그대로 적용된다.
function yardBodyBuild(a) {
  const body = a.body; if (!body) return;
  body.querySelectorAll('.bstk').forEach(n => n.remove());
  a.bsk = null; a.bskBack = null; a.bskDir = null;
  const L = yard.sk[a.key] || [];
  for (let i = 0; i < L.length; i++) L[i].el.classList.remove('inbody');
  if (yard.edit || !L.length) return;
  const zm = stkZMap();
  const fr = document.createElement('div'); fr.className = 'bstk bstk-f';   // 몸 앞 레이어
  const bk = document.createElement('div'); bk.className = 'bstk bstk-b';   // 몸 뒤 레이어
  a.bsk = L.map(it => {
    const k = it.k, n = stkNormOf(k); if (n.anchor !== a.key) return null;
    const pic = A.item(k.id); if (!pic) return null;
    const el = document.createElement('div');
    el.className = 'stk bstk-i'; el.dataset.stk = k.id; el.dataset.anchor = a.key;
    el.setAttribute('role', 'img'); el.setAttribute('aria-label', it.el.getAttribute('aria-label') || '');
    el.style.top = (n.v * 100).toFixed(2) + '%';
    el.style.width = (n.rw * 100).toFixed(2) + '%';
    el.style.zIndex = String(zm[k.id] || 150);
    el.innerHTML = '<div class="stkmv"><div class="stkrt" style="transform:rotate(' + (k.r || 0) + 'deg)">' + pic + '</div></div>';
    it.el.classList.add('inbody');   // 보드 쪽 원본은 숨긴다(편집 모드로 들어가면 다시 그려진다)
    return { el: el, u: n.u, side: k.side === 'back' ? 'back' : 'front' };
  }).filter(Boolean);
  if (!a.bsk.length) { a.bsk = null; return; }
  body.insertBefore(bk, body.firstChild); body.appendChild(fr);
  yardBodyFace(a, true);
}
// 앞/뒤 면에 맞춰 스티커 자리·층을 정한다. u는 '붙인 면'에서 본 좌우 비율(0~1).
//  붙인 면 = 지금 보이는 면 → 원래 자리(u), 몸 앞 레이어
//  붙인 면 ≠ 지금 보이는 면 → 몸이 180° 돈 것: 대칭 자리(1-u) + 그림도 좌우 반전, 몸 뒤 레이어
// 그래서 오른손에 붙인 아이템은 뒤돌아도, 걷는 방향이 바뀌어도 계속 오른손 쪽에 있다.
function yardBodyFace(a, force) {
  if (!a || !a.bsk) return;
  const fr = a.body.querySelector('.bstk-f'), bk = a.body.querySelector('.bstk-b');
  if (!fr || !bk) return;
  // 걷는 방향(dir)이 바뀌면 .abody가 통째로 좌우 반전된다. 캐릭터 그림은 앞/뒤 모습이라
  // 그대로 두면 스티커가 반대 손으로 넘어가므로, 스티커 층은 한 번 더 뒤집어 화면상 손 위치를 지킨다.
  const flip = a.dir < 0;
  if (force || a.bskDir !== flip) { a.bskDir = flip; fr.style.transform = bk.style.transform = flip ? 'scaleX(-1)' : ''; }
  if (!force && a.bskBack === a.back) return;
  a.bskBack = a.back;
  for (let i = 0; i < a.bsk.length; i++) {
    const s = a.bsk[i], mir = (s.side === 'back') !== !!a.back;
    s.el.style.left = ((mir ? 1 - s.u : s.u) * 100).toFixed(2) + '%';
    s.el.style.transform = 'translate(-50%,-50%)' + (mir ? ' scaleX(-1)' : '');
    s.el.dataset.mir = mir ? '1' : '0';
    const host = mir ? bk : fr;
    if (s.el.parentNode !== host) host.appendChild(s.el);
  }
}
function yardFollow() {
  const sc = yard.scene, field = yard.field;
  if (!yard.ready || !sc || !field || stkDrag) return;   // 스티커를 끌고 있는 동안은 손대지 않는다
  const sw = sc.clientWidth || 1, sh = sc.clientHeight || 1;
  const zm = yard.edit ? stkZMap() : null;   // 편집 모드: 층(뒤→앞) 순서까지 z에 반영
  yard.actors.forEach(a => {
    const L = yard.sk[a.key]; if (!L || !L.length) return;
    if (a.hidden) { for (let i = 0; i < L.length; i++) L[i].el.style.visibility = 'hidden'; return; }
    if (a.bsk) return;   // 홈 무대에서는 몸 안 레이어가 대신 그린다
    const ft = yardFeet(a), z = yardDepth(a.y) * a.zoom / (a.s0 || 1), zA = 100 + Math.round(a.y * 2);
    // 캐릭터와 똑같은 좌표계: 발끝 기준으로 같이 옮겨지고, 방향이 바뀌면 스티커 그림도 같이 뒤집힌다
    for (let i = 0; i < L.length; i++) {
      const it = L[i];
      // 지금 보이는 면과 같은 쪽 스티커는 캐릭터 앞, 반대쪽은 캐릭터 뒤 + 좌우 대칭(1-u)으로 그린다
      // (투명 PNG라 뒤돌았을 때 얼굴 스티커는 몸통에 가려지고, 모자 끝은 자연스럽게 보인다)
      // v2.18: 편집(꾸미기) 중에도 앞모습/뒷모습 탭을 바꾸면 같은 규칙으로 보여 준다
      const mir = !!zm && (stkSideOf(it.k) === 'back') !== !!a.back;
      const zz = zm ? String(stkEditZOf(it.k, zm, a)) : String(((it.k.side === 'back') === a.back) ? zA + 1 : zA - 1);
      const tf = 'translate(-50%,-50%) scale(' + ((a.dir < 0) !== mir ? -z : z).toFixed(3) + ',' + z.toFixed(3) + ')';
      it.el.style.left = ((ft.x + (mir ? -1 : 1) * a.dir * it.dx * z) / sw * 100).toFixed(2) + '%';
      it.el.style.top = ((ft.y + it.dy * z) / sh * 100).toFixed(2) + '%';
      if (it.el.__tf !== tf) { it.el.style.transform = tf; it.el.__tf = tf; it.el.style.setProperty('--zr', z.toFixed(3)); }
      if (it.el.__zz !== zz) { it.el.style.zIndex = zz; it.el.__zz = zz; }
      if (it.el.style.visibility) it.el.style.visibility = '';
    }
  });
}
// 걷는 동안에는 붙인 스티커도 같은 박자로 깡충
function yardSkMode(a, mode) {
  const L = yard.sk[a.key]; if (!L) return;
  for (let i = 0; i < L.length; i++) L[i].el.classList.toggle('mvw', mode === 'walk');
}
function yardBgVis() {
  const L = yard.skBg; if (!L) return;
  const sc = yard.scene;
  const editBg = yard.edit && yardEditChar === 'bg';
  const show = !yard.edit || editBg;
  const sw = (sc && sc.clientWidth) || 1, sh = (sc && sc.clientHeight) || 1, R = yardRef;
  for (let i = 0; i < L.length; i++) {
    const el = L[i], k = stkOf(el.dataset.stk);
    el.style.visibility = show ? '' : 'hidden';
    if (!k) continue;
    if (editBg && R && !stkDrag) {
      // 배경 탭: 홈 장면의 아래쪽(풍경)을 가로 꽉 찬 무대에 그대로 옮겨 그린다 (아래 기준 같은 자리)
      const px = k.x / 100 * R.sw, py = k.y / 100 * R.sh - (R.sh - sh);
      el.style.left = (px / sw * 100).toFixed(2) + '%'; el.style.top = (py / sh * 100).toFixed(2) + '%';
    } else if (!editBg) {
      el.style.left = k.x.toFixed(1) + '%'; el.style.top = k.y.toFixed(1) + '%';
    }
  }
}
function yardRecalib() { if (yard.ready) { yardCalib(); yardFollow(); yardBgVis(); } }
// 스티커를 가게 미리보기 무대에 그릴 자리: 캐릭터에 붙은 스티커는 그 캐릭터 상자 기준 비율(u·v)과 상자 너비 대비 크기(rw),
// 배경 소품은 무대 기준 %(x·y·w)를 그대로 쓴다. 홈 무대(yard.geo)에서 잰 수치라 미리보기와 홈의 상대 위치가 같아진다.
function stkNormOf(k) {
  const id = k.id, an = k.anchor || stkAnchorBySlot(id), w = stkW(id, an);
  const g = yard.geo;
  if (an === 'bg' || !g || !g.actors[an]) return { anchor: 'bg', x: k.x, y: k.y, w: w };
  const A0 = g.actors[an];
  const dx = k.x / 100 * g.sw - A0.hf.x, dy = k.y / 100 * g.sh - A0.hf.y;
  return { anchor: an, u: .5 + dx / A0.W, v: 1 + dy / A0.H, rw: (w / 100 * g.sw) / A0.W };
}
// 편집 모드에서 크게 보이는 캐릭터에 스티커를 붙였을 때, 그 자리를 '마당 크기 기준' 자리로 되돌린다
function yardAdopt(k, livePos) {
  if (!yard.ready || !k) return;
  const an = k.anchor || stkAnchorBySlot(k.id);
  const sc = yard.scene;
  const sw = (sc && sc.clientWidth) || 1, sh = (sc && sc.clientHeight) || 1;
  const R = yardRef;
  if (an === 'bg') {
    // 배경 탭에서 끌어 놓은 자리(무대 %) → 홈 장면 %로 되돌린다 (아래 기준 같은 자리, 위 하늘은 잘려 보임)
    if (!livePos || !(yard.edit && yardEditChar === 'bg') || !R) return;
    const px = k.x / 100 * sw, py = k.y / 100 * sh;
    k.x = px / R.sw * 100;
    k.y = (py + (R.sh - sh)) / R.sh * 100;
    save(); return;
  }
  const a = yard.actors.filter(x => x.key === an)[0];
  if (!a || Math.abs(a.zoom - 1) < .02) return;
  const zr = yardDepth(a.y) * a.zoom / (a.s0 || 1);
  const ft = yardFeet(a), hf = (R && R.hf && R.hf[a.key]) || yardHomeFeet(a);
  const px = k.x / 100 * sw, py = k.y / 100 * sh;
  const rsw = (R && R.sw) || sw, rsh = (R && R.sh) || sh;
  // v2.18: 지금 보는 면과 반대 면에 붙은 스티커는 화면에 좌우 대칭(1-u)으로 보이므로, 저장 좌표(붙인 면 기준)로 되돌릴 때도 대칭시킨다
  const mir = yard.edit && an === yardEditChar && (stkSideOf(k) === 'back') !== (yardEditSide === 'back');
  k.x = (hf.x + (mir ? -1 : 1) * (px - ft.x) / zr) / rsw * 100;
  k.y = (hf.y + (py - ft.y) / zr) / rsh * 100;
  save();
}
// 예전에는 캐릭터가 훨씬 컸다. 그때 붙여 둔 스티커가 지금 작아진 캐릭터에서 떠 보이지 않게
// 캐릭터 발끝을 기준으로 한 번만 비율을 맞춰 준다.
function yardMigrate() {
  if (S.stkY2 || !yard.actors.length || !yard.scene || !yard.field) return;
  S.stkY2 = 1;
  const L = stkList(); if (!L.length) { save(); return; }
  const sw = yard.scene.clientWidth || 1, sh = yard.scene.clientHeight || 1;
  yard.actors.forEach(a => {
    const hf = yardHomeFeet(a), fx = hf.x / sw * 100, fy = hf.y / sh * 100;
    L.filter(k => k.anchor === a.key).forEach(k => {
      k.x = fx + (k.x - fx) * YARD_K;
      k.y = fy + (k.y - fy) * YARD_K;
    });
  });
  save();
}
// 12/18: 풍경 배경의 땅 위에서만 서도록 캐릭터가 서는 자리를 아래로 내렸다.
// 그 전에 캐릭터에 붙여 둔 스티커가 캐릭터에서 떠 보이지 않게 같은 만큼 같이 내려 준다.
function yardGroundMigrate() {
  if (S.stkGround1 || !yard.actors.length || !yard.scene || !yard.field) return;
  S.stkGround1 = 1;
  const L = stkList(); if (!L.length) { save(); return; }
  const fh = yard.field.clientHeight || 1, sh = yard.scene.clientHeight || 1;
  const old = { main: 81, sub: 89 };                      // 바꾸기 전에 서던 자리(%)
  yard.actors.forEach(a => {
    const d = (a.fy - (old[a.key] || a.fy)) / 100 * fh;    // 예전 자리에서 내려온 거리(px)
    if (!d) return;
    L.filter(k => k.anchor === a.key).forEach(k => { k.y += d / sh * 100; });
  });
  save();
}
window.addEventListener('resize', yardRecalib);
window.addEventListener('orientationchange', yardRecalib);

// ---------- 꾸미기 가게 ----------
function masteredCount() { return E.STAGES.filter(x => st(x.id).mastered).length; }
function needMet(it) { if (!it.need) return true; if (it.need.streak) return (S.bestStreak || 0) >= it.need.streak; if (it.need.mastered) return masteredCount() >= it.need.mastered; return false; }
function needProgress(it) { return it.need.streak ? Math.min(S.bestStreak || 0, it.need.streak) + ' / ' + it.need.streak + '일' : Math.min(masteredCount(), it.need.mastered) + ' / ' + it.need.mastered + '단계'; }
// 조건을 채운 특별 아이템은 저절로 받기
function grantSpecials() { const got = []; A.SHOP.forEach(it => { if (it.need && needMet(it) && !S.items.owned.includes(it.id)) { S.items.owned.push(it.id); got.push(it); } }); if (got.length) save(); return got; }
// 2·3·4번 꾸미기 배경도 가게에서 파는 상품이다 (1번 배경은 무료)
function bgShopItems() { const out = []; for (let i = 1; i < STK_PAGES.length; i++) out.push({ bg: i, name: STK_PAGES[i].name, title: STK_PAGES[i].title, price: STK_PAGES[i].price }); return out; }
function shopOwned(it) { return it.bg != null ? bgOwned(it.bg) : S.items.owned.includes(it.id); }
function shopAll() { return A.SHOP.concat(bgShopItems()); }
function shopNew() { return shopAll().some(it => !it.need && !shopOwned(it) && S.bananas >= it.price) || boxReady(); }
function nextGoal() { return shopAll().filter(it => !it.need && !shopOwned(it) && it.price > S.bananas).sort((a, b) => a.price - b.price)[0]; }
function goalHTML() {
  const can = shopAll().filter(it => !it.need && !shopOwned(it) && S.bananas >= it.price);
  if (can.length) return '<button class="goal" id="goal">🛍️ 지금 살 수 있는 꾸미기가 ' + can.length + '개 있어!</button>';
  const g = nextGoal(); if (!g) return '';
  const pct = Math.round(S.bananas / g.price * 100);
  return '<button class="goal" id="goal"><span>다음 목표: <b>' + esc(g.name) + '</b>까지 ' + A.banana(16) + ' ' + (g.price - S.bananas) + '개</span><span class="meter"><i style="width:' + pct + '%"></i></span></button>';
}
const BOX_PRICE = 30;
function boxReady() { return S.lastBox !== today() && S.bananas >= BOX_PRICE && boxPool().length > 0; }
function boxPool() { return A.SHOP.filter(it => !it.need && it.price <= 120 && !S.items.owned.includes(it.id)); }
let shopTab = 'all', tryId = '', tryBg = -1, tryPos = null;
// 미리보기 스티커를 손가락으로 끌어 옮긴 자리(무대 기준 %). 다른 아이템을 고르거나 가게를 나가면 지운다
let miniTryDrag = null;
// 가게 미리보기(.scene.mini) 스티커: 홈 무대에서 잰 캐릭터 상자·무대 기준 비율로 그려 홈과 같은 자리에 겹친다
function miniStkNode(id, r, an, isPrev, style) {
  const pic = A.item(id); if (!pic) return '';
  return '<div class="stk mini' + (isPrev ? ' prev' : '') + '" data-mstk="' + esc(id) + '" data-anchor="' + an + '" aria-hidden="true" style="' + style + '">' +
    '<div class="stkmv"><div class="stkrt" style="transform:rotate(' + (r || 0) + 'deg)">' + pic + '</div></div></div>';
}
// 미리보기 스티커 끌기: 배경 아이템은 무대 전체, 캐릭터 아이템은 그 캐릭터 몸 주변 안에서만 움직인다
function miniTryBind() {
  const el = document.querySelector('#miniTryLayer .stk.prev'); if (!el) return;
  el.addEventListener('pointerdown', e => {
    const sc = el.closest('.scene.mini'); if (!sc) return;
    const sr = sc.getBoundingClientRect(); if (!sr.width || !sr.height) return;
    e.preventDefault();
    const er = el.getBoundingClientRect();
    const hw = (el.offsetWidth / 2) / sr.width * 100, hh = (el.offsetHeight / 2) / sr.height * 100;
    // v2.17: 아이템 종류와 상관없이 미리보기 스티커는 무대 전체에서 자유롭게 끌어 옮긴다
    // (스티커가 무대 밖으로 잘리지 않는 만큼만 가장자리를 남긴다)
    const mx = Math.max(3, Math.min(45, hw)), my = Math.max(4, Math.min(45, hh));
    const b = { x1: mx, x2: 100 - mx, y1: my, y2: 100 - my };
    miniTryDrag = { pid: e.pointerId, el: el, sr: sr, b: b, x0: e.clientX, y0: e.clientY,
      cx: (er.left + er.width / 2 - sr.left) / sr.width * 100, cy: (er.top + er.height / 2 - sr.top) / sr.height * 100 };
    el.classList.add('grab');
    try { el.setPointerCapture(e.pointerId); } catch (err) {}
  });
  el.addEventListener('pointermove', e => {
    const d = miniTryDrag; if (!d || d.el !== el || d.pid !== e.pointerId) return;
    e.preventDefault();
    const x = clampN(d.cx + (e.clientX - d.x0) / d.sr.width * 100, d.b.x1, d.b.x2);
    const y = clampN(d.cy + (e.clientY - d.y0) / d.sr.height * 100, d.b.y1, d.b.y2);
    el.style.left = x.toFixed(2) + '%'; el.style.top = y.toFixed(2) + '%';
    tryPos = { id: el.dataset.mstk, x: x, y: y };
  });
  const end = e => {
    if (!miniTryDrag || miniTryDrag.el !== el) return;
    if (e && e.pointerId !== undefined && e.pointerId !== miniTryDrag.pid) return;
    el.classList.remove('grab'); miniTryDrag = null;
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('lostpointercapture', end);
}
function miniStkSync(page, tryIt) {
  const mainL = document.getElementById('miniStkMain'), subL = document.getElementById('miniStkSub'), bgL = document.getElementById('miniBgStk'), tryL = document.getElementById('miniTryLayer');
  const mainB = document.getElementById('miniStkMainBack'), subB = document.getElementById('miniStkSubBack');
  const sc = document.querySelector('.scene.mini');
  if (!mainL || !subL || !bgL || !sc) return;
  const g = yard.geo;
  const html = { main: '', sub: '', bg: '', mainBack: '', subBack: '' };
  const put = (id, k, norm, isPrev) => {
    const an = norm.anchor, r = k ? (k.r || 0) : 0;
    let style;
    if (an === 'bg') {
      style = 'left:' + norm.x.toFixed(1) + '%;top:' + norm.y.toFixed(1) + '%;width:' + norm.w.toFixed(1) + '%;transform:translate(-50%,-50%)';
      html.bg += miniStkNode(id, r, an, isPrev, style);
      return;
    }
    const box = (an === 'sub' ? subL : mainL).parentElement;
    const bw = (box && box.clientWidth) || 0;
    // v2.18: 미리보기 캐릭터는 정면을 보므로, 뒷모습에 붙인 스티커는 좌우 대칭(1-u)·그림 반전해 몸 뒤 레이어에 그린다
    const backSide = stkSideOf(k) === 'back';
    const u = backSide ? 1 - norm.u : norm.u;
    style = 'left:' + (u * 100).toFixed(2) + '%;top:' + (norm.v * 100).toFixed(2) + '%;width:' + Math.max(8, norm.rw * bw).toFixed(1) + 'px;transform:translate(-50%,-50%)' + (backSide ? ' scaleX(-1)' : '');
    if (backSide) html[an + 'Back'] += miniStkNode(id, r, an, isPrev, style);
    else html[an] += miniStkNode(id, r, an, isPrev, style);
  };
  stkList().filter(k => k.page === page).forEach(k => put(k.id, k, stkNormOf(k), false));
  // 붙여 둔 스티커 층은 내용이 바뀔 때만 다시 그린다 (같은 내용이면 그대로 두어 깜빡이지 않게)
  if (mainL.__h !== html.main) { mainL.innerHTML = html.main; mainL.__h = html.main; }
  if (subL.__h !== html.sub) { subL.innerHTML = html.sub; subL.__h = html.sub; }
  if (bgL.__h !== html.bg) { bgL.innerHTML = html.bg; bgL.__h = html.bg; }
  if (mainB && mainB.__h !== html.mainBack) { mainB.innerHTML = html.mainBack; mainB.__h = html.mainBack; }
  if (subB && subB.__h !== html.subBack) { subB.innerHTML = html.subBack; subB.__h = html.subBack; }
  if (!tryL) return;
  if (tryIt && !stkOf(tryIt.id)) {
    const an = stkAnchorBySlot(tryIt.id);
    const sr = sc.getBoundingClientRect(), sw = sr.width || 1;
    // v2.17.1: 미리보기 스티커는 캐릭터 얼굴·머리 자리가 아니라 미리보기 무대(.scene.mini) 정가운데(50%, 50%)에 띄운다
    let cx = 50, cy = 50, wpx;
    if (an === 'bg') {
      wpx = ((A.STK_W && A.STK_W[tryIt.slot]) || 28) / 100 * sw;
    } else {
      const box = (an === 'sub' ? subL : mainL).parentElement, br = box.getBoundingClientRect();
      const rw = g && g.actors[an] ? (stkW(tryIt.id, an) / 100 * g.sw) / g.actors[an].W : .35;
      wpx = Math.max(8, rw * br.width);
    }
    if (tryPos && tryPos.id === tryIt.id) { cx = tryPos.x; cy = tryPos.y; }
    tryL.innerHTML = miniStkNode(tryIt.id, 0, an, true, 'left:' + cx.toFixed(2) + '%;top:' + cy.toFixed(2) + '%;width:' + wpx.toFixed(1) + 'px;transform:translate(-50%,-50%)');
    miniTryBind();
  } else if (tryL.innerHTML) tryL.innerHTML = '';
}
function shopTryInfo() {
  let tryIt = tryId ? A.SHOP.find(x => x.id === tryId) : null;
  if (!tryIt) tryId = '';
  if (tryBg >= STK_PAGES.length) tryBg = -1;
  if (tryIt) tryBg = -1;
  return tryIt || null;
}
function shopTryBarInner(tryIt) {
  const own = S.items.owned, placed = stkPlaced();
  if (tryBg >= 0) {
    // 배경 미리보기 카드
    const i = tryBg, p = STK_PAGES[i], mine = bgOwned(i), cur = stkPage === i;
    return '<span class="bgsw pg' + i + '">' + p.emoji + '</span><span class="grow"><span class="rar bg">배경</span> <b>' + esc(p.title) + '</b>' +
      '<span class="muted" style="display:block;font-size:13px">' + (cur ? '지금 쓰고 있는 배경이에요' : mine ? '가지고 있는 배경이에요. 눌러서 바꿔요' : '마음에 들면 사서 바로 바꿔요') + '</span></span>' +
      (cur ? '<span class="muted">사용 중 ✓</span>' : mine ? '<button class="main" data-bgset="' + i + '">이 배경으로</button>' :
        '<button class="yel" data-buybg="' + i + '"' + (S.bananas < p.price ? ' disabled' : '') + '>' + A.banana(18) + ' ' + p.price + ' 사기</button>');
  }
  if (tryIt) {
    const mine = own.includes(tryIt.id), on = mine && !!placed[tryIt.id], rr = A.rarity(tryIt), rc = rr[0], rn = rr[1];
    return '<span class="grow"><span class="rar ' + rc + '">' + rn + '</span> <b>' + esc(tryIt.name) + '</b>' +
      '<span class="muted" style="display:block;font-size:13px">' + (mine ? (on ? '스티커판에 붙어 있어요' : '스티커함에 있어요. 붙여 볼까?') : '마음에 들면 사서 스티커판에 붙여요') + '</span></span>' +
      (mine ? (on ? '<button data-off="' + tryIt.id + '">떼기</button>' : '<button class="main" data-stick="' + tryIt.id + '">붙이기</button>') :
        tryIt.need ? '<span class="muted">' + esc(tryIt.hint) + ' (' + needProgress(tryIt) + ')</span>' :
          '<button class="yel" data-buy="' + tryIt.id + '"' + (S.bananas < tryIt.price ? ' disabled' : '') + '>' + A.banana(18) + ' ' + tryIt.price + ' 사기</button>');
  }
  return '';
}
// 새 아이템·새 배경(isNew)은 아직 안 샀을 때만 카드 모서리에 NEW 배지를 붙인다
function newBadgeHTML(isNew, mine, label) {
  return isNew && !mine ? '<span class="newbadge" aria-label="' + label + '">NEW</span>' : '';
}
function stkCardInner(it, placed) {
  const mine = S.items.owned.includes(it.id), on = mine && !!placed[it.id], rr = A.rarity(it), rc = rr[0], rn = rr[1], lock = it.need && !mine;
  return newBadgeHTML(it.isNew, mine, '새 아이템') + '<span class="rar ' + rc + '">' + rn + '</span><span class="stkcard">' + A.item(it.id) + '</span><b class="jua">' + esc(it.name) + '</b>' +
    '<span class="price">' + (on ? '붙임 ✓' : mine ? '스티커함에 있음' : lock ? '🔒 ' + needProgress(it) : A.banana(16) + ' ' + it.price) + '</span>';
}
function stkCardHTML(it, placed) {
  const rc = A.rarity(it)[0], mine = S.items.owned.includes(it.id), on = mine && !!placed[it.id], lock = it.need && !mine;
  return '<button class="card item ' + rc + (on ? ' on' : '') + (tryId === it.id ? ' trying' : '') + (lock ? ' lock' : '') + (it.isNew && !mine ? ' hasnew' : '') + '" data-try="' + it.id + '">' + stkCardInner(it, placed) + '</button>';
}
function bgCardInner(i) {
  const p = STK_PAGES[i], mine = bgOwned(i), cur = stkPage === i;
  return newBadgeHTML(p.isNew, mine, '새 배경') + '<span class="rar bg">배경</span><span class="stkcard bgsw pg' + i + '">' + p.emoji + '</span><b class="jua">' + esc(p.title) + '</b>' +
    '<span class="price">' + (cur ? '지금 배경 ✓' : mine ? '눌러서 바꾸기' : '🔒 ' + A.banana(16) + ' ' + p.price) + '</span>';
}
function bgCardHTML(i) {
  const cur = stkPage === i, mine = bgOwned(i), p = STK_PAGES[i];
  return '<button class="card item bgcard' + (cur ? ' on' : '') + (tryBg === i ? ' trying' : '') + (mine ? '' : ' lock') + (p.isNew && !mine ? ' hasnew' : '') + '" data-trybg="' + i + '">' + bgCardInner(i) + '</button>';
}
function shopListHTML() {
  const placed = stkPlaced();
  const list = A.SHOP.filter(it => shopTab === 'all' || it.slot === shopTab);
  const showBg = shopTab === 'all' || shopTab === 'bgpage', showStk = shopTab !== 'bgpage';
  return (showBg ? '<div class="shelf"><div class="shelf-h"><b class="jua">🖼️ 꾸미기 배경</b><span class="muted">' + bgOwnedCount() + '/' + STK_PAGES.length + ' 가지고 있어요</span></div><div class="shop bgshop">' + STK_PAGES.map((_, i) => bgCardHTML(i)).join('') + '</div></div>' : '') +
    (showStk ? '<div class="shop">' + list.map(it => stkCardHTML(it, placed)).join('') + '</div>' : '');
}
let shopScrollKeep = { tab: '', y: 0 };
function shopBindList() {
  $app.querySelectorAll('[data-try]').forEach(b => b.onclick = () => shopPickTry(b.dataset.try));
  $app.querySelectorAll('[data-trybg]').forEach(b => {
    const i = +b.dataset.trybg;
    b.__sig = (stkPage === i) + '/' + bgOwned(i);
    b.onclick = () => shopPickBg(i);
  });
}
function shopBindTryBar() {
  $app.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => buy(A.SHOP.find(x => x.id === b.dataset.buy)));
  $app.querySelectorAll('[data-buybg]').forEach(b => b.onclick = () => buyBg(+b.dataset.buybg));
  $app.querySelectorAll('[data-stick]').forEach(b => b.onclick = () => { stkPlace(b.dataset.stick); sTap(); shopPatchCard(b.dataset.stick); shopSyncTry(); });
  $app.querySelectorAll('[data-off]').forEach(b => b.onclick = () => { stkUnstick(b.dataset.off); sTap(); shopPatchCard(b.dataset.off); shopSyncTry(); });
  $app.querySelectorAll('[data-bgset]').forEach(b => b.onclick = () => {
    const i = +b.dataset.bgset;
    if (bgOwned(i) && stkPage !== i) { stkPage = i; S.stkPage = i; save(); }
    tryBg = i; tryId = ''; tryPos = null; sTap(); shopSyncTry();
  });
}
function shopPatchCard(id) {
  const it = A.SHOP.find(x => x.id === id); if (!it) return;
  const placed = stkPlaced(), on = S.items.owned.includes(id) && !!placed[id];
  const mine = S.items.owned.includes(id);
  $app.querySelectorAll('[data-try]').forEach(b => { if (b.dataset.try !== id) return; b.classList.toggle('on', on); b.classList.toggle('hasnew', !!it.isNew && !mine); b.innerHTML = stkCardInner(it, placed); });
}
// 고르는 중인 스티커·배경·카드 강조만 부분 갱신한다 (무대·목록·스크롤 위치는 그대로)
function shopSyncTry() {
  const tryIt = shopTryInfo();
  const pvPg = tryBg >= 0 ? tryBg : stkPage;
  const sc = document.querySelector('.scene.mini');
  if (sc) {
    STK_PAGES.forEach((_, i) => sc.classList.toggle('pg' + i, i === pvPg));
    const bgEl = sc.querySelector('.scenebg');
    if (bgEl && bgEl.dataset.pg !== String(pvPg)) { bgEl.innerHTML = (window.BGArt && window.BGArt[pvPg]) || ''; bgEl.dataset.pg = String(pvPg); }
  }
  miniStkSync(pvPg, tryBg >= 0 ? null : tryIt);
  const pad = $app.querySelector('.pad.stack');
  if (pad) {
    const dex = pad.querySelector('.dex');
    let tb = pad.querySelector('.trybar');
    const inner = shopTryBarInner(tryIt);
    if (!inner) { if (tb) tb.remove(); }
    else if (!tb) { tb = document.createElement('div'); tb.className = 'trybar'; tb.innerHTML = inner; pad.insertBefore(tb, dex); }
    else tb.innerHTML = inner;
    shopBindTryBar();
  }
  $app.querySelectorAll('[data-try]').forEach(b => b.classList.toggle('trying', b.dataset.try === tryId));
  $app.querySelectorAll('[data-trybg]').forEach(b => {
    const i = +b.dataset.trybg, cur = stkPage === i, mine = bgOwned(i);
    b.classList.toggle('trying', tryBg === i);
    b.classList.toggle('on', cur);
    b.classList.toggle('lock', !mine);
    b.classList.toggle('hasnew', !!STK_PAGES[i].isNew && !mine);
    const sig = cur + '/' + mine;
    if (b.__sig !== sig) { b.innerHTML = bgCardInner(i); b.__sig = sig; }
  });
  shopFitScroll();
}
function shopPickTry(id) {
  const it = A.SHOP.find(x => x.id === id); if (!it) return;
  // 보고 있던 스티커를 또 누르면 붙이기/떼기
  if (S.items.owned.includes(it.id) && tryId === it.id) {
    if (stkOf(it.id)) stkUnstick(it.id); else stkPlace(it.id);
    sTap(); shopPatchCard(it.id); shopSyncTry(); return;
  }
  if (tryId !== it.id) tryPos = null;
  tryId = it.id; tryBg = -1; sTap();
  shopSyncTry();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function shopPickBg(i) {
  // 이미 가진 배경은 누르면 바로 그 배경으로 바뀐다
  if (bgOwned(i)) { if (stkPage !== i) { stkPage = i; S.stkPage = i; save(); } tryBg = i; tryId = ''; tryPos = null; sTap(); shopSyncTry(); return; }
  tryBg = i; tryId = ''; tryPos = null; sTap(); shopSyncTry(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function shopGoTab(tab) {
  shopTab = tab; tryId = ''; tryBg = -1; tryPos = null; sTap();
  const sb = document.getElementById('shopScroll');
  if (!sb) { shop(); return; }
  sb.innerHTML = shopListHTML();
  sb.scrollTop = 0;
  $app.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === shopTab));
  shopBindList();
  shopSyncTry();
  shopFitScroll();
}
// 하단 독에 가리지 않게: 목록을 맨 끝까지 스크롤했을 때 마지막 줄이 독 위로 올라오도록 아래 여백을 맞춘다
// (기본 여백 132px + 안전 영역, 미리보기 바가 떠서 목록이 화면 아래로 내려가면 그만큼 더 준다)
const SHOP_PAD_MIN = 132;
function shopFitScroll() {
  const sb = document.getElementById('shopScroll'); if (!sb) return;
  const dock = document.querySelector('.dock');
  const dockTop = dock && !dock.hidden ? dock.getBoundingClientRect().top : window.innerHeight;
  const docBottom = sb.getBoundingClientRect().bottom + window.scrollY;
  const need = Math.ceil(docBottom - dockTop) + 24; // 목록 아래 8px 여백 + 독과 16px 틈
  sb.style.paddingBottom = 'calc(' + Math.max(SHOP_PAD_MIN, need) + 'px + env(safe-area-inset-bottom))';
}
addEventListener('resize', () => { if (document.getElementById('shopScroll')) shopFitScroll(); });
function shop() {
  dockSet('shop');
  { const sb = document.getElementById('shopScroll'); shopScrollKeep = sb ? { tab: shopTab, y: sb.scrollTop } : { tab: '', y: 0 }; }
  tryPos = null; miniTryDrag = null;
  const got = grantSpecials();
  const own = S.items.owned;
  const tryIt = shopTryInfo();
  const tryBgOn = tryBg >= 0;
  const total = A.SHOP.length + bgShopItems().length, have = A.SHOP.filter(it => own.includes(it.id)).length + bgShopItems().filter(it => bgOwned(it.bg)).length;
  const boxOk = S.lastBox !== today() && boxPool().length > 0;
  const tbInner = shopTryBarInner(tryIt);
  const tryBar = tbInner ? '<div class="trybar">' + tbInner + '</div>' : '';
  // 가게 미리보기 무대: 배경을 고르면 그 배경으로, 스티커를 고르면 지금 배경으로 보여 준다
  const pvPg = tryBgOn ? tryBg : stkPage;
  $app.innerHTML = '<div class="top"><button class="x" id="back" aria-label="뒤로">←</button><h2 style="margin:0" class="grow">꾸미기 가게</h2>' + bananaPill() + '</div>' +
    '<div class="scene mini pg' + pvPg + '">' + bgArtHTML(pvPg) + '<div class="mini-bg-stk" id="miniBgStk"></div>' +
    '<div class="mini-chars"><div class="mini-char-box main"><div class="mini-stk-layer back" id="miniStkMainBack"></div><span class="mini-char">' + A.capy({ mood: 'happy' }) + '</span><div class="mini-stk-layer" id="miniStkMain"></div></div>' +
    '<div class="mini-char-box sub"><div class="mini-stk-layer back" id="miniStkSubBack"></div><span class="mini-char">' + A.axo({ cheer: true }) + '</span><div class="mini-stk-layer" id="miniStkSub"></div></div></div>' +
    '<div class="mini-try-layer" id="miniTryLayer"></div><div class="pool"></div></div>' +
    '<div class="pad stack" style="padding-top:10px;padding-bottom:6px">' + tryBar +
    '<div class="dex"><span>꾸미기 도감 <b>' + have + '</b> / ' + total + '</span><span class="meter"><i style="width:' + Math.round(have / total * 100) + '%"></i></span></div>' +
    '<button class="box' + (boxOk ? '' : ' off') + '" id="box"' + (boxOk && S.bananas >= BOX_PRICE ? '' : ' disabled') + '><span class="gift">🎁</span><span class="grow" style="text-align:left"><b>깜짝 선물 상자</b><small>' +
      (boxOk ? '하루 한 번! 아직 없는 꾸미기 하나가 나와요' : boxPool().length ? '오늘은 열었어요. 내일 또 만나요!' : '상자에 넣을 꾸미기를 다 모았어요!') + '</small></span>' + (boxOk ? '<span>' + A.banana(18) + ' ' + BOX_PRICE + '</span>' : '') + '</button>' +
    '<div class="tabs">' + [['all', '전체'], ['bgpage', '배경']].concat(A.SLOTS).map(([k, n]) => '<button data-tab="' + k + '"' + (shopTab === k ? ' class="on"' : '') + '>' + n + '</button>').join('') + '</div></div>' +
    '<div class="shopscroll" id="shopScroll" tabindex="0" aria-label="꾸미기 목록 (위아래로 밀어서 더 보기)">' + shopListHTML() + '</div>';
  { const sb = document.getElementById('shopScroll'); if (sb && shopScrollKeep.tab === shopTab) sb.scrollTop = shopScrollKeep.y; }
  { const bgEl = $app.querySelector('.scene.mini .scenebg'); if (bgEl) bgEl.dataset.pg = String(pvPg); }
  miniStkSync(pvPg, tryBgOn ? null : tryIt);
  document.getElementById('back').onclick = () => { tryId = ''; tryBg = -1; tryPos = null; go('home'); };
  $app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => shopGoTab(b.dataset.tab));
  shopBindList(); shopBindTryBar();
  document.getElementById('box').onclick = openBox;
  shopFitScroll();
  if (got.length) setTimeout(() => celebrate(got[0], '특별 선물을 받았어!'), 300);
}
function buy(it) {
  if (!it || it.need || S.items.owned.includes(it.id) || S.bananas < it.price) return;
  S.bananas -= it.price; S.items.owned.push(it.id); tryId = it.id; tryPos = null; save();
  shop(); celebrate(it, '새 스티커를 샀어!', true);
}
function openBox() {
  const pool = boxPool(); if (!pool.length || S.lastBox === today() || S.bananas < BOX_PRICE) return;
  S.bananas -= BOX_PRICE; S.lastBox = today();
  const it = pool[Math.floor(Math.random() * pool.length)];
  S.items.owned.push(it.id); save();
  const b = document.getElementById('box'); b.classList.add('shakebox'); sTap();
  setTimeout(() => { tryId = it.id; tryPos = null; shop(); celebrate(it, '상자에서 나왔어!', true); }, 900);
}
function celebrate(it, title, fresh) {
  sYay(); confetti(22);
  const fb = document.createElement('div'); fb.className = 'fb good';
  const rr = A.rarity(it), rc = rr[0], rn = rr[1];
  fb.innerHTML = '<div class="who">' + A.item(it.id) + '<div><div class="muted">' + esc(title) + '</div><div class="ans">' + esc(it.name) + '</div><span class="rar ' + rc + '">' + rn + '</span></div></div>' +
    (fresh
      ? '<div class="row" style="margin-top:12px;gap:8px"><button class="main grow" id="fbStick">지금 바로 붙이기</button><button class="grow" id="fbNext">스티커함에 넣기</button></div>'
      : '<button class="main" id="fbNext" style="width:100%;margin-top:12px">좋아!</button>');
  document.body.appendChild(fb);
  document.getElementById('fbNext').onclick = () => closeFb(fb, shop);
  const sb = document.getElementById('fbStick');
  if (sb) sb.onclick = () => { sTap(); stkPlace(it.id); closeFb(fb, () => { stkEdit = true; go('home'); }); };
}

// 배경 사기: 산 배경은 바로 지금 배경이 된다
function buyBg(i) {
  const p = STK_PAGES[i];
  if (!p || i === 0 || bgOwned(i) || S.bananas < p.price) return;
  S.bananas -= p.price;
  if (!Array.isArray(S.bgOwned)) S.bgOwned = [0];
  S.bgOwned.push(i);
  stkPage = i; S.stkPage = i;
  tryBg = i; tryId = ''; tryPos = null;
  save();
  shop();
  celebrateBg(i, '새 배경을 샀어!');
}
function celebrateBg(i, title) {
  const oldT = document.getElementById('toast'); if (oldT) oldT.remove();   // 축하 시트 버튼을 가리지 않게
  sYay(); confetti(22);
  const p = STK_PAGES[i];
  const fb = document.createElement('div'); fb.className = 'fb good';
  fb.innerHTML = '<div class="who"><span class="bgsw pg' + i + '">' + p.emoji + '</span><div><div class="muted">' + esc(title) + '</div><div class="ans">' + esc(p.title) + '</div><span class="rar bg">배경</span></div></div>' +
    '<div class="row" style="margin-top:12px;gap:8px"><button class="main grow" id="fbBgGo">지금 보러 가기</button><button class="grow" id="fbBgStay">더 구경하기</button></div>';
  document.body.appendChild(fb);
  document.getElementById('fbBgGo').onclick = () => { closeFb(fb, () => { tryBg = -1; tryId = ''; go('home'); setTimeout(() => confetti(18), 250); }); };
  document.getElementById('fbBgStay').onclick = () => { closeFb(fb, () => shop()); };
}

// ---------- 학습 리포트 (PIN 잠금) ----------
let parentOpen = false;
function parent() {
  if (!parentOpen) return pinGate();
  const log = S.log.filter(l => l.src !== 'diag');
  const since = addDays(today(), -30), last30 = log.filter(l => l.d >= since);
  const tagCount = {}; last30.forEach(l => { if (l.tag && l.tag !== 'skip') tagCount[l.tag] = (tagCount[l.tag] || 0) + 1; });
  const tagRows = Object.entries(tagCount).sort((a, b) => b[1] - a[1]);
  const maxTag = Math.max(1, ...tagRows.map(t => t[1]));
  const wk = addDays(today(), -6), thisWeek = log.filter(l => l.d >= wk);
  const wAcc = thisWeek.length ? Math.round(thisWeek.filter(l => l.ok).length / thisWeek.length * 100) : null;
  const days = []; for (let i = 13; i >= 0; i--) { const d = addDays(today(), -i), L = log.filter(l => l.d === d); days.push({ d, n: L.length, acc: L.length ? L.filter(l => l.ok).length / L.length : 0, sec: L.length ? L.reduce((a, l) => a + l.sec, 0) / L.length : 0 }); }
  const f = focusStage();
  $app.innerHTML = '<div class="top"><button class="x" id="back" aria-label="뒤로">←</button><h2 style="margin:0" class="grow">학습 리포트</h2></div><div class="pad stack" style="padding-top:0">' +
    '<div class="kpis"><div><b>' + S.streak.count + '일</b>연속 학습</div><div><b>' + (wAcc === null ? '-' : wAcc + '%') + '</b>최근 7일 정확도</div><div><b>' + thisWeek.length + '</b>최근 7일 문제</div></div>' +
    '<div class="card"><h3 style="margin-top:0">점검 추이 (진단·주간 점검)</h3>' + checkChart() + '<p class="muted">파란 선: 정확도, 노란 선: 한 문제 평균 시간(초). 주간 점검은 지난 점검 7일 뒤부터 홈에 나타나요.</p></div>' +
    '<div class="card"><h3 style="margin-top:0">최근 14일</h3><div class="bars">' + days.map(x => '<div class="bar-row"><span>' + x.d.slice(5).replace('-', '/') + '</span><span class="t"><i style="width:' + Math.round(x.acc * 100) + '%"></i></span><span>' + (x.n ? x.n + '문제' : '-') + '</span></div>').join('') + '</div><p class="muted">막대 길이는 그날 정확도예요.</p></div>' +
    '<div class="card"><h3 style="margin-top:0">자주 하는 실수 (최근 30일)</h3>' + (tagRows.length ? '<div class="bars">' + tagRows.map(([t, n]) => '<div class="bar-row" style="grid-template-columns:9em minmax(0,1fr) 2.5em"><span>' + esc(E.TAGS[t].label) + '</span><span class="t"><i class="r" style="width:' + Math.round(n / maxTag * 100) + '%"></i></span><span>' + n + '번</span></div>').join('') + '</div>' +
      '<p class="muted">가장 많은 실수: ' + esc(E.TAGS[tagRows[0][0]].label) + '. 도와줄 말: ' + esc(E.TAGS[tagRows[0][0]].tip) + '</p>' : '<p class="muted">아직 기록이 없어요.</p>') + '</div>' +
    gradeCard() +
    '<div class="card"><h3 style="margin-top:0">단계와 교육과정 성취기준</h3><p class="muted">2022 개정 교육과정(교육부 고시 제2022-33호). 지금 단계: ' + esc(E.STAGE[f].name) + '. 복습 대기 ' + S.reviews.length + '문제.</p><div style="overflow-x:auto"><table><thead><tr><th>단계</th><th>성취기준</th><th>상태</th></tr></thead><tbody>' +
      E.STAGES.map(s => { const x = st(s.id), a = recentAcc(s.id); return '<tr><td>' + esc(s.name) + '<br><span class="muted">' + s.grade + '</span></td><td><span class="tag">[' + s.std + ']</span> <span class="muted">' + esc(E.STD[s.std]) + '</span></td><td>' + (x.mastered ? (x.via === 'diag' ? '진단 통과' : '익힘 ' + x.at.slice(5)) : s.id === f ? '연습 중' : '대기') + (!x.mastered && s.id === f ? '<br><span class="muted">' + masteryText(s.id) + '</span>' : '') + (a !== null && x.via !== 'diag' ? '<br><span class="muted">최근 ' + Math.round(a * 100) + '%</span>' : '') + '</td></tr>'; }).join('') +
    '</tbody></table></div></div>' +
    '<div class="card stack"><h3 style="margin:0">학년</h3>' +
      '<label>올해(' + schoolYear() + '학년도) 학년 <select id="pG">' + [1, 2, 3, 4, 5, 6].map(n => '<option value="' + n + '"' + (curGrade() === n ? ' selected' : '') + '>' + n + '학년</option>').join('') + '</select></label>' +
      '<p class="muted" style="margin:0">매년 3월에 저절로 한 학년 올라가고, 새 학년 단계가 열려요.</p>' +
      '<button id="pGsave">학년 저장</button>' +
      '<details><summary>비밀번호 바꾸기</summary><p class="muted">지금은 ' + esc(S.pin) + ' 로 잠겨 있어요. 숫자 4개로 바꿀 수 있어요.</p><div class="row"><input id="pPin" inputmode="numeric" maxlength="4" placeholder="새 숫자 4개" style="flex:1"><button id="pPinSave" style="flex:none">바꾸기</button></div></details>' +
    '</div>' +
    '<div class="card stack"><h3 style="margin:0">관리</h3><p class="muted" style="margin:0">아이 기록을 새로 시작할 때만 써요. 되돌릴 수 없어요.</p>' +
      '<button id="reDiag">진단 다시 하기 (익힌 단계 기록 초기화)</button>' +
      '<button id="wipe" style="background:var(--red);color:#fff">모든 기록 지우기</button></div>' +
    '<button class="ghost" id="lock">잠그고 닫기</button></div>';
  document.getElementById('back').onclick = () => { parentOpen = false; go('settings'); };
  document.getElementById('lock').onclick = () => { parentOpen = false; go('settings'); };
  document.getElementById('pGsave').onclick = () => {
    const ng = +document.getElementById('pG').value;
    if (ng !== curGrade()) { S.grade = { g: ng, sy: schoolYear() }; S.lastGrade = ng; save(); }
    sTap(); toast('학년을 ' + ng + '학년으로 저장했어요.'); parent();
  };
  document.getElementById('pPinSave').onclick = () => {
    const v = (document.getElementById('pPin').value || '').replace(/[^0-9]/g, '');
    if (v.length !== 4) { toast('숫자 4개를 넣어 주세요.'); return; }
    S.pin = v; save(); sTap(); toast('비밀번호를 바꿨어요.'); parent();
  };
  document.getElementById('reDiag').onclick = () => {
    if (!confirm('진단을 다시 할까요? 익힌 단계 기록이 초기화돼요.')) return;
    for (const k in S.stages) { S.stages[k].mastered = false; S.stages[k].hist = []; }
    S.diagDone = false; save(); parentOpen = false; startDiag();
  };
  document.getElementById('wipe').onclick = () => {
    if (!confirm('모든 기록을 지울까요? 되돌릴 수 없어요.')) return;
    S = fresh(); bgMigrate(); save(); parentOpen = false; applyBgm(); applySfx(); go('home');
  };
}
function volRowHTML(kind, title, val) {
  return '<div class="volrow"><div class="lbl">' + title + '</div><div class="chips" role="group" aria-label="' + title + ' 음량">' +
    VOL_VALS.map((v, i) => '<button type="button" class="' + (v === val ? 'on' : '') + '" data-vol="' + kind + '" data-i="' + i + '" aria-pressed="' + (v === val ? 'true' : 'false') + '">' + VOL_LABELS[i] + '</button>').join('') + '</div></div>';
}
// ---------- ⚙️ 설정 (PIN 없이 열림) ----------
function settings() {
  $app.innerHTML = '<div class="top"><button class="x" id="back" aria-label="뒤로">←</button><h2 style="margin:0" class="grow">설정</h2></div><div class="pad stack" style="padding-top:0">' +
    '<div class="card stack"><h3 style="margin:0">소리 &amp; 음량</h3>' +
      volRowHTML('bgm', '배경음악 (BGM)', S.settings.bgmVol) +
      volRowHTML('sfx', '효과음 (SFX)', S.settings.sfxVol) +
      '<p class="muted" style="margin:0">누르면 바로 바뀌어요. ‘끔’으로 두면 조용해져요.</p>' +
    '</div>' +
    '<div class="card stack"><h3 style="margin:0">기본 설정</h3>' +
      '<label>앱 안에서 부를 이름 <input id="sName" maxlength="10" value="' + esc(S.name) + '"></label>' +
      '<p class="muted" style="margin:0">학년은 맨 아래 학습 리포트에서 바꿀 수 있어요.</p>' +
      '<label>하루 문제 수 <select id="sN">' + [10, 15, 20].map(n => '<option' + (S.settings.perDay === n ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></label>' +
      '<button id="sSave">설정 저장</button>' +
    '</div>' +
    '<div class="card stack"><h3 style="margin:0">기록 백업·옮기기</h3><p class="muted" style="margin:0">기록은 이 기기에만 저장돼요. 백업 파일을 저장해 두면 다른 기기에서 불러와 이어 할 수 있어요.</p><p style="margin:0;color:var(--red)">⚠️ 홈 화면 아이콘을 지우면 기록이 지워지니, 가끔 파일로 백업해 두세요.</p>' +
      '<button id="bkSave">💾 백업 파일 저장</button><button id="bkLoad">📂 백업 파일 불러오기</button>' +
      '<input type="file" id="bkFile" accept=".json,application/json" hidden><p class="muted" id="bkMsg" style="margin:0" aria-live="polite"></p>' +
      '<details><summary>글로 복사·붙여 넣기 (보조)</summary><p class="muted">파일을 쓸 수 없을 때만 써요. 아래 글을 복사해 다른 기기에 붙여 넣어도 돼요.</p><textarea id="bk" rows="4"></textarea><div class="row" style="margin-top:8px"><button id="cp">복사</button><button id="imp">붙여 넣은 기록 불러오기</button></div></details>' +
    '</div>' +
    '<button class="reportbtn" id="report" type="button">🔒 학습 리포트</button>' +
    '<p class="muted center" style="font-size:12px;margin:0">앱 버전 ' + APP_VER + '</p></div>';
  document.getElementById('back').onclick = () => go('home');
  document.getElementById('report').onclick = () => { sTap(); go('parent'); };
  // 음량 4단계 칩: 누르는 즉시 저장하고 소리에 반영한다
  $app.querySelectorAll('[data-vol]').forEach(b => b.onclick = () => {
    const kind = b.dataset.vol, i = +b.dataset.i, v = VOL_VALS[i];
    if (kind === 'bgm') { S.settings.bgmVol = v; if (v > 0) S.settings.bgmPrev = v; save(); applyBgm(); }
    else { S.settings.sfxVol = v; S.settings.sound = v > 0; save(); applySfx(); if (v > 0) sTap(); }
    syncVolChips();
  });
  document.getElementById('sSave').onclick = () => {
    S.name = document.getElementById('sName').value.trim().slice(0, 10) || S.name;
    S.settings.perDay = +document.getElementById('sN').value;
    save(); sTap(); toast('저장했어요.');
  };
  const bk = document.getElementById('bk'); bk.value = JSON.stringify(S);
  document.getElementById('cp').onclick = async () => { try { await navigator.clipboard.writeText(bk.value); document.getElementById('bkMsg').textContent = '복사했어요.'; } catch (e) { bk.select(); document.getElementById('bkMsg').textContent = '글이 선택됐어요. 길게 눌러 복사해 주세요.'; } };
  const bkMsg = t => { document.getElementById('bkMsg').textContent = t; };
  // 기록 글을 검사해서 복원한다. 맞으면 true
  const restore = txt => { let o; try { o = JSON.parse(txt); } catch (e) { return false; } if (!o || typeof o !== 'object' || o.v !== 1 || (o.app && o.app !== 'carrot')) return false; delete o.app; S = Object.assign(fresh(), o); if (!Array.isArray(o.bgOwned)) delete S.bgOwned; stkMigrate(); bgMigrate(); fixVols(false); fixStageDays(); save(); applyBgm(); applySfx(); return true; };
  document.getElementById('imp').onclick = () => { if (restore(bk.value)) { bkMsg('불러왔어요.'); setTimeout(settings, 600); } else bkMsg('기록 형식이 아니에요.'); };
  document.getElementById('bkSave').onclick = async () => {
    const name = 'carrot-backup-' + today() + '.json';
    const blob = new Blob([JSON.stringify(Object.assign({ app: 'carrot' }, S))], { type: 'application/json' });
    // 아이폰·아이패드: 공유 시트의 '파일에 저장'으로 파일 앱에 저장
    const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios && navigator.canShare) {
      try { const file = new File([blob], name, { type: 'application/json' }); if (navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); bkMsg('저장했어요: ' + name); return; } }
      catch (e) { if (e && e.name === 'AbortError') { bkMsg('저장을 취소했어요.'); return; } }
    }
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    bkMsg('파일을 저장했어요: ' + name + (ios ? ' (파일 앱 > 다운로드)' : ''));
  };
  const bkFile = document.getElementById('bkFile');
  document.getElementById('bkLoad').onclick = () => { bkFile.value = ''; bkFile.click(); };
  bkFile.onchange = async () => {
    const f = bkFile.files && bkFile.files[0]; if (!f) return;
    let txt = ''; try { txt = await f.text(); } catch (e) { return bkMsg('파일을 읽지 못했어요.'); }
    if (!restore(txt)) return bkMsg('백업 파일이 아니거나 형식이 달라요. 기록은 그대로예요.');
    bkMsg('기록을 복원했어요! 잠시 뒤 화면을 새로 열어요.');
    alert('기록을 복원했어요! 화면을 새로 열게요.');
    location.reload();
  };
}
function gradeCard() {
  const g = curGrade(), m = semester();
  const exp = E.STAGES.filter(expectedNow), done = exp.filter(x => st(x.id).mastered), behind = exp.filter(x => !st(x.id).mastered);
  const ahead = E.STAGES.filter(x => !expectedNow(x) && st(x.id).mastered);
  return '<div class="card"><h3 style="margin-top:0">학년 진도 (' + g + '학년 ' + m + '학기 기준)</h3>' +
    '<p style="margin:0">학교 진도로 지금까지 배웠을 단계 <b>' + exp.length + '개</b> 중 <b>' + done.length + '개</b>를 익혔어요.</p>' +
    '<div class="meter"><i style="width:' + Math.round(exp.length ? done.length / exp.length * 100 : 100) + '%"></i></div>' +
    (behind.length ? '<p class="muted">아직 익히는 중: ' + behind.map(x => esc(x.name) + '(' + x.g + '-' + x.sem + ')').join(', ') + '</p>' : '<p class="muted">학교 진도를 다 따라잡았어요!</p>') +
    (ahead.length ? '<p class="muted">미리 익힌 단계: ' + ahead.map(x => esc(x.name)).join(', ') + '</p>' : '') +
    '<p class="muted">앱은 지금 학년까지의 단계를 앞에서부터 차례로 연습시키고, 다 익히면 다음 학년 단계를 미리 열어요.</p></div>';
}
function checkChart() {
  const c = S.checks; if (!c.length) return '<p class="muted">아직 점검 기록이 없어요.</p>';
  const W = 320, H = 140, L = 30, Rr = 30, T = 12, B = 24, n = c.length;
  const x = i => n === 1 ? (L + W - Rr) / 2 : L + i * (W - L - Rr) / (n - 1);
  const maxS = Math.max(10, ...c.map(k => k.avgSec));
  const ya = v => T + (1 - v) * (H - T - B), ys = v => T + (1 - v / maxS) * (H - T - B);
  const line = (fn, col) => '<polyline fill="none" stroke="' + col + '" stroke-width="3" points="' + c.map((k, i) => x(i) + ',' + fn(k)).join(' ') + '"/>' + c.map((k, i) => '<circle cx="' + x(i) + '" cy="' + fn(k) + '" r="4" fill="' + col + '"/>').join('');
  return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="점검 추이">' +
    '<line x1="' + L + '" x2="' + (W - Rr) + '" y1="' + ya(1) + '" y2="' + ya(1) + '" stroke="currentColor" opacity=".15"/><line x1="' + L + '" x2="' + (W - Rr) + '" y1="' + ya(.5) + '" y2="' + ya(.5) + '" stroke="currentColor" opacity=".15"/>' +
    '<text x="2" y="' + (ya(1) + 4) + '" font-size="11" fill="currentColor">100%</text><text x="2" y="' + (ya(.5) + 4) + '" font-size="11" fill="currentColor">50%</text>' +
    '<text x="' + (W - 2) + '" y="' + (T + 4) + '" font-size="11" text-anchor="end" fill="#c99700">' + Math.round(maxS) + '초</text>' +
    line(k => ya(k.acc), '#2bb3a3') + line(k => ys(k.avgSec), '#e0a800') +
    c.map((k, i) => '<text x="' + x(i) + '" y="' + (H - 6) + '" font-size="11" text-anchor="middle" fill="currentColor">' + k.date.slice(5).replace('-', '/') + (k.type === 'diag' ? '진단' : '') + '</text>').join('') + '</svg>' +
    '<p class="muted">마지막 점검: 정확도 ' + Math.round(c[n - 1].acc * 100) + '%, 평균 ' + c[n - 1].avgSec.toFixed(1) + '초 (' + c[n - 1].n + '문제)</p>';
}
function pinGate() {
  const setting = !S.pin; let v = '';
  // 화면은 처음 한 번만 그리고, 숫자를 누를 때는 점(.pin span)과 안내문만 바꾼다 (깜빡임 방지)
  $app.innerHTML = '<div class="top"><button class="x" id="back" aria-label="뒤로">←</button><h2 style="margin:0">학습 리포트</h2></div><div class="pad center">' +
    '<p>' + (setting ? '처음이에요. 학습 리포트를 잠글 숫자 4개를 정해 주세요.' : '비밀번호 숫자 4개를 눌러 주세요.') + '</p>' +
    '<div class="pin">' + [0, 1, 2, 3].map(() => '<span></span>').join('') + '</div><p class="muted" id="pm"></p></div>' +
    '<div class="keys" style="margin-top:auto">' + [7, 8, 9, 'del', 4, 5, 6, 'c', 1, 2, 3, '', '', 0, '', ''].map(k => k === '' ? '<span></span>' : '<button data-k="' + k + '">' + (k === 'del' ? '⌫' : k === 'c' ? '취소' : k) + '</button>').join('') + '</div>';
  const dots = Array.prototype.slice.call(document.querySelectorAll('.pin span'));
  const pm = document.getElementById('pm');
  const updateDots = () => { dots.forEach((s, i) => { const t = v[i] ? '●' : ''; if (s.textContent !== t) s.textContent = t; }); };
  document.getElementById('back').onclick = () => go('settings');
  document.querySelectorAll('.keys button').forEach(b => b.onclick = () => {
    const k = b.dataset.k;
    if (k === 'del') v = v.slice(0, -1); else if (k === 'c') return go('settings'); else if (v.length < 4) v += k;
    if (v.length === 4) {
      if (setting) { S.pin = v; save(); parentOpen = true; return parent(); }
      if (v === S.pin) { parentOpen = true; return parent(); }
      v = ''; updateDots(); pm.textContent = '숫자가 달라요. 잊었다면 기기의 사이트 데이터를 지워야 해요(기록도 지워져요).'; return;
    }
    pm.textContent = '';
    updateDots();
  });
}

// ---------- 시작 ----------
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|claudeusercontent/.test(location.hostname)) {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {});
  // 새 버전이 설치되면 문제 푸는 중이 아닐 때 저절로 새로고침
  let reloaded = false;
  const hadCtl = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadCtl || reloaded) return;
    const doReload = () => { if (reloaded) return; reloaded = true; location.reload(); };
    if (!session) doReload(); else { const t = setInterval(() => { if (!session) { clearInterval(t); doReload(); } }, 1000); }
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {}); });
}
window.__app = { get S() { return S; }, get session() { return session; }, go, E };
go('home');
})();
