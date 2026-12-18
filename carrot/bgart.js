/* 콩이 연산 꾸미기 배경 3종 SVG 풍경 — 0 당근밭 · 1 딸기 소풍 · 2 무지개 구름 (미리보기 시안에서 추출) */
window.BGArt = [
  /* 4. 당근밭 */
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="carrot-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d7f0ff"/>
      <stop offset="60%" stop-color="#eef9ff"/>
      <stop offset="100%" stop-color="#fff8e8"/>
    </linearGradient>
    <linearGradient id="carrot-hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c9e8b0"/>
      <stop offset="100%" stop-color="#b1d893"/>
    </linearGradient>
    <linearGradient id="carrot-field" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c89e76"/>
      <stop offset="100%" stop-color="#b58860"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#carrot-sky)"/>
  <g fill="#ffffff" opacity="0.92">
    <path d="M112 106 C112 88 134 78 150 88 C162 68 196 68 208 88 C226 84 242 96 240 112 C238 122 118 122 112 106 Z"/>
    <path d="M545 112 C545 96 564 88 580 96 C592 78 622 78 634 96 C650 92 664 104 662 118 C660 128 552 128 545 112 Z"/>
  </g>
  <path d="M-20 302 Q180 232 390 286 Q600 226 820 284 L820 380 L-20 380 Z" fill="url(#carrot-hill)"/>
  <g transform="translate(625, 250)">
    <rect x="-44" y="0" width="88" height="56" rx="4" fill="#f09a8e"/>
    <polygon points="-54,4 0,-38 54,4" fill="#e0796d"/>
    <rect x="-14" y="20" width="28" height="36" rx="3" fill="#fff2e2"/>
    <line x1="-14" y1="20" x2="14" y2="56" stroke="#e0a99f" stroke-width="2.5"/>
    <line x1="14" y1="20" x2="-14" y2="56" stroke="#e0a99f" stroke-width="2.5"/>
    <rect x="-10" y="-12" width="20" height="16" rx="2" fill="#fff6eb"/>
  </g>
  <g>
    <rect x="-10" y="302" width="820" height="8" rx="4" fill="#d9b289"/>
    <rect x="-10" y="324" width="820" height="8" rx="4" fill="#cfa478"/>
    <g fill="#e6c39c" stroke="#c99f73" stroke-width="1">
      <rect x="28" y="286" width="16" height="56" rx="4"/>
      <rect x="108" y="286" width="16" height="56" rx="4"/>
      <rect x="188" y="286" width="16" height="56" rx="4"/>
      <rect x="268" y="286" width="16" height="56" rx="4"/>
      <rect x="348" y="286" width="16" height="56" rx="4"/>
      <rect x="428" y="286" width="16" height="56" rx="4"/>
      <rect x="508" y="286" width="16" height="56" rx="4"/>
      <rect x="588" y="286" width="16" height="56" rx="4"/>
      <rect x="668" y="286" width="16" height="56" rx="4"/>
      <rect x="748" y="286" width="16" height="56" rx="4"/>
    </g>
  </g>
  <path d="M-20 338 Q200 326 400 334 Q600 342 820 330 L820 388 L-20 388 Z" fill="#a8d68b"/>
  <path d="M-20 368 Q200 356 400 364 Q600 372 820 360 L820 510 L-20 510 Z" fill="url(#carrot-field)"/>
  <g fill="#a67952" opacity="0.55">
    <ellipse cx="400" cy="396" rx="430" ry="14"/>
    <ellipse cx="400" cy="442" rx="450" ry="16"/>
    <ellipse cx="400" cy="488" rx="470" ry="18"/>
  </g>
  <g>
    <g transform="translate(110, 396)">
      <path d="M-2 0 Q-12 -18 -2 -26 Q4 -12 0 0 Z" fill="#7ec468"/>
      <path d="M2 0 Q12 -18 4 -28 Q-2 -12 0 0 Z" fill="#92d67c"/>
      <ellipse cx="0" cy="2" rx="14" ry="8" fill="#ff9642"/>
    </g>
    <g transform="translate(212, 398)">
      <path d="M-2 0 Q-10 -16 -2 -24 Q4 -12 0 0 Z" fill="#7ec468"/>
      <path d="M2 0 Q10 -16 4 -24 Q-2 -12 0 0 Z" fill="#92d67c"/>
      <ellipse cx="0" cy="2" rx="13" ry="7.5" fill="#ff9642"/>
    </g>
    <g transform="translate(592, 398)">
      <path d="M-2 0 Q-12 -18 -2 -26 Q4 -12 0 0 Z" fill="#7ec468"/>
      <path d="M2 0 Q12 -18 4 -28 Q-2 -12 0 0 Z" fill="#92d67c"/>
      <ellipse cx="0" cy="2" rx="14" ry="8" fill="#ff9642"/>
    </g>
    <g transform="translate(692, 396)">
      <path d="M-2 0 Q-10 -16 -2 -24 Q4 -12 0 0 Z" fill="#7ec468"/>
      <path d="M2 0 Q10 -16 4 -24 Q-2 -12 0 0 Z" fill="#92d67c"/>
      <ellipse cx="0" cy="2" rx="13" ry="7.5" fill="#ff9642"/>
    </g>
    <g transform="translate(154, 444)">
      <path d="M-2 0 Q-14 -22 -2 -30 Q4 -14 0 0 Z" fill="#7ec468"/>
      <path d="M2 0 Q14 -22 4 -32 Q-2 -14 0 0 Z" fill="#92d67c"/>
      <ellipse cx="0" cy="2" rx="17" ry="10" fill="#ff8d36"/>
    </g>
    <g transform="translate(646, 444)">
      <path d="M-2 0 Q-14 -22 -2 -30 Q4 -14 0 0 Z" fill="#7ec468"/>
      <path d="M2 0 Q14 -22 4 -32 Q-2 -14 0 0 Z" fill="#92d67c"/>
      <ellipse cx="0" cy="2" rx="17" ry="10" fill="#ff8d36"/>
    </g>
  </g>
  <g>
    <g transform="translate(62, 354)">
      <circle cx="0" cy="-5" r="3.5" fill="#fff"/>
      <circle cx="5" cy="0" r="3.5" fill="#fff"/>
      <circle cx="0" cy="5" r="3.5" fill="#fff"/>
      <circle cx="-5" cy="0" r="3.5" fill="#fff"/>
      <circle cx="0" cy="0" r="3" fill="#ffd46b"/>
    </g>
    <g transform="translate(744, 352)">
      <circle cx="0" cy="-5" r="3.5" fill="#fff"/>
      <circle cx="5" cy="0" r="3.5" fill="#fff"/>
      <circle cx="0" cy="5" r="3.5" fill="#fff"/>
      <circle cx="-5" cy="0" r="3.5" fill="#fff"/>
      <circle cx="0" cy="0" r="3" fill="#ffd46b"/>
    </g>
  </g>
</svg>`,
  /* 5. 딸기 소풍 */
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="sb-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffe4ee"/>
      <stop offset="55%" stop-color="#fff0e8"/>
      <stop offset="100%" stop-color="#fff8f0"/>
    </linearGradient>
    <linearGradient id="sb-hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#cbe8ba"/>
      <stop offset="100%" stop-color="#b1d99c"/>
    </linearGradient>
    <linearGradient id="sb-grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#b4e09e"/>
      <stop offset="100%" stop-color="#94cb7d"/>
    </linearGradient>
    <pattern id="sb-check" width="26" height="26" patternUnits="userSpaceOnUse">
      <rect width="26" height="26" fill="#ffffff"/>
      <rect width="13" height="26" fill="#ffc4d4" opacity="0.62"/>
      <rect width="26" height="13" fill="#ffc4d4" opacity="0.62"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="url(#sb-sky)"/>
  <circle cx="155" cy="108" r="44" fill="#fff7e6" opacity="0.72"/>
  <circle cx="155" cy="108" r="68" fill="#ffe6f0" opacity="0.4"/>
  <g fill="#ffffff" opacity="0.9">
    <path d="M510 102 C510 86 530 78 544 86 C556 68 588 68 600 86 C618 82 634 94 630 108 C628 118 516 118 510 102 Z"/>
    <path d="M235 128 C235 116 250 110 262 116 C272 104 294 106 302 118 C314 118 322 128 316 136 L242 136 C236 135 234 132 235 128 Z" opacity="0.72"/>
  </g>
  <path d="M-20 318 Q180 245 390 296 Q610 232 820 292 L820 420 L-20 420 Z" fill="url(#sb-hill)"/>
  <path d="M-20 352 Q200 338 400 348 Q600 358 820 342 L820 510 L-20 510 Z" fill="url(#sb-grass)"/>
  <g>
    <polygon points="246,386 556,386 644,472 158,472" fill="#7cb565" opacity="0.42"/>
    <polygon points="244,380 554,380 640,466 160,466" fill="url(#sb-check)" stroke="#f79bb5" stroke-width="4" stroke-linejoin="round"/>
  </g>
  <g>
    <circle cx="72" cy="368" r="46" fill="#82c276"/>
    <circle cx="128" cy="378" r="38" fill="#8fce82"/>
    <circle cx="48" cy="402" r="44" fill="#92d184"/>
    <circle cx="106" cy="408" r="40" fill="#7cbd70"/>
    <g fill="#f26b7a">
      <path d="M62 356 Q70 356 70 364 Q70 374 62 378 Q54 374 54 364 Q54 356 62 356 Z"/>
      <path d="M122 372 Q130 372 130 380 Q130 390 122 394 Q114 390 114 380 Q114 372 122 372 Z"/>
      <path d="M84 404 Q92 404 92 412 Q92 422 84 426 Q76 422 76 412 Q76 404 84 404 Z"/>
    </g>
    <g fill="#fff">
      <circle cx="96" cy="360" r="6"/>
      <circle cx="96" cy="360" r="2.3" fill="#ffd966"/>
      <circle cx="46" cy="396" r="5.5"/>
      <circle cx="46" cy="396" r="2" fill="#ffd966"/>
    </g>
  </g>
  <g>
    <circle cx="728" cy="368" r="46" fill="#82c276"/>
    <circle cx="672" cy="378" r="38" fill="#8fce82"/>
    <circle cx="752" cy="402" r="44" fill="#92d184"/>
    <circle cx="694" cy="408" r="40" fill="#7cbd70"/>
    <g fill="#f26b7a">
      <path d="M736 358 Q744 358 744 366 Q744 376 736 380 Q728 376 728 366 Q728 358 736 358 Z"/>
      <path d="M676 374 Q684 374 684 382 Q684 392 676 396 Q668 392 668 382 Q668 374 676 374 Z"/>
      <path d="M716 406 Q724 406 724 414 Q724 424 716 428 Q708 424 708 414 Q708 406 716 406 Z"/>
    </g>
    <g fill="#fff">
      <circle cx="702" cy="358" r="6"/>
      <circle cx="702" cy="358" r="2.3" fill="#ffd966"/>
      <circle cx="752" cy="396" r="5.5"/>
      <circle cx="752" cy="396" r="2" fill="#ffd966"/>
    </g>
  </g>
</svg>`,
  /* 6. 무지개 구름 */
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="rb-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dfe8ff"/>
      <stop offset="52%" stop-color="#f2ecff"/>
      <stop offset="100%" stop-color="#fff4fa"/>
    </linearGradient>
    <linearGradient id="rb-cloud-back" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#f5efff"/>
    </linearGradient>
    <linearGradient id="rb-cloud-front" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#fff6ec"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#rb-sky)"/>
  <g fill="none" stroke-linecap="round" opacity="0.58">
    <path d="M90 390 A310 270 0 0 1 710 390" stroke="#ffb3c1" stroke-width="18"/>
    <path d="M108 390 A292 252 0 0 1 692 390" stroke="#ffd6a5" stroke-width="18"/>
    <path d="M126 390 A274 234 0 0 1 674 390" stroke="#fff3b0" stroke-width="18"/>
    <path d="M144 390 A256 216 0 0 1 656 390" stroke="#caffbf" stroke-width="18"/>
    <path d="M162 390 A238 198 0 0 1 638 390" stroke="#bde0fe" stroke-width="18"/>
    <path d="M180 390 A220 180 0 0 1 620 390" stroke="#dec0f1" stroke-width="18"/>
  </g>
  <g fill="#ffe89e">
    <path class="star-twinkle" d="M150 116 L154 102 L158 116 L172 120 L158 124 L154 138 L150 124 L136 120 Z"/>
    <path class="star-twinkle star-delay-1" d="M644 104 L647 92 L650 104 L662 107 L650 110 L647 122 L644 110 L632 107 Z"/>
    <circle class="star-twinkle star-delay-2" cx="242" cy="84" r="4"/>
    <circle class="star-twinkle" cx="566" cy="78" r="3.5"/>
    <circle class="star-twinkle star-delay-1" cx="718" cy="186" r="4"/>
    <circle class="star-twinkle star-delay-2" cx="92" cy="206" r="3.5"/>
  </g>
  <g transform="translate(128, 250)" fill="#fff4f8" opacity="0.92">
    <path d="M0 10 C-18 -8 -36 10 0 36 C36 10 18 -8 0 10 Z"/>
  </g>
  <g transform="translate(672, 224) scale(0.88)" fill="#fff4f8" opacity="0.92">
    <path d="M0 10 C-18 -8 -36 10 0 36 C36 10 18 -8 0 10 Z"/>
  </g>
  <g fill="url(#rb-cloud-back)">
    <circle cx="80" cy="400" r="88"/>
    <circle cx="210" cy="390" r="82"/>
    <circle cx="345" cy="402" r="86"/>
    <circle cx="485" cy="394" r="90"/>
    <circle cx="620" cy="388" r="84"/>
    <circle cx="745" cy="402" r="88"/>
  </g>
  <g fill="url(#rb-cloud-front)">
    <circle cx="30" cy="462" r="82"/>
    <circle cx="155" cy="456" r="78"/>
    <circle cx="285" cy="464" r="84"/>
    <circle cx="415" cy="458" r="88"/>
    <circle cx="550" cy="464" r="82"/>
    <circle cx="680" cy="454" r="80"/>
    <circle cx="790" cy="468" r="84"/>
    <rect x="0" y="458" width="800" height="50"/>
  </g>
</svg>`
];
