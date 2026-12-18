/* 캐릭터 그림: 아기돼지 '콩이'(PNG), 토끼 '깡총이'(PNG), 당근, 꾸미기 소품
   몸 그림은 assets/*.png, 꾸미기 아이템은 SVG 레이어로 얹는다.
   좌표 기준(새 콩이): 머리 가운데 (104,62) · 눈 (80,56)·(120.5,56) · 목 (100,88)
   · 손 왼쪽 (50,84) 오른쪽 (151,82) · 발끝 y=150 */
(function (root) {
  'use strict';
  const star = (x, y, r, fill) => {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); }
    return '<path d="' + d + 'z" fill="' + fill + '" stroke="#0002" stroke-width="1" stroke-linejoin="round"/>';
  };
  const heart = (x, y, s, fill) => '<path d="M' + x + ' ' + (y + s * .9) + ' C' + (x - s * 1.4) + ' ' + (y - s * .1) + ' ' + (x - s * .7) + ' ' + (y - s) + ' ' + x + ' ' + (y - s * .35) + ' C' + (x + s * .7) + ' ' + (y - s) + ' ' + (x + s * 1.4) + ' ' + (y - s * .1) + ' ' + x + ' ' + (y + s * .9) + 'z" fill="' + fill + '"/>';
  const carrotPath = (tx, ty, sc, rot) => '<g transform="translate(' + tx + ' ' + ty + ') rotate(' + (rot || 0) + ') scale(' + sc + ')"><path d="M22 8 q-4 -8 -2 -10 q5 2 4 9 q4 -6 8 -4 q-2 5 -8 7z" fill="#5cbf6a"/><path d="M14 10 q10 -6 16 2 q2 6 -4 10 l-18 18 q-4 2 -3 -2z" fill="#ff8a3d" stroke="#d9631a" stroke-width="2" stroke-linejoin="round"/><path d="M14 18 l5 2 M10 25 l4 1.5 M19 13 l4 2" stroke="#d9631a" stroke-width="1.6" stroke-linecap="round"/></g>';
  const strawberry = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + '<path d="M0 -12 C-10 -16 -17 -8 -15 0 C-13 9 -5 15 0 18 C5 15 13 9 15 0 C17 -8 10 -16 0 -12 Z" fill="#ff5c6c" stroke="#d63a4c" stroke-width="1.8" stroke-linejoin="round"/>' + '<path d="M-10 -13 L0 -7 L10 -13 L5 -18 L0 -11 L-5 -18 Z" fill="#5cbf6a" stroke="#3a8c46" stroke-width="1.4" stroke-linejoin="round"/>' + '<circle cx="-5" cy="1" r="1.4" fill="#ffe27a"/><circle cx="4" cy="4" r="1.4" fill="#ffe27a"/><circle cx="0" cy="10" r="1.4" fill="#ffe27a"/><circle cx="6" cy="-3" r="1.3" fill="#ffe27a"/><circle cx="-7" cy="-4" r="1.2" fill="#ffe27a"/>' + '</g>';

  // 부위: head 머리, face 얼굴, neck 목, back 등(몸 뒤), hand 손에 들기, bg 마당
  // 머리 아이템 좌표는 예전 콩이 머리(중심 60,68 · 반지름 42) 기준으로 그려 두고,
  // 그릴 때 SLOT_TF로 새 콩이 머리에 맞춰 옮긴다.
  const W = {
    // ---------- 머리 ----------
    leaf: '<path d="M60 27 q-1 -9 0 -11" stroke="#8fae5f" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M60 18 q-13 1 -16 -7 q5 -10 16 -1z" fill="#a9d187" stroke="#7fa55c" stroke-width="2.2" stroke-linejoin="round"/><path d="M60 18 q13 1 16 -7 q-5 -10 -16 -1z" fill="#a9d187" stroke="#7fa55c" stroke-width="2.2" stroke-linejoin="round"/>',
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
    halo: '<ellipse cx="62" cy="20" rx="22" ry="6" fill="none" stroke="#fff3a0" stroke-width="9" opacity=".6"/><ellipse cx="62" cy="20" rx="22" ry="6" fill="none" stroke="#ffd23f" stroke-width="4"/>',
    wizard: '<path d="M42 37 L72 2 L86 37z" fill="#7b5cd6" stroke="#5a3fb0" stroke-width="2" stroke-linejoin="round"/><ellipse cx="64" cy="37" rx="30" ry="6" fill="#6646c2"/>' + star(62, 24, 5, '#ffd23f') + star(73, 14, 3.5, '#ffd23f') + '<circle cx="56" cy="32" r="1.8" fill="#fff"/>',
    axoHat: '<g transform="rotate(-10 50 30)"><ellipse cx="50" cy="13" rx="8" ry="17" fill="#fff" stroke="#ddd" stroke-width="2"/><ellipse cx="50" cy="12" rx="3.5" ry="13" fill="#ffc2d4"/></g><g transform="rotate(10 78 30)"><ellipse cx="78" cy="13" rx="8" ry="17" fill="#fff" stroke="#ddd" stroke-width="2"/><ellipse cx="78" cy="12" rx="3.5" ry="13" fill="#ffc2d4"/></g><path d="M34 42 q0 -24 30 -24 q30 0 30 24z" fill="#fff" stroke="#ddd" stroke-width="2"/><circle cx="52" cy="31" r="2.6" fill="#444"/><circle cx="76" cy="31" r="2.6" fill="#444"/><path d="M61 35 l3 3 l3 -3z" fill="#ff8fb1"/>',
    crown: '<path d="M44 40 l4 -24 l11 13 l7 -17 l7 17 l11 -13 l4 24z" fill="#ffc83d" stroke="#d99a00" stroke-width="2" stroke-linejoin="round"/><circle cx="66" cy="31" r="3.5" fill="#e8483b"/><circle cx="52" cy="34" r="2.5" fill="#4aa8d8"/><circle cx="80" cy="34" r="2.5" fill="#5cbf6a"/>',
    gradcap: '<rect x="48" y="22" width="32" height="13" rx="3" fill="#333"/><path d="M32 20 L64 8 L96 20 L64 31z" fill="#444" stroke="#222" stroke-width="2" stroke-linejoin="round"/><path d="M64 19 L90 24 L90 38" stroke="#ffd23f" stroke-width="2.5" fill="none"/><circle cx="90" cy="39" r="3" fill="#ffd23f"/>',
    // ---------- 얼굴 (눈 80,56 · 120.5,56) ----------
    starCheek: star(131, 70, 6.5, '#ffd23f') + star(139, 61, 3.8, '#ff8fb1'),
    glasses: '<circle cx="80" cy="56" r="11.5" fill="#fff3" stroke="#4a3a33" stroke-width="2.6"/><circle cx="120.5" cy="56" r="11.5" fill="#fff3" stroke="#4a3a33" stroke-width="2.6"/><path d="M91.5 55 q5.5 -2 11 0" stroke="#4a3a33" stroke-width="2.6" fill="none"/><path d="M132 54 l12 -4" stroke="#4a3a33" stroke-width="2.6" stroke-linecap="round"/>',
    mustache: '<path d="M100 79 q-6 -6 -14 -1 q-6 3 -11 0 q3 9 13 5 q8 -2 12 -5 q4 3 12 5 q10 4 13 -5 q-5 3 -11 0 q-8 -5 -14 1z" fill="#3b2414"/>',
    sunglasses: '<path d="M67 50 h26 v7 q0 10 -13 10 q-13 0 -13 -10z" fill="#26201e" stroke="#151110" stroke-width="2"/><path d="M108 50 h26 v7 q0 10 -13 10 q-13 0 -13 -10z" fill="#26201e" stroke="#151110" stroke-width="2"/><path d="M93 53 h15" stroke="#151110" stroke-width="3"/><path d="M134 52 l12 -4" stroke="#151110" stroke-width="3" stroke-linecap="round"/><path d="M72 55 h7 M113 55 h7" stroke="#fff8" stroke-width="2.5" stroke-linecap="round"/>',
    heartglasses: heart(80, 56, 11, '#ff4d7a') + heart(120.5, 56, 11, '#ff4d7a') + '<path d="M91 54 h11" stroke="#c81e52" stroke-width="3" stroke-linecap="round"/><path d="M132 54 l12 -4" stroke="#c81e52" stroke-width="3" stroke-linecap="round"/><circle cx="76" cy="51" r="2.2" fill="#fff9"/><circle cx="116" cy="51" r="2.2" fill="#fff9"/>',
    mask: '<path d="M60 48 q44 -12 87 0 l1 15 q-44 -9 -89 0z" fill="#3a6cf4" stroke="#2a52c0" stroke-width="2"/><path d="M147 50 l10 -5 M147 58 l10 2" stroke="#3a6cf4" stroke-width="4" stroke-linecap="round"/><ellipse cx="80" cy="56" rx="7.5" ry="6.5" fill="#fff"/><circle cx="80" cy="56" r="4.2" fill="#3b2414"/><ellipse cx="120" cy="56" rx="7.5" ry="6.5" fill="#fff"/><circle cx="120" cy="56" r="4.2" fill="#3b2414"/>',
    // ---------- 목 (목 아래 가슴 100,88) ----------
    bowtie: '<path d="M100 89 l-15 -9 l0 18z" fill="#e8483b"/><path d="M100 89 l15 -9 l0 18z" fill="#e8483b"/><circle cx="100" cy="89" r="4.6" fill="#b8281e"/>',
    bell: '<path d="M71 83 q29 17 58 1" stroke="#e8483b" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="100" cy="97" r="7.5" fill="#ffd23f" stroke="#d9a400" stroke-width="2"/><path d="M96 99 h8" stroke="#a07000" stroke-width="2"/>',
    scarf: '<path d="M72 82 q28 15 56 3 l2 12 q-30 12 -60 -3z" fill="#e8483b"/><path d="M126 92 l5 25 l10 -3 l-5 -23z" fill="#c9362b"/><path d="M78 88 q22 10 44 3" stroke="#fff6" stroke-width="2" fill="none"/>',
    necklace: (() => { let s = ''; for (let i = 0; i <= 8; i++) { const t = i / 8, x = 74 + t * 52, y = 92 + Math.sin(t * Math.PI) * 11; s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.2" fill="#fffaf0" stroke="#d8cbb8" stroke-width="1.2"/>'; } return s; })(),
    medal: '<path d="M92 82 l8 18 l8 -18" stroke="#4aa8d8" stroke-width="6" fill="none" stroke-linejoin="round"/><circle cx="100" cy="107" r="9.5" fill="#ffc83d" stroke="#d99a00" stroke-width="2"/>' + star(100, 107, 5.2, '#fff3a0'),
    // ---------- 등 (몸 뒤 = 몸 그림 뒤에 깔림) ----------
    cape: '<path d="M48 72 q52 -16 104 0 l14 78 q-34 10 -58 -12 q-32 10 -60 -10z" fill="#e8483b" stroke="#b8281e" stroke-width="2"/><path d="M60 84 q40 -10 80 0" stroke="#c9362b" stroke-width="2" fill="none" opacity=".6"/>',
    wings: '<g>'
+ '<ellipse cx="31" cy="66" rx="20" ry="29" fill="#8fd3ff" stroke="#3f95c9" stroke-width="2.4" transform="rotate(-26 31 66)"/>'
+ '<ellipse cx="40" cy="105" rx="15" ry="17" fill="#8fd3ff" stroke="#3f95c9" stroke-width="2.4" transform="rotate(18 40 105)"/>'
+ '<ellipse cx="169" cy="66" rx="20" ry="29" fill="#ff8fb1" stroke="#d4528a" stroke-width="2.4" transform="rotate(26 169 66)"/>'
+ '<ellipse cx="160" cy="105" rx="15" ry="17" fill="#ff8fb1" stroke="#d4528a" stroke-width="2.4" transform="rotate(-18 160 105)"/>'
+ '<circle cx="28" cy="58" r="4" fill="#dff2ff"/><circle cx="36" cy="74" r="2.6" fill="#dff2ff"/>'
+ '<circle cx="172" cy="58" r="4" fill="#ffe1ec"/><circle cx="164" cy="74" r="2.6" fill="#ffe1ec"/>'
+ '</g>',


    angel: '<g opacity=".97">'+ '<ellipse cx="34" cy="62" rx="19" ry="11" fill="#fff" stroke="#cfdbe6" stroke-width="2" transform="rotate(-40 34 62)"/>'+ '<ellipse cx="30" cy="81" rx="21" ry="12" fill="#fff" stroke="#cfdbe6" stroke-width="2" transform="rotate(-18 30 81)"/>'+ '<ellipse cx="34" cy="100" rx="19" ry="11" fill="#fff" stroke="#cfdbe6" stroke-width="2" transform="rotate(2 34 100)"/>'+ '<ellipse cx="166" cy="62" rx="19" ry="11" fill="#fff" stroke="#cfdbe6" stroke-width="2" transform="rotate(40 166 62)"/>'+ '<ellipse cx="170" cy="81" rx="21" ry="12" fill="#fff" stroke="#cfdbe6" stroke-width="2" transform="rotate(18 170 81)"/>'+ '<ellipse cx="166" cy="100" rx="19" ry="11" fill="#fff" stroke="#cfdbe6" stroke-width="2" transform="rotate(-2 166 100)"/>'+ '</g>',

    rainbowCape: '<path d="M48 72 q52 -16 104 0 l14 78 q-34 10 -58 -12 q-32 10 -60 -10z" fill="#ff5c5c"/><path d="M52 86 q50 -12 96 2 l2 16 q-50 -16 -100 -4z" fill="#ffb03b"/><path d="M54 102 q48 -8 94 4 l2 16 q-48 -14 -99 -4z" fill="#ffe14d"/><path d="M56 118 q46 -4 92 6 l2 16 q-48 -12 -97 -6z" fill="#6cc46c"/><path d="M58 134 q44 -2 90 8 q-30 8 -50 -8 q-22 4 -40 -2z" fill="#5aa9ff"/>',
    // ---------- 손에 들기 (왼손 50,84 · 오른손 151,82) ----------
    backpack: '<path d="M128 76 q10 2 8 12 l-8 26" stroke="#d96a1f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M126 78 q-30 12 -58 4" stroke="#d96a1f" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="34" y="98" width="34" height="30" rx="9" fill="#ff8a3d" stroke="#d96a1f" stroke-width="2"/><path d="M34 109 h34" stroke="#d96a1f" stroke-width="2"/><rect x="46" y="112" width="12" height="9" rx="3" fill="#ffd23f"/>',
    pencil: '<g transform="rotate(16 50 84)"><rect x="45" y="50" width="10" height="34" rx="2" fill="#ffd23f" stroke="#d9a400" stroke-width="2"/><rect x="45" y="44" width="10" height="8" rx="2" fill="#ff8fb1"/><path d="M45 84 l5 11 l5 -11z" fill="#f4d3a1"/><path d="M48.5 90 l1.5 4.5 l1.5 -4.5z" fill="#333"/></g>',
    balloon: '<path d="M50 84 q-14 -26 -16 -50" stroke="#999" stroke-width="1.4" fill="none"/><ellipse cx="33" cy="22" rx="13" ry="16" fill="#ff5c8a"/><ellipse cx="28" cy="16" rx="4" ry="6" fill="#fff6"/><path d="M30 38 l3 5 l3 -5z" fill="#ff5c8a"/>',
    iceCream: '<path d="M39 86 l7 25 l7 -25z" fill="#e0a96d" stroke="#b9824a" stroke-width="2" stroke-linejoin="round"/><circle cx="46" cy="82" r="10" fill="#ffb3c7"/><circle cx="46" cy="70" r="8" fill="#8fd3ff"/><circle cx="49" cy="62" r="3" fill="#e8483b"/>',
    wand: '<path d="M53 90 L38 60" stroke="#7b5cd6" stroke-width="5" stroke-linecap="round"/>' + star(35, 53, 10, '#ffd23f') + '<circle cx="47" cy="47" r="2.2" fill="#fff"/><circle cx="25" cy="65" r="2.2" fill="#fff"/>',
    bananaBunch: '<g filter="drop-shadow(0 0 3px #ffd23f)">' + carrotPath(22, 58, .95, -14) + carrotPath(32, 55, .95, 2) + carrotPath(42, 59, .9, 18) + '</g><path d="M26 86 q12 7 24 0" stroke="#ffd23f" stroke-width="4" fill="none" stroke-linecap="round"/>',
    // ---------- v2.20 새 스티커 6종 ----------
    tiara: '<path d="M40 38 Q50 33 52 28 L56 16 Q60 22 64 10 Q68 22 72 16 L76 28 Q78 33 88 38 Q64 46 40 38 Z" fill="#ffe27a" stroke="#d9a400" stroke-width="2" stroke-linejoin="round"/><path d="M44 38 Q64 44 84 38" stroke="#ffb3d1" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="64" cy="12" r="5" fill="#ff8fb1" stroke="#d95c8a" stroke-width="1.6"/><circle cx="56" cy="24" r="3.2" fill="#8fd3ff" stroke="#4aa8d8" stroke-width="1.2"/><circle cx="72" cy="24" r="3.2" fill="#8fd3ff" stroke="#4aa8d8" stroke-width="1.2"/><circle cx="64" cy="38" r="3.2" fill="#ff8fb1"/><circle cx="48" cy="36" r="2.4" fill="#c7a6ff"/><circle cx="80" cy="36" r="2.4" fill="#c7a6ff"/>' + star(36, 26, 4, '#fff7c8') + star(92, 26, 4, '#fff7c8'),
    catEars: '<path d="M34 38 L40 8 L62 26 Z" fill="#ffc4d8" stroke="#d97ba0" stroke-width="2.2" stroke-linejoin="round"/><path d="M39 33 L42 16 L54 26 Z" fill="#ffe6f0"/><path d="M94 38 L88 8 L66 26 Z" fill="#ffc4d8" stroke="#d97ba0" stroke-width="2.2" stroke-linejoin="round"/><path d="M89 33 L86 16 L74 26 Z" fill="#ffe6f0"/><path d="M40 38 Q64 46 88 38" stroke="#d97ba0" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="64" cy="40" r="3.4" fill="#ff8fb1" stroke="#d95c8a" stroke-width="1.2"/>',
    magicwand: '<path d="M52 96 L42 68" stroke="#ff8fc0" stroke-width="5.5" stroke-linecap="round"/><path d="M52 96 L42 68" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="2 6"/>' + star(38, 54, 12.5, '#ffe27a') + heart(38, 55, 4.8, '#ff6fa5') + '<circle cx="25" cy="42" r="2.2" fill="#fff"/><circle cx="52" cy="44" r="2" fill="#8fd3ff"/><circle cx="22" cy="66" r="2" fill="#ffb3d6"/>',
    cottonCandy: '<path d="M46 78 L38 112 L54 112 Z" fill="#f6e7cf" stroke="#c9a97a" stroke-width="2" stroke-linejoin="round"/><path d="M45 84 L51 108 M49 82 L43 108" stroke="#d8b88a" stroke-width="1.4"/><circle cx="44" cy="68" r="12" fill="#ffc8e4"/><circle cx="31" cy="60" r="11" fill="#ffd6ec"/><circle cx="57" cy="58" r="12" fill="#ffb8da"/><circle cx="39" cy="48" r="12" fill="#ffd6ec"/><circle cx="53" cy="46" r="10" fill="#ffc8e4"/><circle cx="45" cy="38" r="9" fill="#ffe3f1"/><circle cx="34" cy="54" r="3" fill="#fff" opacity=".8"/><circle cx="52" cy="50" r="2.5" fill="#fff" opacity=".8"/>',
    fairyWings: '<g opacity=".95">' +
      '<path d="M84 70 C62 42 26 32 8 52 C-6 70 8 92 36 97 C58 101 74 86 84 78 Z" fill="#d9f1ff" stroke="#8cc6f2" stroke-width="2"/>' +
      '<path d="M84 82 C66 86 40 94 34 114 C28 133 48 142 64 129 C77 119 82 98 84 88 Z" fill="#ffe0f0" stroke="#f2a0c8" stroke-width="2"/>' +
      '<path d="M116 70 C138 42 174 32 192 52 C206 70 192 92 164 97 C142 101 126 86 116 78 Z" fill="#d9f1ff" stroke="#8cc6f2" stroke-width="2"/>' +
      '<path d="M116 82 C134 86 160 94 166 114 C172 133 152 142 136 129 C123 119 118 98 116 88 Z" fill="#ffe0f0" stroke="#f2a0c8" stroke-width="2"/>' +
      '<circle cx="42" cy="62" r="5" fill="#fff" opacity=".75"/><circle cx="58" cy="74" r="3" fill="#fff" opacity=".75"/><circle cx="52" cy="104" r="4" fill="#fff" opacity=".75"/>' +
      '<circle cx="158" cy="62" r="5" fill="#fff" opacity=".75"/><circle cx="142" cy="74" r="3" fill="#fff" opacity=".75"/><circle cx="148" cy="104" r="4" fill="#fff" opacity=".75"/>' +
      star(20, 44, 5.5, '#fff3a0') + star(180, 44, 5.5, '#fff3a0') + star(76, 46, 3.5, '#ffd6ec') + star(124, 46, 3.5, '#ffd6ec') +
      '</g>',
    berryCake: '<ellipse cx="100" cy="148" rx="46" ry="9" fill="#00000014"/><ellipse cx="100" cy="142" rx="44" ry="9" fill="#ffffff" stroke="#e3d2e8" stroke-width="2"/>' +
      '<rect x="66" y="98" width="68" height="44" rx="7" fill="#ffe9c2" stroke="#e0b274" stroke-width="2"/>' +
      '<rect x="66" y="108" width="68" height="8" fill="#ffb3c9"/><rect x="66" y="124" width="68" height="8" fill="#ffb3c9"/>' +
      '<rect x="66" y="88" width="68" height="14" rx="7" fill="#fffaf3" stroke="#f0c6d6" stroke-width="2"/>' +
      '<circle cx="78" cy="86" r="9" fill="#fffaf3" stroke="#f0c6d6" stroke-width="2"/><circle cx="100" cy="82" r="10" fill="#fffaf3" stroke="#f0c6d6" stroke-width="2"/><circle cx="122" cy="86" r="9" fill="#fffaf3" stroke="#f0c6d6" stroke-width="2"/>' +
      '<circle cx="73" cy="100" r="5" fill="#fffaf3" stroke="#f0c6d6" stroke-width="1.6"/><circle cx="100" cy="103" r="6" fill="#fffaf3" stroke="#f0c6d6" stroke-width="1.6"/><circle cx="127" cy="100" r="5" fill="#fffaf3" stroke="#f0c6d6" stroke-width="1.6"/>' +
      strawberry(77, 68, 0.8) + strawberry(123, 68, 0.8) + strawberry(100, 62, 1.15)
  };
  // 머리 아이템을 새 콩이 머리에 맞추는 변환 (예전 머리중심 60,68 -> 104,62, 1.15배)
  const SLOT_TF = { head: 'translate(31 -11.7) scale(1.22)' };
  const BACK_BEHIND = { cape: 1, wings: 1, angel: 1, rainbowCape: 1 };

  // ---------- 마당 꾸미기 (홈 화면 배경 소품) ----------
  const P = {
    duck: { pos: 'left:4%;bottom:6px;width:16%', vb: '0 0 60 50', svg: '<ellipse cx="30" cy="36" rx="24" ry="12" fill="#ffd23f"/><circle cx="40" cy="20" r="11" fill="#ffd23f"/><path d="M50 20 l9 2 l-9 4z" fill="#ff8a3d"/><circle cx="43" cy="17" r="2" fill="#222"/><path d="M14 32 q10 -8 20 0" stroke="#e6b800" stroke-width="2" fill="none"/>' },
    yuzuBath: { pos: 'left:28%;bottom:2px;width:44%', vb: '0 0 160 44', svg: '<path d="M0 40 q80 -14 160 0 v4 h-160z" fill="#a9744a"/>' + [14, 46, 80, 114, 146].map((x) => '<path d="M' + x + ' 30 q-6 -12 -10 -18 M' + x + ' 30 q0 -14 2 -22 M' + x + ' 30 q6 -12 12 -16" stroke="#4caf50" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M' + (x - 8) + ' 32 q8 -6 16 0 l-6 10 q-2 3 -4 0z" fill="#ff8a3d" stroke="#d9631a" stroke-width="1.5"/>').join('') },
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
    if (P[id]) return { space: P[id].vb, inner: P[id].svg };
    if (W[id]) return { space: '0 0 200 160', inner: W[id] };
    return null;
  }
  const DEF_BOX = { head: [24, -14, 152, 94], face: [50, 30, 104, 76], neck: [58, 62, 90, 60], back: [20, 40, 160, 130], hand: [0, 30, 170, 130], bg: [0, 0, 200, 160] };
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
  const STK_POS = { head: [39, 43], face: [39, 52], neck: [39, 61], back: [39, 57], hand: [30, 68], bg: [50, 55] };
  const STK_W = { head: 24, face: 24, neck: 22, back: 26, hand: 18, bg: 28 };

  // 콩이: PNG 몸 + 꾸미기 SVG 레이어
  const KONGI_X = 42.4, KONGI_Y = 18.9, KONGI_W = 113.1, KONGI_H = 131.9;
  function capy(opts) {
    opts = opts || {};
    let wear = opts.wear || {};
    if (typeof wear === 'string') wear = wear ? { head: wear } : {};
    if (opts.hat) wear = { head: opts.hat }; // 예전 방식
    const g = slot => (wear[slot] && W[wear[slot]] ? '<g class="w-' + slot + '"' + (SLOT_TF[slot] ? ' transform="' + SLOT_TF[slot] + '"' : '') + '>' + W[wear[slot]] + '</g>' : '');
    const behind = wear.back && BACK_BEHIND[wear.back] ? g('back') : '';
    const onBack = wear.back && !BACK_BEHIND[wear.back] ? g('back') : '';
    const happy = opts.mood === 'happy';
    const img = 'assets/kongi-' + (happy ? 'happy' : 'idle') + '.png';
    return '<svg viewBox="' + (opts.view || '0 -20 200 180') + '" role="img" aria-label="아기돼지 콩이" class="capy">' +
      '<ellipse class="svgsh" cx="100" cy="152" rx="56" ry="7" fill="#0002"/>' + behind +
      '<image class="fr" href="' + img + '" xlink:href="' + img + '" x="' + KONGI_X + '" y="' + KONGI_Y + '" width="' + KONGI_W + '" height="' + KONGI_H + '" preserveAspectRatio="none"/>' +
      '<image class="hp" href="assets/kongi-happy.png" xlink:href="assets/kongi-happy.png" x="' + KONGI_X + '" y="' + KONGI_Y + '" width="' + KONGI_W + '" height="' + KONGI_H + '" preserveAspectRatio="none"/>' +
      '<image class="bk" href="assets/kongi-back.png" xlink:href="assets/kongi-back.png" x="' + KONGI_X + '" y="' + KONGI_Y + '" width="' + KONGI_W + '" height="' + KONGI_H + '" preserveAspectRatio="none"/>' +
      onBack + g('neck') + g('face') + g('head') + g('hand') + '</svg>';
  }
  // 깡총이: PNG 몸 (당근을 들고 손 흔드는 모습)
  const AXO_X = 19.9, AXO_Y = -8, AXO_W = 90.3, AXO_H = 118;
  function axo(opts) {
    opts = opts || {};
    return '<svg viewBox="0 -8 130 118" role="img" aria-label="토끼 깡총이" class="axo">' +
      '<image class="fr" href="assets/kkangchong.png" xlink:href="assets/kkangchong.png" x="' + AXO_X + '" y="' + AXO_Y + '" width="' + AXO_W + '" height="' + AXO_H + '" preserveAspectRatio="none"/>' +
      '<image class="bk" href="assets/kkangchong-back.png" xlink:href="assets/kkangchong-back.png" x="' + AXO_X + '" y="' + AXO_Y + '" width="' + AXO_W + '" height="' + AXO_H + '" preserveAspectRatio="none"/>' +
      (opts.cheer ? '<g class="spark">' + star(111, 30, 5, '#ffd23f') + star(120, 46, 3, '#ff9fba') + star(18, 40, 3.5, '#ffd23f') + '</g>' : '') +
      '</svg>';
  }
  function banana(size) {
    size = size || 22;
    return '<svg viewBox="4.5 0 30 46" width="' + size + '" height="' + size + '" aria-hidden="true" class="ban">' + carrotPath(2, 4, 1, 0) + '</svg>';
  }
  // 가격: 하루 약 15당근. 싼 것은 바로, 비싼 것은 몇 주 모아야 살 수 있게.
  // need: 당근 말고 조건으로 여는 특별 아이템 (streak=가장 긴 연속 학습일, mastered=익힌 단계 수)
  const SLOTS = [['head', '머리'], ['face', '얼굴'], ['neck', '목'], ['back', '등'], ['hand', '손'], ['bg', '마당']];
  const SHOP = [
    { id: 'leaf', slot: 'head', name: '새싹 머리핀', price: 10 },
    { id: 'starCheek', slot: 'face', name: '반짝 별 스티커', price: 12 },
    { id: 'ribbon', slot: 'head', name: '분홍 리본', price: 15 },
    { id: 'pencil', slot: 'hand', name: '연필', price: 18 },
    { id: 'duck', slot: 'bg', name: '노란 병아리', price: 20 },
    { id: 'bowtie', slot: 'neck', name: '나비넥타이', price: 20 },
    { id: 'catEars', slot: 'head', name: '고양이 귀', price: 20, isNew: true },
    { id: 'yuzu', slot: 'head', name: '귤 머리핀', price: 25 },
    { id: 'glasses', slot: 'face', name: '동그란 안경', price: 25 },
    { id: 'cottonCandy', slot: 'hand', name: '솜사탕', price: 25, isNew: true },
    { id: 'flower', slot: 'head', name: '꽃 화관', price: 30 },
    { id: 'bell', slot: 'neck', name: '방울 목걸이', price: 30 },
    { id: 'magicwand', slot: 'hand', name: '반짝 요술봉', price: 30, isNew: true },
    { id: 'towel', slot: 'head', name: '꽃무늬 머릿수건', price: 35 },
    { id: 'yuzuBath', slot: 'bg', name: '당근 밭', price: 35 },
    { id: 'balloon', slot: 'hand', name: '분홍 풍선', price: 35 },
    { id: 'tiara', slot: 'head', name: '티아라 왕관', price: 35, isNew: true },
    { id: 'mustache', slot: 'face', name: '멋쟁이 콧수염', price: 40 },
    { id: 'party', slot: 'head', name: '고깔모자', price: 40 },
    { id: 'berryCake', slot: 'bg', name: '딸기케이크', price: 40, isNew: true },
    { id: 'scarf', slot: 'neck', name: '빨간 목도리', price: 45 },
    { id: 'iceCream', slot: 'hand', name: '아이스크림', price: 45 },
    { id: 'fairyWings', slot: 'back', name: '요정 날개', price: 45, isNew: true },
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
  const VIEW = { head: '34 -22 140 140', face: '58 34 104 84', neck: '62 70 84 64' };
  root.Art = { VIEW, capy, axo, banana, prop, props, item, itemRatio, STK_POS, STK_W, SHOP, SLOTS, rarity };
})(this);
