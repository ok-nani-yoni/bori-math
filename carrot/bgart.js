/* 콩이 연산 꾸미기 배경 4종 SVG 풍경 — 0 당근밭 · 1 딸기 소풍 · 2 무지개 구름 · 3 해적선 (미리보기 시안에서 추출, 3번은 새로 그린 해적선) */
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
</svg>`,
  /* 7. 해적선 */
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="pir-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#b3e3ff"/>
      <stop offset="55%" stop-color="#d6f1ff"/>
      <stop offset="86%" stop-color="#f1fbff"/>
      <stop offset="100%" stop-color="#fff3d9"/>
    </linearGradient>
    <radialGradient id="pir-sun" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.95"/>
      <stop offset="55%" stop-color="#fff2b8" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#fff2b8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="pir-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8fdcef"/>
      <stop offset="45%" stop-color="#5fc2e0"/>
      <stop offset="100%" stop-color="#3d9fc6"/>
    </linearGradient>
    <linearGradient id="pir-deck" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e8bd88"/>
      <stop offset="100%" stop-color="#cb9561"/>
    </linearGradient>
    <linearGradient id="pir-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dfae7b"/>
      <stop offset="100%" stop-color="#bf8856"/>
    </linearGradient>
    <linearGradient id="pir-cabin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dcaa76"/>
      <stop offset="100%" stop-color="#c18b58"/>
    </linearGradient>
    <linearGradient id="pir-sail" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fffaf0"/>
      <stop offset="100%" stop-color="#ffe6bb"/>
    </linearGradient>
    <linearGradient id="pir-glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e6fbff"/>
      <stop offset="100%" stop-color="#93d7ee"/>
    </linearGradient>
    <radialGradient id="pir-lamp" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff3b0" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#ffd980" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="pir-foam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c9f0f9" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#8fdcef" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#pir-sky)"/>
  <circle cx="118" cy="80" r="86" fill="url(#pir-sun)"/>
  <circle cx="118" cy="80" r="38" fill="#fff8da" opacity="0.95"/>
  <g fill="#ffffff" opacity="0.92">
    <path d="M232 96 C232 78 254 70 270 78 C282 58 316 58 328 78 C346 74 362 86 360 100 C358 110 240 110 232 96 Z"/>
    <path d="M452 64 C452 50 470 44 484 50 C494 34 522 36 532 50 C546 48 558 58 554 70 C552 78 458 78 452 64 Z" opacity="0.9"/>
    <path d="M60 150 C60 140 74 134 86 140 C96 128 118 130 126 142 C138 142 146 150 142 158 L68 158 C62 157 58 154 60 150 Z" opacity="0.75"/>
  </g>
  <g fill="none" stroke="#6d93ad" stroke-width="3" stroke-linecap="round" opacity="0.8">
    <path d="M366 120 Q374 112 382 120 Q390 112 398 120"/>
    <path d="M408 104 Q414 98 420 104 Q426 98 432 104"/>
  </g>
  <!-- 먼 바다 위 작은 섬 -->
  <g>
    <path d="M206 252 Q252 222 304 236 Q336 226 372 252 Z" fill="#9fd3b3"/>
    <path d="M254 238 Q282 228 312 236" fill="none" stroke="#8bc3a1" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
    <path d="M298 236 L300 250" stroke="#8a6a48" stroke-width="3.5" stroke-linecap="round"/>
    <g fill="none" stroke="#6fae8a" stroke-width="4" stroke-linecap="round">
      <path d="M300 226 Q310 216 322 222"/>
      <path d="M300 226 Q290 214 278 222"/>
      <path d="M300 226 Q304 212 314 214"/>
    </g>
  </g>
  <!-- 맑은 바다와 반짝이는 파도 -->
  <rect x="0" y="250" width="800" height="250" fill="url(#pir-sea)"/>
  <rect x="0" y="250" width="800" height="26" fill="url(#pir-foam)"/>
  <g fill="none" stroke="#eafbff" stroke-width="4" stroke-linecap="round" opacity="0.75">
    <path d="M34 268 Q62 262 90 268 Q118 274 146 268"/>
    <path d="M300 272 Q330 266 360 272 Q390 278 420 272"/>
    <path d="M520 266 Q548 260 576 266 Q604 272 632 266"/>
    <path d="M690 274 Q714 269 738 274"/>
    <path d="M176 280 Q196 276 216 280"/>
    <path d="M28 300 Q48 296 68 300"/>
    <path d="M470 302 Q494 298 518 302"/>
    <path d="M716 298 Q736 294 756 298"/>
  </g>
  <g fill="#fffbe0">
    <path class="star-twinkle" d="M152 272 L155 263 L158 272 L167 275 L158 278 L155 287 L152 278 L143 275 Z"/>
    <path class="star-twinkle star-delay-2" d="M302 270 L304 263 L306 270 L313 272 L306 274 L304 281 L302 274 L295 272 Z"/>
    <circle class="star-twinkle star-delay-1" cx="232" cy="260" r="3.2"/>
    <circle class="star-twinkle star-delay-2" cx="446" cy="266" r="3"/>
    <circle class="star-twinkle" cx="596" cy="256" r="2.8"/>
    <circle class="star-twinkle star-delay-1" cx="748" cy="264" r="3.2"/>
    <circle class="star-twinkle star-delay-2" cx="56" cy="274" r="2.8"/>
    <circle class="star-twinkle" cx="64" cy="310" r="2.6" opacity="0.9"/>
    <circle class="star-twinkle star-delay-1" cx="142" cy="328" r="2.4" opacity="0.9"/>
    <circle class="star-twinkle star-delay-2" cx="302" cy="308" r="2.8" opacity="0.9"/>
    <circle class="star-twinkle" cx="462" cy="310" r="2.6" opacity="0.9"/>
    <circle class="star-twinkle star-delay-1" cx="544" cy="330" r="2.4" opacity="0.9"/>
    <circle class="star-twinkle star-delay-2" cx="702" cy="306" r="2.6" opacity="0.9"/>
  </g>
  <!-- 난간 -->
  <g>
    <rect x="-10" y="316" width="820" height="9" rx="4.5" fill="#b77f4d"/>
    <g fill="url(#pir-wood)" stroke="#a9733f" stroke-width="1.5">
      <rect x="20" y="292" width="24" height="52" rx="10"/>
      <rect x="100" y="292" width="24" height="52" rx="10"/>
      <rect x="180" y="292" width="24" height="52" rx="10"/>
      <rect x="260" y="292" width="24" height="52" rx="10"/>
      <rect x="340" y="292" width="24" height="52" rx="10"/>
      <rect x="420" y="292" width="24" height="52" rx="10"/>
      <rect x="500" y="292" width="24" height="52" rx="10"/>
      <rect x="580" y="292" width="24" height="52" rx="10"/>
      <rect x="660" y="292" width="24" height="52" rx="10"/>
      <rect x="740" y="292" width="24" height="52" rx="10"/>
      <rect x="820" y="292" width="24" height="52" rx="10"/>
    </g>
    <rect x="-10" y="288" width="820" height="14" rx="7" fill="#c08a58"/>
    <rect x="-10" y="289" width="820" height="5" rx="2.5" fill="#e6b885" opacity="0.85"/>
  </g>
  <!-- 나무 갑판 -->
  <path d="M-10 336 Q400 324 810 336 L810 510 L-10 510 Z" fill="url(#pir-deck)"/>
  <path d="M-10 336 Q400 324 810 336" fill="none" stroke="#f7d6a8" stroke-width="5" opacity="0.75"/>
  <g fill="none" stroke="#b47f4c" stroke-width="3" stroke-linecap="round" opacity="0.55">
    <path d="M-10 362 Q400 350 810 362"/>
    <path d="M-10 396 Q400 384 810 396"/>
    <path d="M-10 434 Q400 422 810 434"/>
    <path d="M-10 476 Q400 464 810 476"/>
  </g>
  <g fill="none" stroke="#a6723f" stroke-width="3" stroke-linecap="round" opacity="0.5">
    <path d="M150 340 L148 360"/>
    <path d="M470 335 L468 359"/>
    <path d="M700 340 L698 361"/>
    <path d="M70 366 L68 394"/>
    <path d="M330 360 L328 392"/>
    <path d="M600 364 L598 394"/>
    <path d="M200 398 L198 432"/>
    <path d="M480 396 L478 431"/>
    <path d="M740 398 L738 432"/>
    <path d="M110 436 L108 473"/>
    <path d="M380 434 L378 472"/>
    <path d="M640 436 L638 473"/>
    <path d="M260 478 L258 507"/>
    <path d="M530 476 L528 507"/>
  </g>
  <g fill="#9c6737" opacity="0.55">
    <circle cx="146" cy="356" r="2.4"/>
    <circle cx="466" cy="355" r="2.4"/>
    <circle cx="696" cy="357" r="2.4"/>
    <circle cx="64" cy="388" r="2.4"/>
    <circle cx="324" cy="386" r="2.4"/>
    <circle cx="594" cy="388" r="2.4"/>
    <circle cx="194" cy="424" r="2.4"/>
    <circle cx="474" cy="423" r="2.4"/>
    <circle cx="734" cy="424" r="2.4"/>
    <circle cx="104" cy="464" r="2.4"/>
    <circle cx="374" cy="463" r="2.4"/>
    <circle cx="634" cy="464" r="2.4"/>
  </g>
  <!-- 돛대와 돛 -->
  <g>
    <path d="M488 154 L616 154 L616 274 Q552 292 488 274 Z" fill="url(#pir-sail)" stroke="#e7c28c" stroke-width="2.5"/>
    <g fill="none" stroke="#f0d3a2" stroke-width="2" opacity="0.85">
      <path d="M520 156 L520 281"/>
      <path d="M552 156 L552 285"/>
      <path d="M584 156 L584 281"/>
    </g>
    <path d="M552 200 C538 188 522 202 552 222 C582 202 566 188 552 200 Z" fill="#f7a08f" opacity="0.85"/>
    <path d="M640 154 L792 154 L792 274 Q716 292 640 274 Z" fill="url(#pir-sail)" stroke="#e7c28c" stroke-width="2.5"/>
    <g fill="none" stroke="#f0d3a2" stroke-width="2" opacity="0.85">
      <path d="M678 156 L678 281"/>
      <path d="M716 156 L716 285"/>
      <path d="M754 156 L754 281"/>
    </g>
    <rect x="478" y="142" width="320" height="14" rx="7" fill="#b9804c"/>
    <rect x="478" y="143" width="320" height="5" rx="2.5" fill="#e4b681" opacity="0.85"/>
    <rect x="614" y="44" width="26" height="304" rx="13" fill="#b47c49"/>
    <rect x="619" y="50" width="7" height="292" rx="3.5" fill="#ddab77" opacity="0.7"/>
    <rect x="612" y="226" width="30" height="7" rx="3.5" fill="#8f5d35"/>
    <rect x="612" y="300" width="30" height="7" rx="3.5" fill="#8f5d35"/>
    <g>
      <path d="M640 48 C684 40 730 64 780 54 L776 108 C730 118 686 96 640 104 Z" fill="#3b4259" stroke="#2c3246" stroke-width="3" stroke-linejoin="round"/>
      <g stroke="#fff7e8" stroke-width="6.5" stroke-linecap="round">
        <line x1="666" y1="56" x2="724" y2="101"/>
        <line x1="724" y1="56" x2="666" y2="101"/>
      </g>
      <circle cx="695" cy="78" r="21" fill="#fff7e8"/>
      <rect x="684" y="91" width="22" height="13" rx="5" fill="#fff7e8"/>
      <circle cx="688" cy="76" r="4.2" fill="#3b4259"/>
      <circle cx="702" cy="76" r="4.2" fill="#3b4259"/>
      <path d="M690 87 Q695 91 700 87" fill="none" stroke="#3b4259" stroke-width="2.5" stroke-linecap="round"/>
    </g>
  </g>
  <!-- 선실 -->
  <g>
    <rect x="-12" y="208" width="196" height="140" fill="url(#pir-cabin)"/>
    <g stroke="#b07b4a" stroke-width="2.5" opacity="0.55">
      <line x1="38" y1="212" x2="38" y2="346"/>
      <line x1="86" y1="212" x2="86" y2="346"/>
      <line x1="134" y1="212" x2="134" y2="346"/>
    </g>
    <rect x="-22" y="188" width="216" height="24" rx="10" fill="#e98574"/>
    <rect x="-22" y="190" width="216" height="6" rx="3" fill="#f8ab9b" opacity="0.85"/>
    <rect x="-22" y="208" width="216" height="5" rx="2" fill="#cf6e5f" opacity="0.6"/>
    <circle cx="88" cy="273" r="43" fill="#9c6839"/>
    <circle cx="88" cy="273" r="33" fill="url(#pir-glass)"/>
    <path d="M67 262 Q75 250 90 248" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    <rect x="84" y="240" width="8" height="66" fill="#9c6839"/>
    <rect x="55" y="269" width="66" height="8" fill="#9c6839"/>
    <circle cx="88" cy="273" r="43" fill="none" stroke="#b77c46" stroke-width="2" opacity="0.7"/>
    <g fill="#f3cd7a">
      <circle cx="88" cy="230" r="2.6"/>
      <circle cx="125" cy="248" r="2.6"/>
      <circle cx="125" cy="298" r="2.6"/>
      <circle cx="88" cy="316" r="2.6"/>
      <circle cx="51" cy="298" r="2.6"/>
      <circle cx="51" cy="248" r="2.6"/>
    </g>
    <line x1="154" y1="196" x2="154" y2="216" stroke="#8f5d35" stroke-width="3"/>
    <circle cx="154" cy="234" r="30" fill="url(#pir-lamp)"/>
    <rect x="145" y="216" width="18" height="26" rx="5" fill="#ffe58f" stroke="#a66a3a" stroke-width="2.5"/>
    <rect x="142" y="213" width="24" height="5" rx="2.5" fill="#8f5d35"/>
    <rect x="142" y="240" width="24" height="5" rx="2.5" fill="#8f5d35"/>
  </g>
  <!-- 나무통 -->
  <g transform="translate(206, 342)">
    <ellipse cx="0" cy="4" rx="23" ry="6" fill="#a9733f" opacity="0.35"/>
    <rect x="-18" y="-44" width="36" height="46" rx="10" fill="#cf9968" stroke="#a9733f" stroke-width="2"/>
    <rect x="-18" y="-32" width="36" height="5" fill="#8f5d35"/>
    <rect x="-18" y="-14" width="36" height="5" fill="#8f5d35"/>
    <ellipse cx="0" cy="-44" rx="17" ry="5" fill="#e7bd8e" stroke="#a9733f" stroke-width="2"/>
  </g>
  <!-- 밧줄 뭉치 -->
  <g transform="translate(86, 428)" fill="none" stroke-linecap="round">
    <ellipse cx="0" cy="0" rx="34" ry="13" stroke="#b9804b" stroke-width="7"/>
    <ellipse cx="0" cy="-1" rx="22" ry="8" stroke="#d9aa76" stroke-width="6"/>
    <ellipse cx="0" cy="-2" rx="10" ry="4" stroke="#b9804b" stroke-width="5"/>
  </g>
  <!-- 보물상자 -->
  <g transform="translate(726, 384)">
    <ellipse cx="0" cy="36" rx="64" ry="11" fill="#a9733f" opacity="0.4"/>
    <circle cx="-54" cy="32" r="8" fill="#ffd45e" stroke="#dfa93c" stroke-width="2"/>
    <circle cx="-42" cy="38" r="8" fill="#ffe184" stroke="#dfa93c" stroke-width="2"/>
    <circle cx="52" cy="38" r="7" fill="#ffd45e" stroke="#dfa93c" stroke-width="2"/>
    <rect x="-50" y="-2" width="100" height="40" rx="9" fill="#b47c4f" stroke="#8f5d35" stroke-width="2.5"/>
    <rect x="-22" y="-2" width="10" height="40" fill="#f0c15b"/>
    <rect x="12" y="-2" width="10" height="40" fill="#f0c15b"/>
    <path d="M-50 -2 Q-50 -34 0 -34 Q50 -34 50 -2 Z" fill="#cb9463" stroke="#8f5d35" stroke-width="2.5"/>
    <rect x="-9" y="-8" width="18" height="20" rx="5" fill="#f4c95e" stroke="#b78637" stroke-width="2"/>
    <circle cx="0" cy="0" r="3" fill="#8a5b2e"/>
    <rect x="-1.5" y="2" width="3" height="6" rx="1.5" fill="#8a5b2e"/>
  </g>
  <g fill="#fffbe0">
    <path class="star-twinkle" d="M782 338 L784 331 L786 338 L793 340 L786 342 L784 349 L782 342 L775 340 Z"/>
    <path class="star-twinkle star-delay-1" d="M676 352 L678 346 L680 352 L686 354 L680 356 L678 362 L676 356 L670 354 Z"/>
  </g>
</svg>`
];
