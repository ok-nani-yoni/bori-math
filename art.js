/* 캐릭터 그림 (오리지널 SVG): 카피바라 '보리', 우파루파 '몽글이', 바나나, 꾸미기 소품 */
(function (root) {
  'use strict';
  const star = (x, y, r, fill) => {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); }
    return '<path d="' + d + 'z" fill="' + fill + '" stroke="#0002" stroke-width="1" stroke-linejoin="round"/>';
  };
  const heart = (x, y, s, fill) => '<path d="M' + x + ' ' + (y + s * .9) + ' C' + (x - s * 1.4) + ' ' + (y - s * .1) + ' ' + (x - s * .7) + ' ' + (y - s) + ' ' + x + ' ' + (y - s * .35) + ' C' + (x + s * .7) + ' ' + (y - s) + ' ' + (x + s * 1.4) + ' ' + (y - s * .1) + ' ' + x + ' ' + (y + s * .9) + 'z" fill="' + fill + '"/>';
  const bananaPath = (tx, ty, sc, rot) => '<g transform="translate(' + tx + ' ' + ty + ') rotate(' + (rot || 0) + ') scale(' + sc + ')"><path d="M8 10 q-2 18 12 24 q10 4 16 -2 q-14 0 -20 -10 q-4 -6 -3 -13z" fill="#ffd23f" stroke="#d9a400" stroke-width="2" stroke-linejoin="round"/><path d="M8 10 l-1 -5 l4 0 l0 5z" fill="#6b4224"/></g>';
  const strawberry = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + '<path d="M0 -12 C-10 -16 -17 -8 -15 0 C-13 9 -5 15 0 18 C5 15 13 9 15 0 C17 -8 10 -16 0 -12 Z" fill="#ff5c6c" stroke="#d63a4c" stroke-width="1.8" stroke-linejoin="round"/>' + '<path d="M-10 -13 L0 -7 L10 -13 L5 -18 L0 -11 L-5 -18 Z" fill="#5cbf6a" stroke="#3a8c46" stroke-width="1.4" stroke-linejoin="round"/>' + '<circle cx="-5" cy="1" r="1.4" fill="#ffe27a"/><circle cx="4" cy="4" r="1.4" fill="#ffe27a"/><circle cx="0" cy="10" r="1.4" fill="#ffe27a"/><circle cx="6" cy="-3" r="1.3" fill="#ffe27a"/><circle cx="-7" cy="-4" r="1.2" fill="#ffe27a"/>' + '</g>';

  // 부위: head 머리, face 얼굴, neck 목, back 등(날개·망토처럼 몸 양옆으로 보이는 소품), hand 손에 들기, bg 온천 꾸미기
  const W = {
    // ---------- 머리 ----------
    leaf: '<path d="M60 30 q-4 -20 14 -26 q4 18 -14 26z" fill="#5cbf6a"/><path d="M60 30 q6 -10 12 -22" stroke="#3a8c46" stroke-width="2" fill="none"/>',
    ribbon: '<path d="M80 32 l-15 -11 l0 22z" fill="#ff7eb6"/><path d="M80 32 l15 -11 l0 22z" fill="#ff7eb6"/><circle cx="80" cy="32" r="5" fill="#e84d8a"/>',
    yuzu: '<circle cx="60" cy="22" r="13" fill="#ffd23f" stroke="#e0a800" stroke-width="2"/><circle cx="55" cy="18" r="3.5" fill="#fff8"/><path d="M60 9 q6 -8 14 -5 q-4 7 -14 5z" fill="#5cbf6a"/>',
    flower: '<circle cx="44" cy="40" r="7" fill="#ff8fb1"/><circle cx="58" cy="33" r="7" fill="#ffd23f"/><circle cx="73" cy="32" r="7" fill="#8fd3ff"/><circle cx="87" cy="38" r="7" fill="#ff8fb1"/><circle cx="44" cy="40" r="2.6" fill="#fff6"/><circle cx="58" cy="33" r="2.6" fill="#fff6"/><circle cx="73" cy="32" r="2.6" fill="#fff6"/><circle cx="87" cy="38" r="2.6" fill="#fff6"/>',
    towel: '<rect x="38" y="24" width="50" height="15" rx="7" fill="#fff" stroke="#cfe3ea" stroke-width="2"/><rect x="44" y="16" width="38" height="12" rx="6" fill="#fff" stroke="#cfe3ea" stroke-width="2"/><path d="M42 31 h42 M49 21 h28" stroke="#8fd3ff" stroke-width="2.5"/>',
    party: '<path d="M46 38 L64 3 L82 38z" fill="#8fd3ff" stroke="#4aa8d8" stroke-width="2" stroke-linejoin="round"/><path d="M54 22 l18 6 M50 31 l26 6" stroke="#ff8fb1" stroke-width="4"/><circle cx="64" cy="5" r="5" fill="#ffd23f"/>',
    bunny: '<g transform="rotate(-14 52 30)"><ellipse cx="52" cy="14" rx="7" ry="17" fill="#fff" stroke="#e6d6d6" stroke-width="2"/><ellipse cx="52" cy="15" rx="3" ry="11" fill="#ffc2d4"/></g><g transform="rotate(12 76 30)"><ellipse cx="76" cy="14" rx="7" ry="17" fill="#fff" stroke="#e6d6d6" stroke-width="2"/><ellipse cx="76" cy="15" rx="3" ry="11" fill="#ffc2d4"/></g><path d="M38 38 q26 -18 52 0" stroke="#ff7eb6" stroke-width="5" fill="none" stroke-linecap="round"/>',
    straw: '<ellipse cx="64" cy="38" rx="42" ry="9" fill="#e9c46a"/><path d="M40 37 q3 -26 24 -26 q21 0 24 26z" fill="#f4d58d"/><rect x="41" y="29" width="46" height="6" fill="#e8483b"/>',
    bananaHat: bananaPath(36, 0, 1.25, 10),
    chef: '<rect x="44" y="27" width="40" height="11" rx="3" fill="#fff" stroke="#d8d8d8" stroke-width="2"/><circle cx="50" cy="20" r="10" fill="#fff" stroke="#d8d8d8" stroke-width="2"/><circle cx="78" cy="20" r="10" fill="#fff" stroke="#d8d8d8" stroke-width="2"/><circle cx="64" cy="14" r="12" fill="#fff" stroke="#d8d8d8" stroke-width="2"/><rect x="46" y="22" width="36" height="8" fill="#fff"/>',
    frog: '<path d="M38 38 q0 -26 26 -26 q26 0 26 26z" fill="#6cc46c" stroke="#3f9a45" stroke-width="2"/><circle cx="50" cy="13" r="8" fill="#fff" stroke="#3f9a45" stroke-width="2"/><circle cx="78" cy="13" r="8" fill="#fff" stroke="#3f9a45" stroke-width="2"/><circle cx="51" cy="13" r="3.5" fill="#222"/><circle cx="79" cy="13" r="3.5" fill="#222"/><path d="M52 30 q12 7 24 0" stroke="#3f9a45" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    halo: '<ellipse cx="62" cy="14" rx="22" ry="6" fill="none" stroke="#fff3a0" stroke-width="9" opacity=".6"/><ellipse cx="62" cy="14" rx="22" ry="6" fill="none" stroke="#ffd23f" stroke-width="4"/>',
    wizard: '<path d="M42 37 L72 2 L86 37z" fill="#7b5cd6" stroke="#5a3fb0" stroke-width="2" stroke-linejoin="round"/><ellipse cx="64" cy="37" rx="30" ry="6" fill="#6646c2"/>' + star(62, 24, 5, '#ffd23f') + star(73, 14, 3.5, '#ffd23f') + '<circle cx="56" cy="32" r="1.8" fill="#fff"/>',
    axoHat: '<path d="M40 38 q0 -26 24 -26 q24 0 24 26z" fill="#fbbfd4" stroke="#f29bbd" stroke-width="2"/><path d="M40 30 l-12 -8 M40 36 l-14 -2 M88 30 l12 -8 M88 36 l14 -2" stroke="#e8609a" stroke-width="5" stroke-linecap="round"/><circle cx="56" cy="26" r="3" fill="#3b2232"/><circle cx="72" cy="26" r="3" fill="#3b2232"/><path d="M60 32 q4 3 8 0" stroke="#3b2232" stroke-width="2" fill="none" stroke-linecap="round"/>',
    crown: '<path d="M44 40 l4 -24 l11 13 l7 -17 l7 17 l11 -13 l4 24z" fill="#ffc83d" stroke="#d99a00" stroke-width="2" stroke-linejoin="round"/><circle cx="66" cy="31" r="3.5" fill="#e8483b"/><circle cx="52" cy="34" r="2.5" fill="#4aa8d8"/><circle cx="80" cy="34" r="2.5" fill="#5cbf6a"/>',
    gradcap: '<rect x="48" y="22" width="32" height="13" rx="3" fill="#333"/><path d="M32 20 L64 8 L96 20 L64 31z" fill="#444" stroke="#222" stroke-width="2" stroke-linejoin="round"/><path d="M64 19 L90 24 L90 38" stroke="#ffd23f" stroke-width="2.5" fill="none"/><circle cx="90" cy="39" r="3" fill="#ffd23f"/>',
    // ---------- 얼굴 ----------
    starCheek: star(36, 108, 9, '#ffd23f') + star(50, 122, 5, '#ff8fb1') + star(164, 108, 9, '#ffd23f') + star(150, 122, 5, '#ff8fb1'),
    glasses: '<circle cx="52" cy="82" r="15" fill="#ffffff44" stroke="#333" stroke-width="3"/><circle cx="148" cy="82" r="15" fill="#ffffff44" stroke="#333" stroke-width="3"/><path d="M67 78 Q100 62 133 78" stroke="#333" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M37 79 L21 64 M163 79 L179 64" stroke="#333" stroke-width="3" stroke-linecap="round"/>',
    mustache: '<path d="M100 101 C92 91 78 89 68 95 C60 100 52 101 45 98 C47 110 60 116 72 111 C82 107 92 105 100 110 C108 105 118 107 128 111 C140 116 153 110 155 98 C148 101 140 100 132 95 C122 89 108 91 100 101 Z" fill="#3b2414"/>',
    sunglasses: '<rect x="35" y="67" width="33" height="30" rx="7" fill="#222" stroke="#111" stroke-width="2"/><rect x="132" y="67" width="33" height="30" rx="7" fill="#222" stroke="#111" stroke-width="2"/><path d="M68 74 Q100 62 132 74" stroke="#111" stroke-width="3" fill="none"/><path d="M40 72 q5 -3 11 -3 M137 72 q5 -3 11 -3" stroke="#fff8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M35 73 L20 58 M165 73 L180 58" stroke="#111" stroke-width="3" stroke-linecap="round"/>',
    heartglasses: heart(52, 84, 14, '#ff4d7a') + heart(148, 84, 14, '#ff4d7a') + '<path d="M65 77 Q100 64 135 77" stroke="#c81e52" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M38 78 L22 63 M162 78 L178 63" stroke="#c81e52" stroke-width="3" stroke-linecap="round"/><circle cx="47" cy="80" r="3" fill="#fff9"/><circle cx="143" cy="80" r="3" fill="#fff9"/>',
    mask: '<path d="M16 68 Q100 42 184 68 L186 94 Q100 72 14 94 Z" fill="#3a6cf4" stroke="#2a52c0" stroke-width="2"/><ellipse cx="52" cy="80" rx="12" ry="9" fill="#fff"/><circle cx="52" cy="80" r="5.5" fill="#3b2414"/><ellipse cx="148" cy="80" rx="12" ry="9" fill="#fff"/><circle cx="148" cy="80" r="5.5" fill="#3b2414"/><path d="M184 76 l16 -10 M16 76 l-16 -10" stroke="#3a6cf4" stroke-width="5" stroke-linecap="round"/>',
    // ---------- 목 ----------
    bowtie: '<path d="M100 156 l-22 -14 l0 28z" fill="#e8483b"/><path d="M100 156 l22 -14 l0 28z" fill="#e8483b"/><circle cx="100" cy="156" r="6.5" fill="#b8281e"/>',
    bell: '<path d="M44 146 q56 26 112 -4" stroke="#e8483b" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="100" cy="168" r="10" fill="#ffd23f" stroke="#d9a400" stroke-width="2"/><path d="M94 171 h12" stroke="#a07000" stroke-width="2.2"/><circle cx="96" cy="164" r="2.4" fill="#fff8"/>',
    scarf: '<path d="M42 140 q58 30 116 0 q2 10 2 17 q-60 28 -120 -2z" fill="#e8483b"/><path d="M134 158 l9 42 l17 -5 l-8 -40z" fill="#c9362b"/><path d="M50 152 q50 22 100 0" stroke="#fff5" stroke-width="2.5" fill="none"/>',
    necklace: (() => { let s = ''; for (let i = 0; i <= 10; i++) { const t = i / 10, x = 48 + t * 104, y = 146 + Math.sin(t * Math.PI) * 26; s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5" fill="#fffaf0" stroke="#d8cbb8" stroke-width="1.3"/>'; } return s; })(),
    medal: '<path d="M84 148 l16 30 l16 -30" stroke="#4aa8d8" stroke-width="8" fill="none"/><circle cx="100" cy="190" r="13" fill="#ffc83d" stroke="#d99a00" stroke-width="2"/>' + star(100, 190, 7, '#fff3a0'),
    // ---------- 등 (몸 뒤 또는 등 위) ----------
    backpack: '<path d="M66 150 q34 26 34 74" stroke="#d96a1f" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="146" y="150" width="52" height="58" rx="14" fill="#ff8a3d" stroke="#d96a1f" stroke-width="2"/><path d="M146 170 h52" stroke="#d96a1f" stroke-width="2"/><rect x="162" y="178" width="18" height="13" rx="3" fill="#ffd23f"/>',
    cape: '<path d="M58 146 q-42 18 -50 68 q-5 44 8 74 q24 6 38 -8 q-16 -70 12 -134z" fill="#e8483b" stroke="#b8281e" stroke-width="2"/><path d="M142 146 q42 18 50 68 q5 44 -8 74 q-24 6 -38 -8 q16 -70 -12 -134z" fill="#e8483b" stroke="#b8281e" stroke-width="2"/><path d="M54 152 q46 20 92 0 l3 13 q-49 21 -98 0z" fill="#c9362b"/>',
    wings: '<g opacity=".96"><ellipse cx="24" cy="124" rx="26" ry="30" fill="#8fd3ff" stroke="#4aa8d8" stroke-width="2" transform="rotate(-20 24 124)"/><ellipse cx="32" cy="180" rx="19" ry="23" fill="#bfe9ff" stroke="#4aa8d8" stroke-width="2" transform="rotate(12 32 180)"/><ellipse cx="176" cy="124" rx="26" ry="30" fill="#ff8fb1" stroke="#e8609a" stroke-width="2" transform="rotate(20 176 124)"/><ellipse cx="168" cy="180" rx="19" ry="23" fill="#ffc2d4" stroke="#e8609a" stroke-width="2" transform="rotate(-12 168 180)"/><ellipse cx="20" cy="116" rx="7" ry="9" fill="#fff6" transform="rotate(-20 20 116)"/><ellipse cx="180" cy="116" rx="7" ry="9" fill="#fff6" transform="rotate(20 180 116)"/></g>',
    angel: '<path d="M58 148 q-44 -14 -52 -52 q14 8 22 4 q-4 -14 4 -20 q6 12 14 12 q-4 12 6 14 q2 12 -2 18z" fill="#fff" stroke="#cfdbe6" stroke-width="2"/><path d="M142 148 q44 -14 52 -52 q-14 8 -22 4 q4 -14 -4 -20 q-6 12 -14 12 q4 12 -6 14 q-2 12 2 18z" fill="#fff" stroke="#cfdbe6" stroke-width="2"/>',
    rainbowCape: '<path d="M58 146 q-42 18 -50 68 q-5 44 8 74 q24 6 38 -8 q-16 -70 12 -134z" fill="#ff5c5c"/><path d="M62 152 q-32 20 -38 62 q-4 40 7 68 q10 2 17 -4 q-14 -66 14 -126z" fill="#ffb03b"/><path d="M66 160 q-24 20 -29 54 q-3 34 5 58 q7 2 11 -2 q-12 -58 13 -110z" fill="#ffe14d"/><path d="M142 146 q42 18 50 68 q5 44 -8 74 q-24 6 -38 -8 q16 -70 -12 -134z" fill="#6cc46c"/><path d="M138 152 q32 20 38 62 q4 40 -7 68 q-10 2 -17 -4 q14 -66 -14 -126z" fill="#5aa9ff"/><path d="M134 160 q24 20 29 54 q3 34 -5 58 q-7 2 -11 -2 q12 -58 -13 -110z" fill="#9b7bff"/>',
    // ---------- 손에 들기 ----------
    pencil: '<g transform="rotate(-35 34 126)"><rect x="28" y="104" width="12" height="40" rx="2" fill="#ffd23f" stroke="#d9a400" stroke-width="2"/><rect x="28" y="98" width="12" height="9" rx="2" fill="#ff8fb1"/><path d="M28 144 l6 12 l6 -12z" fill="#f4d3a1"/><path d="M32.5 152 l1.5 4 l1.5 -4z" fill="#333"/></g>',
    balloon: '<path d="M100 124 Q134 96 152 -8" stroke="#888" stroke-width="1.6" fill="none"/><ellipse cx="152" cy="-22" rx="14" ry="17" fill="#ff5c8a"/><ellipse cx="147" cy="-28" rx="4.5" ry="6.5" fill="#fff6"/><path d="M149 -6 l3 5 l3 -5z" fill="#ff5c8a"/>',
    iceCream: '<path d="M30 112 L40 142 L50 112z" fill="#e0a96d" stroke="#b9824a" stroke-width="2" stroke-linejoin="round"/><circle cx="40" cy="108" r="10" fill="#ffb3c7"/><circle cx="40" cy="96" r="8" fill="#8fd3ff"/><circle cx="43" cy="88" r="3" fill="#e8483b"/>',
    wand: '<path d="M34 146 L16 108" stroke="#7b5cd6" stroke-width="5" stroke-linecap="round"/>' + star(14, 102, 10, '#ffd23f') + '<circle cx="28" cy="96" r="2" fill="#fff"/><circle cx="6" cy="116" r="2" fill="#fff"/>',
    bananaBunch: bananaPath(6, 108, 1.1, -10) + bananaPath(16, 106, 1.1, 5) + bananaPath(26, 110, 1.05, 20),
    // ---------- v2.20 새 스티커 6종 ----------
    tiara: '<path d="M40 38 Q50 33 52 28 L56 16 Q60 22 64 10 Q68 22 72 16 L76 28 Q78 33 88 38 Q64 46 40 38 Z" fill="#ffe27a" stroke="#d9a400" stroke-width="2" stroke-linejoin="round"/><path d="M44 38 Q64 44 84 38" stroke="#ffb3d1" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="64" cy="12" r="5" fill="#ff8fb1" stroke="#d95c8a" stroke-width="1.6"/><circle cx="56" cy="24" r="3.2" fill="#8fd3ff" stroke="#4aa8d8" stroke-width="1.2"/><circle cx="72" cy="24" r="3.2" fill="#8fd3ff" stroke="#4aa8d8" stroke-width="1.2"/><circle cx="64" cy="38" r="3.2" fill="#ff8fb1"/><circle cx="48" cy="36" r="2.4" fill="#c7a6ff"/><circle cx="80" cy="36" r="2.4" fill="#c7a6ff"/>' + star(36, 26, 4, '#fff7c8') + star(92, 26, 4, '#fff7c8'),
    catEars: '<path d="M34 38 L40 8 L62 26 Z" fill="#ffc4d8" stroke="#d97ba0" stroke-width="2.2" stroke-linejoin="round"/><path d="M39 33 L42 16 L54 26 Z" fill="#ffe6f0"/><path d="M94 38 L88 8 L66 26 Z" fill="#ffc4d8" stroke="#d97ba0" stroke-width="2.2" stroke-linejoin="round"/><path d="M89 33 L86 16 L74 26 Z" fill="#ffe6f0"/><path d="M40 38 Q64 46 88 38" stroke="#d97ba0" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="64" cy="40" r="3.4" fill="#ff8fb1" stroke="#d95c8a" stroke-width="1.2"/>',
    magicwand: '<path d="M48 150 L30 118" stroke="#ff8fc0" stroke-width="5.5" stroke-linecap="round"/><path d="M48 150 L30 118" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 7"/>' + star(24, 104, 13, '#ffe27a') + heart(24, 105, 5, '#ff6fa5') + '<circle cx="12" cy="90" r="2.2" fill="#fff"/><circle cx="36" cy="92" r="2" fill="#8fd3ff"/><circle cx="8" cy="116" r="2" fill="#ffb3d6"/>',
    cottonCandy: '<path d="M32 116 L24 152 L42 152 Z" fill="#f6e7cf" stroke="#c9a97a" stroke-width="2" stroke-linejoin="round"/><path d="M32 122 L38 148 M36 120 L30 148" stroke="#d8b88a" stroke-width="1.4"/><circle cx="32" cy="108" r="12" fill="#ffc8e4"/><circle cx="19" cy="100" r="11" fill="#ffd6ec"/><circle cx="45" cy="98" r="12" fill="#ffb8da"/><circle cx="27" cy="88" r="12" fill="#ffd6ec"/><circle cx="41" cy="86" r="10" fill="#ffc8e4"/><circle cx="33" cy="78" r="9" fill="#ffe3f1"/><circle cx="22" cy="94" r="3" fill="#fff" opacity=".8"/><circle cx="40" cy="90" r="2.5" fill="#fff" opacity=".8"/>',
    fairyWings: '<g opacity=".95">' +
      '<path d="M80 130 C58 96 20 82 4 104 C-8 122 6 150 36 156 C58 160 74 148 80 140 Z" fill="#d9f1ff" stroke="#8cc6f2" stroke-width="2"/>' +
      '<path d="M80 146 C62 150 32 160 24 188 C18 210 42 222 62 206 C76 194 80 168 80 156 Z" fill="#ffe0f0" stroke="#f2a0c8" stroke-width="2"/>' +
      '<path d="M120 130 C142 96 180 82 196 104 C208 122 194 150 164 156 C142 160 126 148 120 140 Z" fill="#d9f1ff" stroke="#8cc6f2" stroke-width="2"/>' +
      '<path d="M120 146 C138 150 168 160 176 188 C182 210 158 222 138 206 C124 194 120 168 120 156 Z" fill="#ffe0f0" stroke="#f2a0c8" stroke-width="2"/>' +
      '<circle cx="38" cy="118" r="5" fill="#fff" opacity=".7"/><circle cx="54" cy="130" r="3" fill="#fff" opacity=".7"/><circle cx="46" cy="188" r="4" fill="#fff" opacity=".7"/>' +
      '<circle cx="162" cy="118" r="5" fill="#fff" opacity=".7"/><circle cx="146" cy="130" r="3" fill="#fff" opacity=".7"/><circle cx="154" cy="188" r="4" fill="#fff" opacity=".7"/>' +
      star(18, 94, 6, '#fff3a0') + star(182, 94, 6, '#fff3a0') + star(72, 104, 4, '#ffd6ec') + star(128, 104, 4, '#ffd6ec') +
      '</g>',
    berryCake: '<ellipse cx="100" cy="148" rx="46" ry="9" fill="#00000014"/><ellipse cx="100" cy="142" rx="44" ry="9" fill="#ffffff" stroke="#e3d2e8" stroke-width="2"/>' +
      '<rect x="66" y="98" width="68" height="44" rx="7" fill="#ffe9c2" stroke="#e0b274" stroke-width="2"/>' +
      '<rect x="66" y="108" width="68" height="8" fill="#ffb3c9"/><rect x="66" y="124" width="68" height="8" fill="#ffb3c9"/>' +
      '<rect x="66" y="88" width="68" height="14" rx="7" fill="#fffaf3" stroke="#f0c6d6" stroke-width="2"/>' +
      '<circle cx="78" cy="86" r="9" fill="#fffaf3" stroke="#f0c6d6" stroke-width="2"/><circle cx="100" cy="82" r="10" fill="#fffaf3" stroke="#f0c6d6" stroke-width="2"/><circle cx="122" cy="86" r="9" fill="#fffaf3" stroke="#f0c6d6" stroke-width="2"/>' +
      '<circle cx="73" cy="100" r="5" fill="#fffaf3" stroke="#f0c6d6" stroke-width="1.6"/><circle cx="100" cy="103" r="6" fill="#fffaf3" stroke="#f0c6d6" stroke-width="1.6"/><circle cx="127" cy="100" r="5" fill="#fffaf3" stroke="#f0c6d6" stroke-width="1.6"/>' +
      strawberry(77, 68, 0.8) + strawberry(123, 68, 0.8) + strawberry(100, 62, 1.15)
  };
  // ---------- 몽글이(우파루파) 꾸미기 ----------
  const AXO_W = {
    starPin: star(36, 10, 8, '#ffd23f') + star(46, 18, 4.5, '#ff8fb1') + '<circle cx="28" cy="14" r="1.8" fill="#fff"/>',
    shellPin: '<g transform="translate(78 2) rotate(10 12 14)"><path d="M0 20 Q-1 5 5 3 Q8 -2 12 5 Q16 -2 19 3 Q25 5 24 20 Q12 25 0 20 Z" fill="#ffe0ec" stroke="#e8609a" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 21 V8 M6 20 Q7 13 9.5 9 M18 20 Q17 13 14.5 9" stroke="#f08fb4" stroke-width="1.3" fill="none" stroke-linecap="round"/><circle cx="12" cy="21" r="2.6" fill="#fff" stroke="#e8609a" stroke-width="1.1"/></g>',
    axoGlasses: '<circle cx="46" cy="40" r="8.5" fill="#ffffff55" stroke="#2f4a7a" stroke-width="2.6"/><circle cx="86" cy="40" r="8.5" fill="#ffffff55" stroke="#2f4a7a" stroke-width="2.6"/><path d="M54 38 Q66 33 78 38" stroke="#2f4a7a" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M94 37 L108 32" stroke="#2f4a7a" stroke-width="2.4" stroke-linecap="round"/><path d="M41 36 q2 -4 6 -4" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"/><path d="M81 36 q2 -4 6 -4" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"/>',
    coralRibbon: '<path d="M66 22 L49 10 L49 34 Z" fill="#ff7f6e" stroke="#e35b4d" stroke-width="1.6" stroke-linejoin="round"/><path d="M66 22 L83 10 L83 34 Z" fill="#ff7f6e" stroke="#e35b4d" stroke-width="1.6" stroke-linejoin="round"/><path d="M62 25 L54 40 L62 38 Z" fill="#e35b4d"/><path d="M70 25 L78 40 L70 38 Z" fill="#e35b4d"/><circle cx="66" cy="22" r="5.5" fill="#e35b4d" stroke="#c94a3c" stroke-width="1.4"/>',
    tube: '<ellipse cx="64" cy="100" rx="34" ry="11" fill="none" stroke="#ff8a5c" stroke-width="10"/><ellipse cx="64" cy="100" rx="34" ry="11" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="7 12" stroke-dashoffset="4"/><path d="M38 94 Q40 89 46 87" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/>',
    dewCrown: '<path d="M47 20 L50 5 L59 14 L65 1 L71 14 L80 5 L83 20 Q65 25 47 20 Z" fill="#bfe9ff" stroke="#4aa8d8" stroke-width="1.8" stroke-linejoin="round"/><path d="M65 -4 Q71 4 65 8 Q59 4 65 -4 Z" fill="#4aa8d8"/><circle cx="50" cy="4" r="2.4" fill="#4aa8d8"/><circle cx="80" cy="4" r="2.4" fill="#4aa8d8"/><circle cx="55" cy="20" r="2.1" fill="#ff8fb1"/><circle cx="65" cy="21.5" r="2.5" fill="#ffd23f"/><circle cx="75" cy="20" r="2.1" fill="#ff8fb1"/>',
    pearlScarf: '<path d="M34 60 Q64 78 98 58 L100 67 Q64 88 32 68 Z" fill="#c9b6ff"/><path d="M94 62 L107 74 L100 84 Z" fill="#b6a0ff"/>' + (() => { let s = ''; for (let i = 0; i <= 8; i++) { const t = i / 8, x = 38 + t * 58, y = 64 + Math.sin(t * Math.PI) * 13; s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3" fill="#fffaf0" stroke="#d8c8b8" stroke-width="1.1"/>'; } return s; })(),
    rainbowFin: '<defs><linearGradient id="axoRbFin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff8a8a"/><stop offset=".28" stop-color="#ffcf5c"/><stop offset=".52" stop-color="#8fe08a"/><stop offset=".76" stop-color="#7cc8ff"/><stop offset="1" stop-color="#c49bff"/></linearGradient></defs><path d="M96 96 C108 82 122 76 130 82 C132 90 128 98 121 102 C118 96 113 93 107 95 C101 96 98 99 94 102 Z" fill="url(#axoRbFin)" opacity=".95"/><path d="M99 92 C110 80 122 77 129 81" stroke="#fff" stroke-width="1.4" fill="none" opacity=".5" stroke-linecap="round"/>' + star(118, 72, 4.2, '#fff6b0') + star(127, 74, 2.8, '#fff') + star(104, 84, 2.4, '#fff')
  };

  // ---------- 온천 꾸미기 (홈 화면 배경 소품) ----------
  const P = {
    duck: { pos: 'left:4%;bottom:6px;width:16%', vb: '0 0 60 50', svg: '<ellipse cx="30" cy="36" rx="24" ry="12" fill="#ffd23f"/><circle cx="40" cy="20" r="11" fill="#ffd23f"/><path d="M50 20 l9 2 l-9 4z" fill="#ff8a3d"/><circle cx="43" cy="17" r="2" fill="#222"/><path d="M14 32 q10 -8 20 0" stroke="#e6b800" stroke-width="2" fill="none"/>' },
    yuzuBath: { pos: 'left:30%;bottom:4px;width:40%', vb: '0 0 160 40', svg: [[20, 24], [52, 30], [88, 22], [122, 30], [148, 24]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#ffd23f" stroke="#e0a800" stroke-width="1.5"/><circle cx="' + (x - 3) + '" cy="' + (y - 3) + '" r="2.5" fill="#fff8"/>').join('') },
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

  // ---------- 스티커: 아이템 하나를 그림 하나로 (가게 카드·스티커판·스티커함 공용) ----------
  const BOX = {}; let msvg = null;
  const slotOf = id => { const it = SHOP.find(x => x.id === id); return it ? it.slot : ''; };
  function itemInner(id) {
    if (AXO_W[id]) return { space: '0 0 130 125', inner: AXO_W[id] };
    if (P[id]) return { space: P[id].vb, inner: P[id].svg };
    if (W[id]) return { space: '0 0 200 160', inner: W[id] };
    return null;
  }
  const DEF_BOX = { head: [24, -14, 152, 94], face: [10, 44, 180, 76], neck: [30, 130, 140, 58], back: [0, 50, 200, 120], hand: [0, 58, 200, 102], bg: [0, 0, 200, 160], axo: [16, 0, 98, 96] };
  // 아이템 그림이 실제로 차지하는 자리를 재서 그 부분만 잘라 낸다 (아이템마다 크기가 달라도 똑같이 예쁘게)
  function itemBox(id) {
    if (BOX[id]) return BOX[id];
    const d = itemInner(id); if (!d) return null;
    let b = null;
    try {
      if (!msvg) { msvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); msvg.setAttribute('style', 'position:fixed;left:-9999px;top:0;width:200px;height:200px;opacity:0;pointer-events:none'); document.body.appendChild(msvg); }
      msvg.setAttribute('viewBox', d.space); msvg.innerHTML = '<g>' + d.inner + '</g>';
      const r = msvg.firstChild.getBBox();
      if (r && r.width > 0 && r.height > 0) { const pad = Math.max(r.width, r.height) * .07 + 2; b = [r.x - pad, r.y - pad, r.width + pad * 2, r.height + pad * 2]; }
    } catch (e) {}
    return (BOX[id] = b || DEF_BOX[slotOf(id)] || [0, 0, 200, 160]);
  }
  function itemRatio(id) { const b = itemBox(id); return b && b[3] ? b[2] / b[3] : 1; }
  function item(id) {
    const d = itemInner(id); if (!d) return '';
    return '<svg class="stkpic" viewBox="' + itemBox(id).map(n => Math.round(n * 10) / 10).join(' ') + '" aria-hidden="true">' + d.inner + '</svg>';
  }
  // 스티커를 처음 붙일 자리(화면 %)와 크기(화면 너비 %)
  const STK_POS = { head: [39, 43], face: [39, 53], neck: [39, 62], back: [39, 58], hand: [30, 70], bg: [50, 55], axo: [64, 82] };
  const STK_W = { head: 24, face: 24, neck: 22, back: 26, hand: 18, bg: 28, axo: 18 };

  // ---------- 새 그림(PNG) ----------
  const IMG = { bori: 'assets/bori-idle.png', boriHappy: 'assets/bori-happy.png', boriBack: 'assets/bori-back.png', mongle: 'assets/mongle.png', mongleBack: 'assets/mongle-back.png', banana: 'assets/banana.png' };
  // 보리 그림은 200x284(좌표)이고, 모자·천사링이 머리 위로 올라갈 자리를 위쪽에 비워 둔다
  const CAPY_VB = '0 -56 200 340';
  // 머리·손 소품은 예전 좌표(200x160)로 그려져 있어 새 그림 좌표에 맞게 옮겨 준다
  const SLOT_T = { head: 'translate(-2.4,-43) scale(1.6)', hand: 'translate(4,56) scale(1.2)' };
  // 소품마다 새 머리 위치에 맞춰 조금씩 옮겨 준다(새 좌표 단위)
  const W_NUDGE = { ribbon: [-26, 0], leaf: [0, 12], gradcap: [0, 9], chef: [0, 13], yuzu: [6, 0], halo: [3, 0], bananaHat: [20, 0] };

  function capy(opts) {
    opts = opts || {};
    let wear = opts.wear || {};
    if (typeof wear === 'string') wear = wear ? { head: wear } : {};
    if (opts.hat) wear = { head: opts.hat }; // 예전 방식
    const g = slot => {
      if (!(wear[slot] && W[wear[slot]])) return '';
      const t = SLOT_T[slot], n = W_NUDGE[wear[slot]];
      const inner = (t ? '<g transform="' + t + '">' + W[wear[slot]] + '</g>' : W[wear[slot]]);
      return '<g class="w-' + slot + '">' + (n ? '<g transform="translate(' + n[0] + ',' + n[1] + ')">' + inner + '</g>' : inner) + '</g>';
    };
    const happy = opts.mood === 'happy';
    return '<svg viewBox="' + (opts.view || CAPY_VB) + '" role="img" aria-label="카피바라 보리" class="capy">' +
      '<ellipse class="svgsh" cx="100" cy="281" rx="64" ry="7" fill="#0002"/>' +
      '<image class="fr" href="' + (happy ? IMG.boriHappy : IMG.bori) + '" x="0" y="0" width="200" height="284"/>' +
      '<image class="hp" href="' + IMG.boriHappy + '" x="0" y="0" width="200" height="284"/>' +
      '<image class="bk" href="' + IMG.boriBack + '" x="0" y="0" width="200" height="284"/>' +
      g('back') + g('neck') + g('face') + g('head') + g('hand') + '</svg>';
  }
  function axo(opts) {
    opts = opts || {};
    let wear = opts.wear || {};
    if (typeof wear === 'string') wear = wear ? { axo: wear } : {};
    const wearSvg = wear.axo && AXO_W[wear.axo] ? '<g class="w-axo">' + AXO_W[wear.axo] + '</g>' : '';
    return '<svg viewBox="0 0 130 125" role="img" aria-label="우파루파 몽글이" class="axo">' +
      '<ellipse class="svgsh" cx="64" cy="122" rx="30" ry="4" fill="#0002"/>' +
      '<image class="fr" href="' + IMG.mongle + '" x="0" y="0" width="130" height="125"/>' +
      '<image class="bk" href="' + IMG.mongleBack + '" x="0" y="0" width="130" height="125"/>' +
      wearSvg + '</svg>';
  }
  function banana(size) {
    size = size || 22;
    return '<svg viewBox="0 0 72 90" width="' + size + '" height="' + Math.round(size * 90 / 72) + '" aria-hidden="true" class="ban">' +
      '<image href="' + IMG.banana + '" x="0" y="0" width="72" height="90"/></svg>';
  }
  // 가격: 하루 약 15바나나. 싼 것은 바로, 비싼 것은 몇 주 모아야 살 수 있게.
  // need: 바나나 말고 조건으로 여는 특별 아이템 (streak=가장 긴 연속 학습일, mastered=익힌 단계 수)
  const SLOTS = [['head', '머리'], ['face', '얼굴'], ['neck', '목'], ['back', '등'], ['hand', '손'], ['bg', '온천'], ['axo', '몽글이']];
  const SHOP = [
    { id: 'leaf', slot: 'head', name: '새싹 머리핀', price: 10 },
    { id: 'starCheek', slot: 'face', name: '반짝 별 스티커', price: 12 },
    { id: 'ribbon', slot: 'head', name: '분홍 리본', price: 15 },
    { id: 'starPin', slot: 'axo', name: '별 머리핀', price: 15 },
    { id: 'pencil', slot: 'hand', name: '연필', price: 18 },
    { id: 'duck', slot: 'bg', name: '고무 오리', price: 20 },
    { id: 'bowtie', slot: 'neck', name: '나비넥타이', price: 20 },
    { id: 'shellPin', slot: 'axo', name: '조개 핀', price: 20 },
    { id: 'catEars', slot: 'head', name: '고양이 귀', price: 20, isNew: true },
    { id: 'yuzu', slot: 'head', name: '유자 한 알', price: 25 },
    { id: 'glasses', slot: 'face', name: '동그란 안경', price: 25 },
    { id: 'cottonCandy', slot: 'hand', name: '솜사탕', price: 25, isNew: true },
    { id: 'flower', slot: 'head', name: '꽃 화관', price: 30 },
    { id: 'bell', slot: 'neck', name: '방울 목걸이', price: 30 },
    { id: 'axoGlasses', slot: 'axo', name: '몽글이 동그란 안경', price: 30 },
    { id: 'magicwand', slot: 'hand', name: '반짝 요술봉', price: 30, isNew: true },
    { id: 'towel', slot: 'head', name: '온천 수건', price: 35 },
    { id: 'yuzuBath', slot: 'bg', name: '유자 동동', price: 35 },
    { id: 'balloon', slot: 'hand', name: '분홍 풍선', price: 35 },
    { id: 'tiara', slot: 'head', name: '티아라 왕관', price: 35, isNew: true },
    { id: 'mustache', slot: 'face', name: '멋쟁이 콧수염', price: 40 },
    { id: 'party', slot: 'head', name: '고깔모자', price: 40 },
    { id: 'berryCake', slot: 'bg', name: '딸기케이크', price: 40, isNew: true },
    { id: 'scarf', slot: 'neck', name: '빨간 목도리', price: 45 },
    { id: 'coralRibbon', slot: 'axo', name: '산호 리본', price: 45 },
    { id: 'iceCream', slot: 'hand', name: '아이스크림', price: 45 },
    { id: 'fairyWings', slot: 'back', name: '요정 날개', price: 45, isNew: true },
    { id: 'sunglasses', slot: 'face', name: '선글라스', price: 50 },
    { id: 'bunny', slot: 'head', name: '토끼 귀 머리띠', price: 50 },
    { id: 'backpack', slot: 'back', name: '책가방', price: 55 },
    { id: 'flowerPot', slot: 'bg', name: '꽃 화분', price: 55 },
    { id: 'straw', slot: 'head', name: '밀짚모자', price: 60 },
    { id: 'tube', slot: 'axo', name: '물놀이 튜브', price: 60 },
    { id: 'necklace', slot: 'neck', name: '진주 목걸이', price: 65 },
    { id: 'lantern', slot: 'bg', name: '빨간 등불', price: 70 },
    { id: 'heartglasses', slot: 'face', name: '하트 안경', price: 75 },
    { id: 'bananaHat', slot: 'head', name: '바나나 모자', price: 80 },
    { id: 'chef', slot: 'head', name: '요리사 모자', price: 85 },
    { id: 'dewCrown', slot: 'axo', name: '물방울 왕관', price: 85 },
    { id: 'snowman', slot: 'bg', name: '눈사람', price: 90 },
    { id: 'frog', slot: 'head', name: '개구리 모자', price: 95 },
    { id: 'cape', slot: 'back', name: '빨간 망토', price: 100 },
    { id: 'mask', slot: 'face', name: '히어로 가면', price: 110 },
    { id: 'pearlScarf', slot: 'axo', name: '진주 스카프', price: 110 },
    { id: 'moon', slot: 'bg', name: '초승달과 별', price: 120 },
    { id: 'wand', slot: 'hand', name: '요술봉', price: 130 },
    { id: 'halo', slot: 'head', name: '천사 링', price: 140 },
    { id: 'wings', slot: 'back', name: '나비 날개', price: 150 },
    { id: 'wizard', slot: 'head', name: '마법사 모자', price: 170 },
    { id: 'rainbowFin', slot: 'axo', name: '무지개 지느러미', price: 170 },
    { id: 'rainbow', slot: 'bg', name: '무지개', price: 200 },
    { id: 'axoHat', slot: 'head', name: '몽글이 모자', price: 220 },
    { id: 'angel', slot: 'back', name: '천사 날개', price: 250 },
    { id: 'fireworks', slot: 'bg', name: '불꽃놀이', price: 280 },
    { id: 'crown', slot: 'head', name: '반짝 왕관', price: 300 },
    { id: 'bananaBunch', slot: 'hand', name: '황금 바나나 송이', price: 400 },
    { id: 'medal', slot: 'neck', name: '금메달', price: 0, need: { streak: 7 }, hint: '7일 연속 공부하면 받아요' },
    { id: 'gradcap', slot: 'head', name: '학사모', price: 0, need: { mastered: 5 }, hint: '단계를 5개 익히면 받아요' },
    { id: 'rainbowCape', slot: 'back', name: '무지개 망토', price: 0, need: { streak: 14 }, hint: '14일 연속 공부하면 받아요' }
  ];
  function rarity(it) { return it.need ? ['special', '특별'] : it.price >= 140 ? ['legend', '전설'] : it.price >= 50 ? ['rare', '희귀'] : ['common', '보통']; }
  const VIEW = { head: '0 -56 200 190', face: '0 36 200 140', neck: '16 96 168 150', back: '0 55 200 245', hand: '0 150 200 200' };
  root.Art = { VIEW, capy, axo, banana, prop, props, item, itemRatio, STK_POS, STK_W, SHOP, SLOTS, rarity };
})(this);
