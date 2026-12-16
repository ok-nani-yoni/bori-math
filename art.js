/* 캐릭터 그림 (오리지널 SVG): 카피바라 '보리', 우파루파 '몽글이', 바나나, 꾸미기 소품 */
(function (root) {
  'use strict';
  const HATS = {
    flower: '<g><circle cx="44" cy="40" r="7" fill="#ff8fb1"/><circle cx="58" cy="33" r="7" fill="#ffd23f"/><circle cx="73" cy="32" r="7" fill="#8fd3ff"/><circle cx="87" cy="38" r="7" fill="#ff8fb1"/><circle cx="44" cy="40" r="2.6" fill="#fff6"/><circle cx="58" cy="33" r="2.6" fill="#fff6"/><circle cx="73" cy="32" r="2.6" fill="#fff6"/><circle cx="87" cy="38" r="2.6" fill="#fff6"/></g>',
    scarf: '<g><path d="M78 92 q22 14 48 4 l2 12 q-28 12 -52 -4z" fill="#e8483b"/><path d="M104 102 l6 26 l10 -3 l-5 -24z" fill="#c9362b"/></g>',
    straw: '<g><ellipse cx="64" cy="38" rx="42" ry="9" fill="#e9c46a"/><path d="M40 37 q3 -26 24 -26 q21 0 24 26z" fill="#f4d58d"/><rect x="41" y="29" width="46" height="6" fill="#e8483b"/></g>',
    crown: '<g><path d="M44 40 l4 -24 l11 13 l7 -17 l7 17 l11 -13 l4 24z" fill="#ffc83d" stroke="#d99a00" stroke-width="2" stroke-linejoin="round"/><circle cx="66" cy="31" r="3.5" fill="#e8483b"/></g>',
    leaf: '<g><path d="M60 30 q-4 -20 14 -26 q4 18 -14 26z" fill="#5cbf6a"/><path d="M60 30 q6 -10 12 -22" stroke="#3a8c46" stroke-width="2" fill="none"/></g>'
  };
  function capy(opts) {
    opts = opts || {};
    const hat = opts.hat && HATS[opts.hat] ? HATS[opts.hat] : '';
    const happy = opts.mood === 'happy';
    const eye = happy
      ? '<path d="M62 60 q5 -6 10 0" stroke="#3b2414" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
      : '<circle cx="67" cy="60" r="4.6" fill="#3b2414"/><circle cx="68.6" cy="58.4" r="1.6" fill="#fff"/>';
    return '<svg viewBox="0 0 200 160" role="img" aria-label="카피바라 보리" class="capy">' +
      '<ellipse cx="104" cy="150" rx="74" ry="8" fill="#0002"/>' +
      '<rect x="54" y="118" width="20" height="30" rx="9" fill="#8a5a33"/><rect x="138" y="118" width="20" height="30" rx="9" fill="#8a5a33"/>' +
      '<ellipse cx="112" cy="100" rx="72" ry="46" fill="#b07a47"/>' +
      '<rect x="78" y="122" width="20" height="28" rx="9" fill="#a06d3f"/><rect x="156" y="120" width="18" height="28" rx="9" fill="#a06d3f"/>' +
      '<path d="M120 70 q30 -6 50 10" stroke="#9c6a3c" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>' +
      '<ellipse cx="62" cy="70" rx="44" ry="36" fill="#bd8653"/>' +
      '<rect x="12" y="56" width="58" height="44" rx="21" fill="#a8723f"/>' +
      '<ellipse cx="28" cy="70" rx="5" ry="3.2" fill="#3b2414"/><ellipse cx="44" cy="70" rx="5" ry="3.2" fill="#3b2414"/>' +
      '<path d="M28 88 q8 6 16 0" stroke="#3b2414" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="86" cy="42" rx="9" ry="7" fill="#8a5a33"/><ellipse cx="86" cy="43" rx="4.5" ry="3.5" fill="#6b4224"/>' +
      eye +
      '<ellipse cx="78" cy="78" rx="8" ry="5" fill="#ff9aa2" opacity=".55"/>' +
      hat + '</svg>';
  }
  function axo(opts) {
    opts = opts || {};
    const g = (x, y, r) => '<path d="M' + x + ' ' + y + ' l' + (r * 14) + ' -10" stroke="#e8609a" stroke-width="7" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 130 110" role="img" aria-label="우파루파 몽글이" class="axo">' +
      '<path d="M86 70 q34 4 40 -14 q-6 26 -40 26z" fill="#f7a8c4"/>' +
      '<ellipse cx="72" cy="78" rx="30" ry="18" fill="#f7a8c4"/>' +
      g(30, 30, -1) + g(28, 44, -1.2) + g(32, 58, -1) + g(94, 30, 1) + g(96, 44, 1.2) + g(92, 58, 1) +
      '<ellipse cx="62" cy="48" rx="34" ry="28" fill="#fbbfd4"/>' +
      '<circle cx="50" cy="46" r="4.4" fill="#3b2232"/><circle cx="74" cy="46" r="4.4" fill="#3b2232"/>' +
      '<circle cx="51.4" cy="44.6" r="1.5" fill="#fff"/><circle cx="75.4" cy="44.6" r="1.5" fill="#fff"/>' +
      '<path d="M54 58 q8 7 16 0" stroke="#3b2232" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="42" cy="56" rx="5" ry="3" fill="#ff7aa8" opacity=".6"/><ellipse cx="82" cy="56" rx="5" ry="3" fill="#ff7aa8" opacity=".6"/>' +
      (opts.cheer ? '<path d="M100 84 l14 -18" stroke="#f7a8c4" stroke-width="7" stroke-linecap="round"/><circle cx="116" cy="63" r="6" fill="#ffd23f"/>' : '<ellipse cx="96" cy="88" rx="8" ry="5" fill="#f7a8c4"/>') +
      '<ellipse cx="48" cy="92" rx="8" ry="5" fill="#f7a8c4"/></svg>';
  }
  function banana(size) {
    size = size || 22;
    return '<svg viewBox="0 0 40 40" width="' + size + '" height="' + size + '" aria-hidden="true" class="ban">' +
      '<path d="M8 10 q-2 18 12 24 q10 4 16 -2 q-14 0 -20 -10 q-4 -6 -3 -13z" fill="#ffd23f" stroke="#d9a400" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M8 10 l-1 -5 l4 0 l0 5z" fill="#6b4224"/></svg>';
  }
  const SHOP = [
    { id: 'leaf', name: '새싹 머리핀', price: 15 },
    { id: 'flower', name: '꽃 화관', price: 30 },
    { id: 'scarf', name: '빨간 목도리', price: 50 },
    { id: 'straw', name: '밀짚모자', price: 80 },
    { id: 'crown', name: '반짝 왕관', price: 150 }
  ];
  root.Art = { capy, axo, banana, SHOP };
})(this);
