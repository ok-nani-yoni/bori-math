/* 캐릭터 그림 (오리지널 SVG): 아기돼지 '콩이', 토끼 '깡총이', 당근, 꾸미기 소품 */
(function (root) {
  'use strict';
  const star = (x, y, r, fill) => {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); }
    return '<path d="' + d + 'z" fill="' + fill + '" stroke="#0002" stroke-width="1" stroke-linejoin="round"/>';
  };
  const heart = (x, y, s, fill) => '<path d="M' + x + ' ' + (y + s * .9) + ' C' + (x - s * 1.4) + ' ' + (y - s * .1) + ' ' + (x - s * .7) + ' ' + (y - s) + ' ' + x + ' ' + (y - s * .35) + ' C' + (x + s * .7) + ' ' + (y - s) + ' ' + (x + s * 1.4) + ' ' + (y - s * .1) + ' ' + x + ' ' + (y + s * .9) + 'z" fill="' + fill + '"/>';
  const carrotPath = (tx, ty, sc, rot) => '<g transform="translate(' + tx + ' ' + ty + ') rotate(' + (rot || 0) + ') scale(' + sc + ')"><path d="M22 8 q-4 -8 -2 -10 q5 2 4 9 q4 -6 8 -4 q-2 5 -8 7z" fill="#5cbf6a"/><path d="M14 10 q10 -6 16 2 q2 6 -4 10 l-18 18 q-4 2 -3 -2z" fill="#ff8a3d" stroke="#d9631a" stroke-width="2" stroke-linejoin="round"/><path d="M14 18 l5 2 M10 25 l4 1.5 M19 13 l4 2" stroke="#d9631a" stroke-width="1.6" stroke-linecap="round"/></g>';
  const bananaPath = (tx, ty, sc, rot) => '<g transform="translate(' + tx + ' ' + ty + ') rotate(' + (rot || 0) + ') scale(' + sc + ')"><path d="M8 10 q-2 18 12 24 q10 4 16 -2 q-14 0 -20 -10 q-4 -6 -3 -13z" fill="#ffd23f" stroke="#d9a400" stroke-width="2" stroke-linejoin="round"/><path d="M8 10 l-1 -5 l4 0 l0 5z" fill="#6b4224"/></g>';

  // 부위: head 머리, face 얼굴, neck 목, back 등(behind=몸 뒤), hand 손에 들기, bg 온천 꾸미기
  const W = {
    // ---------- 머리 ----------
    leaf: '<path d="M60 30 q-4 -20 14 -26 q4 18 -14 26z" fill="#5cbf6a"/><path d="M60 30 q6 -10 12 -22" stroke="#3a8c46" stroke-width="2" fill="none"/>',
    ribbon: '<path d="M80 32 l-15 -11 l0 22z" fill="#ff7eb6"/><path d="M80 32 l15 -11 l0 22z" fill="#ff7eb6"/><circle cx="80" cy="32" r="5" fill="#e84d8a"/>',
    yuzu: '<circle cx="60" cy="22" r="13" fill="#ffd23f" stroke="#e0a800" stroke-width="2"/><circle cx="55" cy="18" r="3.5" fill="#fff8"/><path d="M60 9 q6 -8 14 -5 q-4 7 -14 5z" fill="#5cbf6a"/>',
    flower: '<circle cx="44" cy="40" r="7" fill="#ff8fb1"/><circle cx="58" cy="33" r="7" fill="#ffd23f"/><circle cx="73" cy="32" r="7" fill="#8fd3ff"/><circle cx="87" cy="38" r="7" fill="#ff8fb1"/><circle cx="44" cy="40" r="2.6" fill="#fff6"/><circle cx="58" cy="33" r="2.6" fill="#fff6"/><circle cx="73" cy="32" r="2.6" fill="#fff6"/><circle cx="87" cy="38" r="2.6" fill="#fff6"/>',
    towel: '<rect x="38" y="24" width="50" height="15" rx="7" fill="#ffe3ec" stroke="#f5a3c0" stroke-width="2"/><rect x="44" y="16" width="38" height="12" rx="6" fill="#ffe3ec" stroke="#f5a3c0" stroke-width="2"/><path d="M42 31 h42 M49 21 h28" stroke="#ff7eb6" stroke-width="2.5"/>',
    party: '<path d="M46 38 L64 3 L82 38z" fill="#8fd3ff" stroke="#4aa8d8" stroke-width="2" stroke-linejoin="round"/><path d="M54 22 l18 6 M50 31 l26 6" stroke="#ff8fb1" stroke-width="4"/><circle cx="64" cy="5" r="5" fill="#ffd23f"/>',
    bunny: '<g transform="rotate(-14 52 30)"><ellipse cx="52" cy="14" rx="7" ry="17" fill="#fff" stroke="#e6d6d6" stroke-width="2"/><ellipse cx="52" cy="15" rx="3" ry="11" fill="#ffc2d4"/></g><g transform="rotate(12 76 30)"><ellipse cx="76" cy="14" rx="7" ry="17" fill="#fff" stroke="#e6d6d6" stroke-width="2"/><ellipse cx="76" cy="15" rx="3" ry="11" fill="#ffc2d4"/></g><path d="M38 38 q26 -18 52 0" stroke="#ff7eb6" stroke-width="5" fill="none" stroke-linecap="round"/>',
    straw: '<ellipse cx="64" cy="38" rx="42" ry="9" fill="#e9c46a"/><path d="M40 37 q3 -26 24 -26 q21 0 24 26z" fill="#f4d58d"/><rect x="41" y="29" width="46" height="6" fill="#e8483b"/>',
    bananaHat: carrotPath(40, 2, 1.2, 15),
    chef: '<rect x="44" y="27" width="40" height="11" rx="3" fill="#fff" stroke="#d8d8d8" stroke-width="2"/><circle cx="50" cy="20" r="10" fill="#fff" stroke="#d8d8d8" stroke-width="2"/><circle cx="78" cy="20" r="10" fill="#fff" stroke="#d8d8d8" stroke-width="2"/><circle cx="64" cy="14" r="12" fill="#fff" stroke="#d8d8d8" stroke-width="2"/><rect x="46" y="22" width="36" height="8" fill="#fff"/>',
    frog: '<path d="M38 38 q0 -26 26 -26 q26 0 26 26z" fill="#6cc46c" stroke="#3f9a45" stroke-width="2"/><circle cx="50" cy="13" r="8" fill="#fff" stroke="#3f9a45" stroke-width="2"/><circle cx="78" cy="13" r="8" fill="#fff" stroke="#3f9a45" stroke-width="2"/><circle cx="51" cy="13" r="3.5" fill="#222"/><circle cx="79" cy="13" r="3.5" fill="#222"/><path d="M52 30 q12 7 24 0" stroke="#3f9a45" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    halo: '<ellipse cx="62" cy="14" rx="22" ry="6" fill="none" stroke="#fff3a0" stroke-width="9" opacity=".6"/><ellipse cx="62" cy="14" rx="22" ry="6" fill="none" stroke="#ffd23f" stroke-width="4"/>',
    wizard: '<path d="M42 37 L72 2 L86 37z" fill="#7b5cd6" stroke="#5a3fb0" stroke-width="2" stroke-linejoin="round"/><ellipse cx="64" cy="37" rx="30" ry="6" fill="#6646c2"/>' + star(62, 24, 5, '#ffd23f') + star(73, 14, 3.5, '#ffd23f') + '<circle cx="56" cy="32" r="1.8" fill="#fff"/>',
    axoHat: '<g transform="rotate(-10 50 30)"><ellipse cx="50" cy="10" rx="8" ry="20" fill="#fff" stroke="#ddd" stroke-width="2"/><ellipse cx="50" cy="12" rx="3.5" ry="13" fill="#ffc2d4"/></g><g transform="rotate(10 78 30)"><ellipse cx="78" cy="10" rx="8" ry="20" fill="#fff" stroke="#ddd" stroke-width="2"/><ellipse cx="78" cy="12" rx="3.5" ry="13" fill="#ffc2d4"/></g><path d="M34 42 q0 -24 30 -24 q30 0 30 24z" fill="#fff" stroke="#ddd" stroke-width="2"/><circle cx="52" cy="31" r="2.6" fill="#444"/><circle cx="76" cy="31" r="2.6" fill="#444"/><path d="M61 35 l3 3 l3 -3z" fill="#ff8fb1"/>',
    crown: '<path d="M44 40 l4 -24 l11 13 l7 -17 l7 17 l11 -13 l4 24z" fill="#ffc83d" stroke="#d99a00" stroke-width="2" stroke-linejoin="round"/><circle cx="66" cy="31" r="3.5" fill="#e8483b"/><circle cx="52" cy="34" r="2.5" fill="#4aa8d8"/><circle cx="80" cy="34" r="2.5" fill="#5cbf6a"/>',
    gradcap: '<rect x="48" y="22" width="32" height="13" rx="3" fill="#333"/><path d="M32 20 L64 8 L96 20 L64 31z" fill="#444" stroke="#222" stroke-width="2" stroke-linejoin="round"/><path d="M64 19 L90 24 L90 38" stroke="#ffd23f" stroke-width="2.5" fill="none"/><circle cx="90" cy="39" r="3" fill="#ffd23f"/>',
    // ---------- 얼굴 ----------
    starCheek: star(80, 80, 7, '#ffd23f') + star(92, 70, 4, '#ff8fb1'),
    glasses: '<circle cx="67" cy="60" r="9" fill="#fff4" stroke="#333" stroke-width="3"/><circle cx="46" cy="60" r="9" fill="#fff4" stroke="#333" stroke-width="3"/><path d="M55 60 h3 M76 58 l14 -4" stroke="#333" stroke-width="3" stroke-linecap="round"/>',
    mustache: '<path d="M36 79 q-8 -6 -16 0 q-4 4 -9 1 q4 8 14 4 q7 -2 11 -5 q4 3 11 5 q10 4 14 -4 q-5 3 -9 -1 q-8 -6 -16 0z" fill="#3b2414"/>',
    sunglasses: '<path d="M37 55 h18 v6 q0 9 -9 9 q-9 0 -9 -9z M58 55 h18 v6 q0 9 -9 9 q-9 0 -9 -9z" fill="#222" stroke="#111" stroke-width="2"/><path d="M55 57 h3 M76 56 l14 -4" stroke="#111" stroke-width="3" stroke-linecap="round"/><path d="M41 58 l4 0 M62 58 l4 0" stroke="#fff8" stroke-width="2.5" stroke-linecap="round"/>',
    heartglasses: heart(46, 60, 9, '#ff4d7a') + heart(67, 60, 9, '#ff4d7a') + '<path d="M55 58 h3 M76 57 l14 -4" stroke="#c81e52" stroke-width="3" stroke-linecap="round"/><circle cx="43" cy="57" r="2" fill="#fff9"/><circle cx="64" cy="57" r="2" fill="#fff9"/>',
    mask: '<path d="M32 54 q24 -10 54 0 l1 13 q-27 -7 -56 0z" fill="#3a6cf4" stroke="#2a52c0" stroke-width="2"/><path d="M86 56 l14 -6 M86 62 l14 2" stroke="#3a6cf4" stroke-width="4" stroke-linecap="round"/><ellipse cx="67" cy="60" rx="6" ry="5" fill="#fff"/><circle cx="67" cy="60" r="3.4" fill="#3b2414"/><ellipse cx="46" cy="60" rx="6" ry="5" fill="#fff"/>',
    // ---------- 목 ----------
    bowtie: '<path d="M93 104 l-14 -9 l0 18z" fill="#e8483b"/><path d="M93 104 l14 -9 l0 18z" fill="#e8483b"/><circle cx="93" cy="104" r="4.5" fill="#b8281e"/>',
    bell: '<path d="M70 96 q24 16 52 6" stroke="#e8483b" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="96" cy="111" r="7" fill="#ffd23f" stroke="#d9a400" stroke-width="2"/><path d="M92 113 h8" stroke="#a07000" stroke-width="2"/>',
    scarf: '<path d="M78 92 q22 14 48 4 l2 12 q-28 12 -52 -4z" fill="#e8483b"/><path d="M104 102 l6 26 l10 -3 l-5 -24z" fill="#c9362b"/><path d="M84 99 q20 10 40 2" stroke="#fff6" stroke-width="2" fill="none"/>',
    necklace: (() => { let s = ''; for (let i = 0; i <= 8; i++) { const t = i / 8, x = 74 + t * 44, y = 98 + Math.sin(t * Math.PI) * 12; s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4" fill="#fffaf0" stroke="#d8cbb8" stroke-width="1.2"/>'; } return s; })(),
    medal: '<path d="M86 94 l10 20 l10 -20" stroke="#4aa8d8" stroke-width="6" fill="none"/><circle cx="96" cy="120" r="10" fill="#ffc83d" stroke="#d99a00" stroke-width="2"/>' + star(96, 120, 5.5, '#fff3a0'),
    // ---------- 등 (몸 뒤 또는 등 위) ----------
    backpack: '<rect x="118" y="52" width="42" height="38" rx="10" fill="#ff8a3d" stroke="#d96a1f" stroke-width="2"/><path d="M118 66 h42" stroke="#d96a1f" stroke-width="2"/><rect x="132" y="72" width="14" height="10" rx="3" fill="#ffd23f"/><path d="M118 60 q-14 14 -10 34" stroke="#d96a1f" stroke-width="5" fill="none" stroke-linecap="round"/>',
    cape: '<path d="M94 64 q60 -16 98 12 l4 56 q-26 8 -46 -6 q-30 4 -50 -10z" fill="#e8483b" stroke="#b8281e" stroke-width="2"/>',
    wings: '<g opacity=".95"><ellipse cx="120" cy="34" rx="17" ry="26" fill="#8fd3ff" stroke="#4aa8d8" stroke-width="2" transform="rotate(-25 120 34)"/><ellipse cx="148" cy="32" rx="17" ry="26" fill="#ff8fb1" stroke="#e8609a" stroke-width="2" transform="rotate(20 148 32)"/><circle cx="116" cy="26" r="5" fill="#fff8"/><circle cx="152" cy="24" r="5" fill="#fff8"/><circle cx="124" cy="42" r="3" fill="#ffd23f"/><circle cx="145" cy="40" r="3" fill="#ffd23f"/></g>',
    angel: '<path d="M126 60 q-30 -30 -12 -54 q8 10 18 14 q-4 8 6 12 q-2 8 8 10 q-2 10 -20 18z" fill="#fff" stroke="#cfdbe6" stroke-width="2"/><path d="M146 58 q10 -34 40 -44 q0 12 -6 20 q8 2 4 12 q6 4 -2 12 q-10 10 -36 0z" fill="#fff" stroke="#cfdbe6" stroke-width="2"/>',
    rainbowCape: '<path d="M94 64 q60 -16 98 12 l4 56 q-26 8 -46 -6 q-30 4 -50 -10z" fill="#ff5c5c"/><path d="M98 72 q56 -14 92 10 l2 14 q-46 -20 -92 -10z" fill="#ffb03b"/><path d="M98 86 q54 -10 94 12 l1 14 q-48 -18 -95 -12z" fill="#ffe14d"/><path d="M98 100 q52 -6 96 14 l1 14 q-50 -14 -97 -14z" fill="#6cc46c"/><path d="M102 114 q50 -2 92 16 q-26 8 -44 -6 q-24 2 -48 -10z" fill="#5aa9ff"/>',
    // ---------- 손에 들기 ----------
    pencil: '<g transform="rotate(-35 34 126)"><rect x="28" y="104" width="12" height="40" rx="2" fill="#ffd23f" stroke="#d9a400" stroke-width="2"/><rect x="28" y="98" width="12" height="9" rx="2" fill="#ff8fb1"/><path d="M28 144 l6 12 l6 -12z" fill="#f4d3a1"/><path d="M32.5 152 l1.5 4 l1.5 -4z" fill="#333"/></g>',
    balloon: '<path d="M104 118 q30 -30 60 -82" stroke="#888" stroke-width="1.5" fill="none"/><ellipse cx="168" cy="22" rx="14" ry="17" fill="#ff5c8a"/><ellipse cx="163" cy="16" rx="4" ry="6" fill="#fff6"/><path d="M165 38 l3 4 l3 -4z" fill="#ff5c8a"/>',
    iceCream: '<path d="M30 112 L40 142 L50 112z" fill="#e0a96d" stroke="#b9824a" stroke-width="2" stroke-linejoin="round"/><circle cx="40" cy="108" r="10" fill="#ffb3c7"/><circle cx="40" cy="96" r="8" fill="#8fd3ff"/><circle cx="43" cy="88" r="3" fill="#e8483b"/>',
    wand: '<path d="M34 146 L16 108" stroke="#7b5cd6" stroke-width="5" stroke-linecap="round"/>' + star(14, 102, 10, '#ffd23f') + '<circle cx="28" cy="96" r="2" fill="#fff"/><circle cx="6" cy="116" r="2" fill="#fff"/>',
    bananaBunch: '<g filter="drop-shadow(0 0 3px #ffd23f)">' + carrotPath(4, 104, 1.1, -10) + carrotPath(14, 102, 1.1, 5) + carrotPath(24, 106, 1.05, 20) + '</g><path d="M18 132 q10 6 22 0" stroke="#ffd23f" stroke-width="4" fill="none" stroke-linecap="round"/>'
  };
  const BACK_BEHIND = { cape: 1, wings: 1, angel: 1, rainbowCape: 1, balloon: 0 };

  // ---------- 온천 꾸미기 (홈 화면 배경 소품) ----------
  const P = {
    duck: { pos: 'left:4%;bottom:6px;width:16%', vb: '0 0 60 50', svg: '<ellipse cx="30" cy="36" rx="24" ry="12" fill="#ffd23f"/><circle cx="40" cy="20" r="11" fill="#ffd23f"/><path d="M50 20 l9 2 l-9 4z" fill="#ff8a3d"/><circle cx="43" cy="17" r="2" fill="#222"/><path d="M14 32 q10 -8 20 0" stroke="#e6b800" stroke-width="2" fill="none"/>' },
    yuzuBath: { pos: 'left:28%;bottom:2px;width:44%', vb: '0 0 160 44', svg: '<path d="M0 40 q80 -14 160 0 v4 h-160z" fill="#a9744a"/>' + [14, 46, 80, 114, 146].map((x, i) => '<path d="M' + x + ' 30 q-6 -12 -10 -18 M' + x + ' 30 q0 -14 2 -22 M' + x + ' 30 q6 -12 12 -16" stroke="#4caf50" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M' + (x - 8) + ' 32 q8 -6 16 0 l-6 10 q-2 3 -4 0z" fill="#ff8a3d" stroke="#d9631a" stroke-width="1.5"/>').join('') },
    lantern: { pos: 'right:6%;top:4px;width:13%', vb: '0 0 40 70', svg: '<path d="M20 0 v10" stroke="#555" stroke-width="2"/><rect x="12" y="8" width="16" height="5" rx="2" fill="#333"/><ellipse cx="20" cy="34" rx="16" ry="21" fill="#ff6b4a"/><path d="M8 26 h24 M6 34 h28 M8 42 h24" stroke="#d94a2b" stroke-width="2"/><rect x="12" y="54" width="16" height="5" rx="2" fill="#333"/><path d="M20 59 v8" stroke="#ffd23f" stroke-width="3"/>' },
    flowerPot: { pos: 'right:3%;bottom:30px;width:14%', vb: '0 0 50 60', svg: '<path d="M12 40 h26 l-4 18 h-18z" fill="#d9774a"/><path d="M25 40 v-18" stroke="#3a8c46" stroke-width="3"/><circle cx="25" cy="16" r="6" fill="#ffd23f"/>' + [0, 1, 2, 3, 4].map(i => { const a = i * 1.2566; return '<circle cx="' + (25 + Math.cos(a) * 8).toFixed(1) + '" cy="' + (16 + Math.sin(a) * 8).toFixed(1) + '" r="5" fill="#ff8fb1"/>'; }).join('') + '<circle cx="25" cy="16" r="5" fill="#ffd23f"/>' },
    snowman: { pos: 'right:2%;bottom:24px;width:17%', vb: '0 0 60 80', svg: '<circle cx="30" cy="58" r="20" fill="#fff" stroke="#cfe3ea" stroke-width="2"/><circle cx="30" cy="28" r="14" fill="#fff" stroke="#cfe3ea" stroke-width="2"/><circle cx="25" cy="25" r="2" fill="#222"/><circle cx="35" cy="25" r="2" fill="#222"/><path d="M30 29 l9 3 l-9 2z" fill="#ff8a3d"/><path d="M18 38 q12 6 24 0" stroke="#e8483b" stroke-width="5" fill="none"/><rect x="20" y="8" width="20" height="8" fill="#333"/><rect x="16" y="15" width="28" height="3" fill="#333"/>' },
    moon: { pos: 'left:5%;top:6px;width:14%', vb: '0 0 50 50', svg: '<circle cx="25" cy="25" r="20" fill="#fff3a0"/><circle cx="34" cy="18" r="17" fill="var(--bg)"/>' + star(10, 8, 3, '#ffd23f') + star(44, 40, 2.5, '#ffd23f') },
    rainbow: { pos: 'left:8%;right:8%;top:-10px;width:84%', vb: '0 0 200 80', svg: ['#ff5c5c', '#ffb03b', '#ffe14d', '#6cc46c', '#5aa9ff', '#9b7bff'].map((c, i) => '<path d="M' + (10 + i * 8) + ' 80 A' + (90 - i * 8) + ' ' + (70 - i * 8) + ' 0 0 1 ' + (190 - i * 8) + ' 80" stroke="' + c + '" stroke-width="8" fill="none" opacity=".75"/>').join('') },
    fireworks: { pos: 'left:20%;right:20%;top:0;width:60%', vb: '0 0 160 60', svg: [[30, 28, '#ff5c8a'], [80, 18, '#ffd23f'], [130, 30, '#8fd3ff']].map(([x, y, c]) => { let s = ''; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; s += '<path d="M' + (x + Math.cos(a) * 5).toFixed(1) + ' ' + (y + Math.sin(a) * 5).toFixed(1) + ' L' + (x + Math.cos(a) * 16).toFixed(1) + ' ' + (y + Math.sin(a) * 16).toFixed(1) + '" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>'; } return s + '<circle cx="' + x + '" cy="' + y + '" r="3" fill="' + c + '"/>'; }).join('') }
  };
  function prop(id, inline) {
    const p = P[id]; if (!p) return '';
    return '<svg viewBox="' + p.vb + '" class="prop' + (inline ? ' inline' : '') + '" style="' + (inline ? '' : p.pos) + '" aria-hidden="true">' + p.svg + '</svg>';
  }
  function props(wear) { return wear && wear.bg ? '<div class="props">' + prop(wear.bg) + '</div>' : ''; }

  function capy(opts) {
    opts = opts || {};
    let wear = opts.wear || {};
    if (typeof wear === 'string') wear = wear ? { head: wear } : {};
    if (opts.hat) wear = { head: opts.hat }; // 예전 방식
    const g = slot => (wear[slot] && W[wear[slot]] ? '<g class="w-' + slot + '">' + W[wear[slot]] + '</g>' : '');
    const behind = wear.back && BACK_BEHIND[wear.back] ? g('back') : '';
    const onBack = wear.back && !BACK_BEHIND[wear.back] ? g('back') : '';
    const happy = opts.mood === 'happy';
    const eye = (x) => happy
      ? '<path d="M' + (x - 5) + ' 60 q5 -6 10 0" stroke="#4a2530" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
      : '<circle cx="' + x + '" cy="59" r="4.6" fill="#4a2530"/><circle cx="' + (x + 1.6) + '" cy="57.4" r="1.6" fill="#fff"/>';
    return '<svg viewBox="' + (opts.view || '0 -12 200 172') + '" role="img" aria-label="아기돼지 콩이" class="capy">' +
      '<ellipse cx="108" cy="150" rx="70" ry="8" fill="#0002"/>' + behind +
      '<rect x="62" y="118" width="20" height="30" rx="9" fill="#f59ab4"/><rect x="134" y="118" width="20" height="30" rx="9" fill="#f59ab4"/>' +
      '<path d="M176 92 q14 -4 10 -14 q-4 -8 -10 -2 q-4 6 4 8 q10 0 12 -10" stroke="#f59ab4" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="114" cy="100" rx="66" ry="44" fill="#ffc0d0"/>' +
      '<path d="M124 72 q28 -6 46 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>' +
      '<rect x="84" y="122" width="20" height="28" rx="9" fill="#ffadc3"/><rect x="152" y="120" width="18" height="28" rx="9" fill="#ffadc3"/>' +
      '<rect x="84" y="142" width="20" height="8" rx="3" fill="#d97a96"/><rect x="152" y="140" width="18" height="8" rx="3" fill="#d97a96"/>' + onBack +
      '<path d="M30 44 L22 12 L56 30z" fill="#ff9fba" stroke="#f07fa0" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M78 28 L104 10 L98 46z" fill="#ff9fba" stroke="#f07fa0" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="60" cy="68" r="42" fill="#ffc8d6"/>' +
      '<path d="M33 22 L36 36 L48 32z M88 22 L94 36 L84 38z" fill="#ff7fa3" opacity=".6"/>' +
      eye(46) + eye(70) +
      '<ellipse cx="58" cy="82" rx="18" ry="12.5" fill="#ff9fba" stroke="#f07fa0" stroke-width="2"/>' +
      '<ellipse cx="52" cy="82" rx="3.2" ry="4.6" fill="#c2577a"/><ellipse cx="64" cy="82" rx="3.2" ry="4.6" fill="#c2577a"/>' +
      '<path d="M50 99 q8 ' + (happy ? '8' : '5') + ' 16 0" stroke="#4a2530" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="30" cy="80" rx="7" ry="4.5" fill="#ff7fa3" opacity=".45"/><ellipse cx="88" cy="78" rx="7" ry="4.5" fill="#ff7fa3" opacity=".45"/>' +
      g('neck') + g('face') + g('head') + g('hand') + '</svg>';
  }
  function axo(opts) {
    opts = opts || {};
    return '<svg viewBox="0 -8 130 118" role="img" aria-label="토끼 깡총이" class="axo">' +
      '<g transform="rotate(-8 50 30)"><ellipse cx="50" cy="20" rx="9" ry="24" fill="#fff" stroke="#e2d8d8" stroke-width="2"/><ellipse cx="50" cy="22" rx="4" ry="16" fill="#ffc2d4"/></g>' +
      '<g transform="rotate(12 76 30)"><ellipse cx="76" cy="20" rx="9" ry="24" fill="#fff" stroke="#e2d8d8" stroke-width="2"/><ellipse cx="76" cy="22" rx="4" ry="16" fill="#ffc2d4"/></g>' +
      '<ellipse cx="66" cy="90" rx="26" ry="17" fill="#fff" stroke="#e2d8d8" stroke-width="2"/><circle cx="92" cy="94" r="7" fill="#fff" stroke="#e2d8d8" stroke-width="2"/>' +
      '<circle cx="62" cy="58" r="28" fill="#fff" stroke="#e2d8d8" stroke-width="2"/>' +
      '<circle cx="51" cy="55" r="4.2" fill="#3b2232"/><circle cx="73" cy="55" r="4.2" fill="#3b2232"/>' +
      '<circle cx="52.4" cy="53.6" r="1.5" fill="#fff"/><circle cx="74.4" cy="53.6" r="1.5" fill="#fff"/>' +
      '<path d="M59 63 l3 3 l3 -3z" fill="#ff8fb1"/><path d="M62 66 v3 M62 69 q-4 4 -7 1 M62 69 q4 4 7 1" stroke="#3b2232" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="44" cy="65" rx="5" ry="3" fill="#ff9fba" opacity=".6"/><ellipse cx="80" cy="65" rx="5" ry="3" fill="#ff9fba" opacity=".6"/>' +
      (opts.cheer ? '<path d="M86 84 l14 -16" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M86 84 l14 -16" stroke="#e2d8d8" stroke-width="1" fill="none"/>' + carrotPath(96, 40, .75, 40) : '<ellipse cx="84" cy="96" rx="7" ry="5" fill="#fff" stroke="#e2d8d8" stroke-width="2"/>') +
      '<ellipse cx="48" cy="100" rx="8" ry="5" fill="#fff" stroke="#e2d8d8" stroke-width="2"/></svg>';
  }
  function banana(size) {
    size = size || 22;
    return '<svg viewBox="4.5 0 30 46" width="' + size + '" height="' + size + '" aria-hidden="true" class="ban">' + carrotPath(2, 4, 1, 0) + '</svg>';
  }
  // 가격: 하루 약 15당근. 싼 것은 바로, 비싼 것은 몇 주 모아야 살 수 있게.
  // need: 바나나 말고 조건으로 여는 특별 아이템 (streak=가장 긴 연속 학습일, mastered=익힌 단계 수)
  const SLOTS = [['head', '머리'], ['face', '얼굴'], ['neck', '목'], ['back', '등'], ['hand', '손'], ['bg', '마당']];
  const SHOP = [
    { id: 'leaf', slot: 'head', name: '새싹 머리핀', price: 10 },
    { id: 'starCheek', slot: 'face', name: '반짝 별 스티커', price: 12 },
    { id: 'ribbon', slot: 'head', name: '분홍 리본', price: 15 },
    { id: 'pencil', slot: 'hand', name: '연필', price: 18 },
    { id: 'duck', slot: 'bg', name: '노란 병아리', price: 20 },
    { id: 'bowtie', slot: 'neck', name: '나비넥타이', price: 20 },
    { id: 'yuzu', slot: 'head', name: '귤 머리핀', price: 25 },
    { id: 'glasses', slot: 'face', name: '동그란 안경', price: 25 },
    { id: 'flower', slot: 'head', name: '꽃 화관', price: 30 },
    { id: 'bell', slot: 'neck', name: '방울 목걸이', price: 30 },
    { id: 'towel', slot: 'head', name: '꽃무늬 머릿수건', price: 35 },
    { id: 'yuzuBath', slot: 'bg', name: '당근 밭', price: 35 },
    { id: 'balloon', slot: 'hand', name: '분홍 풍선', price: 35 },
    { id: 'mustache', slot: 'face', name: '멋쟁이 콧수염', price: 40 },
    { id: 'party', slot: 'head', name: '고깔모자', price: 40 },
    { id: 'scarf', slot: 'neck', name: '빨간 목도리', price: 45 },
    { id: 'iceCream', slot: 'hand', name: '아이스크림', price: 45 },
    { id: 'sunglasses', slot: 'face', name: '선글라스', price: 50 },
    { id: 'bunny', slot: 'head', name: '토끼 귀 머리띠', price: 50 },
    { id: 'backpack', slot: 'back', name: '책가방', price: 55 },
    { id: 'flowerPot', slot: 'bg', name: '꽃 화분', price: 55 },
    { id: 'straw', slot: 'head', name: '밀짚모자', price: 60 },
    { id: 'necklace', slot: 'neck', name: '진주 목걸이', price: 65 },
    { id: 'lantern', slot: 'bg', name: '빨간 등불', price: 70 },
    { id: 'heartglasses', slot: 'face', name: '하트 안경', price: 75 },
    { id: 'bananaHat', slot: 'head', name: '당근 모자', price: 80 },
    { id: 'chef', slot: 'head', name: '요리사 모자', price: 85 },
    { id: 'snowman', slot: 'bg', name: '눈사람', price: 90 },
    { id: 'frog', slot: 'head', name: '개구리 모자', price: 95 },
    { id: 'cape', slot: 'back', name: '빨간 망토', price: 100 },
    { id: 'mask', slot: 'face', name: '히어로 가면', price: 110 },
    { id: 'moon', slot: 'bg', name: '초승달과 별', price: 120 },
    { id: 'wand', slot: 'hand', name: '요술봉', price: 130 },
    { id: 'halo', slot: 'head', name: '천사 링', price: 140 },
    { id: 'wings', slot: 'back', name: '나비 날개', price: 150 },
    { id: 'wizard', slot: 'head', name: '마법사 모자', price: 170 },
    { id: 'rainbow', slot: 'bg', name: '무지개', price: 200 },
    { id: 'axoHat', slot: 'head', name: '깡총이 모자', price: 220 },
    { id: 'angel', slot: 'back', name: '천사 날개', price: 250 },
    { id: 'fireworks', slot: 'bg', name: '불꽃놀이', price: 280 },
    { id: 'crown', slot: 'head', name: '반짝 왕관', price: 300 },
    { id: 'bananaBunch', slot: 'hand', name: '황금 당근 다발', price: 400 },
    { id: 'medal', slot: 'neck', name: '금메달', price: 0, need: { streak: 7 }, hint: '7일 연속 공부하면 받아요' },
    { id: 'gradcap', slot: 'head', name: '학사모', price: 0, need: { mastered: 5 }, hint: '단계를 5개 익히면 받아요' },
    { id: 'rainbowCape', slot: 'back', name: '무지개 망토', price: 0, need: { streak: 14 }, hint: '14일 연속 공부하면 받아요' }
  ];
  function rarity(it) { return it.need ? ['special', '특별'] : it.price >= 140 ? ['legend', '전설'] : it.price >= 50 ? ['rare', '희귀'] : ['common', '보통']; }
  const VIEW = { head: '4 -12 130 114', face: '2 30 110 88', neck: '40 50 130 104' };
  root.Art = { VIEW, capy, axo, banana, prop, props, SHOP, SLOTS, rarity };
})(this);
