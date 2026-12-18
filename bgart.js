/* 보리 연산 꾸미기 배경 3종 SVG 풍경 — 0 보리 온천 · 1 피크닉 · 2 별빛 캠핑 (미리보기 시안에서 추출) */
window.BGArt = [
  /* 1. 보리 온천 */
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="onsen-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff4e6"/>
      <stop offset="55%" stop-color="#ffe7d1"/>
      <stop offset="100%" stop-color="#ffd9bd"/>
    </linearGradient>
    <linearGradient id="onsen-mtn1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d5e2d0"/>
      <stop offset="100%" stop-color="#bdd1b8"/>
    </linearGradient>
    <linearGradient id="onsen-mtn2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bfd3b9"/>
      <stop offset="100%" stop-color="#a5be9f"/>
    </linearGradient>
    <linearGradient id="onsen-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bce7ea"/>
      <stop offset="45%" stop-color="#98d5dd"/>
      <stop offset="100%" stop-color="#7ec4cf"/>
    </linearGradient>
    <linearGradient id="onsen-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f0e2cf"/>
      <stop offset="100%" stop-color="#e3cfb5"/>
    </linearGradient>
    <linearGradient id="onsen-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dfb88e"/>
      <stop offset="100%" stop-color="#c99c6e"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#onsen-sky)"/>
  <circle cx="630" cy="118" r="46" fill="#fff7e6" opacity="0.72"/>
  <circle cx="630" cy="118" r="68" fill="#fff7e6" opacity="0.28"/>
  <g fill="#ffffff" opacity="0.72">
    <path d="M120 112 C120 96 142 90 156 100 C166 86 196 86 206 102 C222 100 232 114 224 126 C218 134 128 134 120 112 Z"/>
    <path d="M510 88 C510 78 525 74 535 80 C544 70 564 72 570 84 C582 84 588 94 580 102 L516 102 C510 100 508 93 510 88 Z" opacity="0.65"/>
  </g>
  <path d="M-20 300 Q120 190 280 250 Q430 165 590 242 Q710 198 820 265 L820 340 L-20 340 Z" fill="url(#onsen-mtn1)"/>
  <path d="M-20 318 Q180 225 360 282 Q540 218 720 278 Q780 258 820 280 L820 360 L-20 360 Z" fill="url(#onsen-mtn2)"/>
  <g>
    <rect x="-10" y="274" width="820" height="10" rx="5" fill="#c79a6b"/>
    <rect x="-10" y="308" width="820" height="10" rx="5" fill="#bc8f61"/>
    <g fill="url(#onsen-wood)" stroke="#c39567" stroke-width="1">
      <rect x="18" y="252" width="38" height="82" rx="8"/>
      <rect x="64" y="256" width="38" height="78" rx="8"/>
      <rect x="110" y="250" width="38" height="84" rx="8"/>
      <rect x="156" y="255" width="38" height="79" rx="8"/>
      <rect x="202" y="251" width="38" height="83" rx="8"/>
      <rect x="248" y="256" width="38" height="78" rx="8"/>
      <rect x="294" y="252" width="38" height="82" rx="8"/>
      <rect x="340" y="255" width="38" height="79" rx="8"/>
      <rect x="386" y="251" width="38" height="83" rx="8"/>
      <rect x="432" y="256" width="38" height="78" rx="8"/>
      <rect x="478" y="252" width="38" height="82" rx="8"/>
      <rect x="524" y="255" width="38" height="79" rx="8"/>
      <rect x="570" y="251" width="38" height="83" rx="8"/>
      <rect x="616" y="256" width="38" height="78" rx="8"/>
      <rect x="662" y="252" width="38" height="82" rx="8"/>
      <rect x="708" y="256" width="38" height="78" rx="8"/>
      <rect x="754" y="251" width="38" height="83" rx="8"/>
    </g>
  </g>
  <path d="M-20 326 Q200 314 400 322 Q600 330 820 318 L820 510 L-20 510 Z" fill="url(#onsen-ground)"/>
  <ellipse cx="400" cy="418" rx="305" ry="74" fill="#d9c6b0"/>
  <ellipse cx="400" cy="422" rx="285" ry="64" fill="url(#onsen-water)"/>
  <g fill="none" stroke="#e8fbff" stroke-width="4" stroke-linecap="round" opacity="0.65">
    <path d="M235 412 Q275 404 315 412"/>
    <path d="M465 405 Q510 398 555 406"/>
    <path d="M310 444 Q385 434 458 444"/>
    <path d="M185 438 Q220 432 250 438"/>
  </g>
  <g>
    <ellipse cx="145" cy="368" rx="48" ry="28" fill="#c7bfb6"/>
    <ellipse cx="138" cy="360" rx="36" ry="18" fill="#d9d1c8" opacity="0.8"/>
    <ellipse cx="215" cy="362" rx="34" ry="20" fill="#bfb6ac"/>
    <ellipse cx="210" cy="356" rx="24" ry="12" fill="#d5cdc4" opacity="0.75"/>
    <ellipse cx="595" cy="364" rx="42" ry="24" fill="#bfb6ac"/>
    <ellipse cx="588" cy="358" rx="30" ry="14" fill="#d6cec5" opacity="0.8"/>
    <ellipse cx="662" cy="372" rx="52" ry="30" fill="#c9c0b6"/>
    <ellipse cx="654" cy="363" rx="36" ry="18" fill="#dcd4cb" opacity="0.85"/>
    <ellipse cx="86" cy="422" rx="58" ry="34" fill="#b9b0a6"/>
    <ellipse cx="80" cy="412" rx="42" ry="20" fill="#d0c8be" opacity="0.85"/>
    <ellipse cx="146" cy="462" rx="46" ry="24" fill="#c4bbb1"/>
    <ellipse cx="722" cy="430" rx="56" ry="34" fill="#b9b0a6"/>
    <ellipse cx="716" cy="420" rx="40" ry="20" fill="#d0c8be" opacity="0.85"/>
    <ellipse cx="655" cy="466" rx="44" ry="22" fill="#c6bdb3"/>
  </g>
  <g transform="translate(182, 424)">
    <ellipse cx="0" cy="14" rx="24" ry="9" fill="#d2a679"/>
    <rect x="-24" y="0" width="48" height="14" fill="#dfb78b"/>
    <ellipse cx="0" cy="0" rx="24" ry="8" fill="#edd0ab"/>
    <ellipse cx="0" cy="0" rx="19" ry="5.5" fill="#bfe6eb"/>
    <rect x="-24" y="7" width="48" height="3" fill="#b78b5f"/>
  </g>
  <g>
    <rect x="26" y="135" width="16" height="215" rx="7" fill="#9bc28f"/>
    <rect x="25" y="195" width="18" height="4" rx="2" fill="#82ad76"/>
    <rect x="25" y="255" width="18" height="4" rx="2" fill="#82ad76"/>
    <rect x="25" y="310" width="18" height="4" rx="2" fill="#82ad76"/>
    <rect x="56" y="170" width="13" height="185" rx="6" fill="#add09e"/>
    <rect x="55" y="225" width="15" height="3.5" rx="1.5" fill="#8eb87f"/>
    <rect x="55" y="280" width="15" height="3.5" rx="1.5" fill="#8eb87f"/>
    <g fill="#8ab87c">
      <path d="M40 165 Q72 146 92 162 Q68 175 40 165 Z"/>
      <path d="M38 182 Q70 180 86 202 Q58 200 38 182 Z"/>
      <path d="M28 152 Q-2 134 -18 152 Q6 164 28 152 Z"/>
      <path d="M68 202 Q98 186 116 202 Q92 214 68 202 Z"/>
    </g>
    <g fill="#a4cc95">
      <path d="M58 184 Q88 168 104 182 Q82 192 58 184 Z"/>
      <path d="M42 225 Q68 214 82 228 Q62 238 42 225 Z"/>
    </g>
  </g>
  <g>
    <rect x="752" y="140" width="16" height="220" rx="7" fill="#9bc28f"/>
    <rect x="751" y="200" width="18" height="4" rx="2" fill="#82ad76"/>
    <rect x="751" y="260" width="18" height="4" rx="2" fill="#82ad76"/>
    <rect x="722" y="178" width="13" height="178" rx="6" fill="#add09e"/>
    <rect x="721" y="232" width="15" height="3.5" rx="1.5" fill="#8eb87f"/>
    <rect x="721" y="286" width="15" height="3.5" rx="1.5" fill="#8eb87f"/>
    <g fill="#8ab87c">
      <path d="M752 172 Q718 152 698 170 Q724 184 752 172 Z"/>
      <path d="M754 196 Q720 198 704 220 Q734 214 754 196 Z"/>
      <path d="M768 156 Q798 140 816 158 Q792 170 768 156 Z"/>
    </g>
    <g fill="#a4cc95">
      <path d="M726 198 Q696 184 680 198 Q702 208 726 198 Z"/>
      <path d="M738 238 Q712 226 698 242 Q718 250 738 238 Z"/>
    </g>
  </g>
  <g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.7">
    <path class="steam-wisp" d="M250 385 Q236 355 256 332 Q272 312 258 286" stroke-width="11"/>
    <path class="steam-wisp steam-delay" d="M335 375 Q322 350 340 328 Q355 308 342 288" stroke-width="9" opacity="0.6"/>
    <path class="steam-wisp" d="M510 382 Q524 352 504 330 Q490 312 504 286" stroke-width="11"/>
    <path class="steam-wisp steam-delay" d="M578 392 Q592 368 574 348" stroke-width="8" opacity="0.55"/>
  </g>
</svg>`,
  /* 2. 피크닉 */
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="picnic-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#cdeaff"/>
      <stop offset="65%" stop-color="#e4f4ff"/>
      <stop offset="100%" stop-color="#f4fbff"/>
    </linearGradient>
    <linearGradient id="picnic-hill1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c9e9b8"/>
      <stop offset="100%" stop-color="#b2dc9d"/>
    </linearGradient>
    <linearGradient id="picnic-hill2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#b8e2a3"/>
      <stop offset="100%" stop-color="#9dd285"/>
    </linearGradient>
    <linearGradient id="picnic-grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a8dc8e"/>
      <stop offset="100%" stop-color="#8ec974"/>
    </linearGradient>
    <pattern id="picnic-check" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect width="28" height="28" fill="#fff7f5"/>
      <rect width="14" height="28" fill="#f7b2ad" opacity="0.55"/>
      <rect width="28" height="14" fill="#f7b2ad" opacity="0.55"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="url(#picnic-sky)"/>
  <g fill="#ffffff" opacity="0.92">
    <path d="M95 112 C95 92 118 82 135 92 C146 72 180 72 192 92 C210 88 228 100 226 116 C225 128 102 128 95 112 Z"/>
    <path d="M565 100 C565 82 586 74 602 82 C614 62 648 62 660 82 C678 80 694 92 690 108 C688 118 572 118 565 100 Z"/>
    <path d="M355 138 C355 126 370 120 382 126 C392 114 415 116 422 128 C434 128 442 138 436 146 L362 146 C356 145 354 141 355 138 Z" opacity="0.72"/>
  </g>
  <path d="M-20 315 Q160 225 360 285 Q580 210 820 278 L820 420 L-20 420 Z" fill="url(#picnic-hill1)"/>
  <path d="M-20 342 Q220 272 440 326 Q660 264 820 316 L820 460 L-20 460 Z" fill="url(#picnic-hill2)"/>
  <g>
    <rect x="114" y="268" width="16" height="58" rx="6" fill="#c49a73"/>
    <circle cx="102" cy="252" r="34" fill="#90cb7e"/>
    <circle cx="142" cy="256" r="30" fill="#9ad487"/>
    <circle cx="122" cy="230" r="36" fill="#a8df95"/>
    <circle cx="108" cy="242" r="4" fill="#ff9e98"/>
    <circle cx="136" cy="248" r="4" fill="#ff9e98"/>
    <circle cx="124" cy="222" r="3.5" fill="#ff9e98"/>
    <rect x="668" y="274" width="14" height="46" rx="5" fill="#c49a73"/>
    <circle cx="658" cy="260" r="28" fill="#8ec97c"/>
    <circle cx="692" cy="262" r="25" fill="#99d486"/>
    <circle cx="674" cy="240" r="30" fill="#a8df95"/>
  </g>
  <path d="M-20 356 Q200 340 400 352 Q600 364 820 346 L820 510 L-20 510 Z" fill="url(#picnic-grass)"/>
  <g>
    <polygon points="242,388 564,388 656,476 146,476" fill="#77b25f" opacity="0.45"/>
    <polygon points="240,382 560,382 652,470 148,470" fill="url(#picnic-check)" stroke="#f29b94" stroke-width="4" stroke-linejoin="round"/>
    <path d="M148 470 L652 470 L652 478 L148 478 Z" fill="#f3b6b0"/>
  </g>
  <g transform="translate(222, 368)">
    <path d="M-16 0 A16 14 0 0 1 16 0" fill="none" stroke="#b98657" stroke-width="4" stroke-linecap="round"/>
    <rect x="-24" y="0" width="48" height="24" rx="6" fill="#dfb382" stroke="#c39260" stroke-width="2"/>
    <rect x="-26" y="-4" width="52" height="8" rx="4" fill="#eac69b" stroke="#c39260" stroke-width="2"/>
  </g>
  <g>
    <g transform="translate(86, 405)">
      <circle cx="0" cy="-6" r="4" fill="#fff"/>
      <circle cx="6" cy="-1" r="4" fill="#fff"/>
      <circle cx="4" cy="5" r="4" fill="#fff"/>
      <circle cx="-4" cy="5" r="4" fill="#fff"/>
      <circle cx="-6" cy="-1" r="4" fill="#fff"/>
      <circle cx="0" cy="0" r="3.5" fill="#ffd46b"/>
    </g>
    <g transform="translate(122, 438)">
      <circle cx="0" cy="0" r="5.5" fill="#ffd3dc"/>
      <circle cx="0" cy="0" r="2.2" fill="#ffe89e"/>
    </g>
    <g transform="translate(690, 412)">
      <circle cx="0" cy="-5" r="3.5" fill="#fff"/>
      <circle cx="5" cy="0" r="3.5" fill="#fff"/>
      <circle cx="0" cy="5" r="3.5" fill="#fff"/>
      <circle cx="-5" cy="0" r="3.5" fill="#fff"/>
      <circle cx="0" cy="0" r="3" fill="#ffd46b"/>
    </g>
    <g transform="translate(728, 444)">
      <circle cx="0" cy="0" r="5.5" fill="#fff0a6"/>
      <circle cx="0" cy="0" r="2.2" fill="#ffae70"/>
    </g>
  </g>
</svg>`,
  /* 3. 별빛 캠핑 */
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="camp-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3c4c7c"/>
      <stop offset="55%" stop-color="#53669c"/>
      <stop offset="100%" stop-color="#7685b8"/>
    </linearGradient>
    <radialGradient id="camp-fire-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffdfa0" stop-opacity="0.72"/>
      <stop offset="55%" stop-color="#ffb870" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#ffb870" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="camp-lantern-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff4bd" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#ffd580" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="camp-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#56746c"/>
      <stop offset="100%" stop-color="#415b55"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#camp-sky)"/>
  <g transform="translate(658, 96)">
    <circle cx="0" cy="0" r="46" fill="#fff3c4" opacity="0.16"/>
    <path d="M12 -28 A30 30 0 1 0 18 28 A23 23 0 1 1 12 -28 Z" fill="#fff1b8"/>
  </g>
  <g fill="#fff6cc">
    <circle class="star-twinkle" cx="105" cy="72" r="3"/>
    <circle class="star-twinkle star-delay-1" cx="195" cy="118" r="2.2"/>
    <circle class="star-twinkle star-delay-2" cx="285" cy="58" r="2.5"/>
    <circle class="star-twinkle" cx="495" cy="64" r="2.8"/>
    <circle class="star-twinkle star-delay-1" cx="565" cy="126" r="2.2"/>
    <circle class="star-twinkle star-delay-2" cx="732" cy="152" r="2.5"/>
    <circle class="star-twinkle" cx="84" cy="156" r="2.2"/>
    <path class="star-twinkle star-delay-1" d="M148 96 L151 86 L154 96 L164 99 L154 102 L151 112 L148 102 L138 99 Z"/>
    <path class="star-twinkle star-delay-2" d="M582 78 L584 70 L586 78 L594 80 L586 82 L584 90 L582 82 L574 80 Z"/>
  </g>
  <path d="M-20 310 Q140 210 310 278 Q490 195 660 264 Q745 232 820 268 L820 390 L-20 390 Z" fill="#465882"/>
  <path d="M-20 342 Q190 258 390 318 Q585 248 820 308 L820 430 L-20 430 Z" fill="#3e5364"/>
  <path d="M-20 356 Q220 338 400 350 Q580 362 820 344 L820 510 L-20 510 Z" fill="url(#camp-ground)"/>
  <g fill="#354d48">
    <polygon points="62,250 32,332 92,332"/>
    <polygon points="62,226 38,292 86,292"/>
    <polygon points="738,256 708,334 768,334"/>
    <polygon points="738,232 714,296 762,296"/>
  </g>
  <g transform="translate(185, 365)">
    <ellipse cx="0" cy="36" rx="88" ry="16" fill="#2c403c" opacity="0.45"/>
    <polygon points="0,-78 -78,34 78,34" fill="#ffe0b5"/>
    <polygon points="0,-78 16,34 78,34" fill="#f6c78d"/>
    <polygon points="0,-24 -28,34 28,34" fill="#5b6f8f"/>
    <polygon points="0,-24 0,34 28,34" fill="#ffd99a" opacity="0.55"/>
    <line x1="0" y1="-78" x2="0" y2="-98" stroke="#e0b98d" stroke-width="3" stroke-linecap="round"/>
    <polygon points="0,-96 20,-89 0,-82" fill="#f49d9d"/>
  </g>
  <g transform="translate(292, 392)">
    <circle cx="0" cy="-2" r="34" fill="url(#camp-lantern-glow)"/>
    <rect x="-8" y="-12" width="16" height="20" rx="4" fill="#ffe99f" stroke="#c89d66" stroke-width="2.5"/>
    <rect x="-11" y="-15" width="22" height="5" rx="2" fill="#7d614d"/>
    <rect x="-11" y="7" width="22" height="5" rx="2" fill="#7d614d"/>
  </g>
  <g transform="translate(612, 412)">
    <ellipse cx="0" cy="0" rx="95" ry="62" fill="url(#camp-fire-glow)"/>
    <rect x="-32" y="14" width="64" height="10" rx="5" fill="#7d5338" transform="rotate(-14)"/>
    <rect x="-32" y="14" width="64" height="10" rx="5" fill="#936344" transform="rotate(14)"/>
    <ellipse cx="-26" cy="24" rx="10" ry="6" fill="#7e888a"/>
    <ellipse cx="0" cy="28" rx="12" ry="6" fill="#929c9e"/>
    <ellipse cx="26" cy="24" rx="10" ry="6" fill="#7e888a"/>
    <path d="M0 -34 C16 -12 22 6 0 18 C-22 6 -16 -12 0 -34 Z" fill="#ff9f68"/>
    <path d="M0 -18 C9 -4 12 8 0 16 C-12 8 -9 -4 0 -18 Z" fill="#ffe184"/>
  </g>
</svg>`
];
