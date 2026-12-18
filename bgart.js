/* 보리 연산 꾸미기 배경 6종 SVG 풍경 — 0 보리 온천 · 1 피크닉 · 2 별빛 캠핑 · 3 해적선 (미리보기 시안에서 추출, 3번은 새로 그린 해적선) */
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
</svg>`,
  /* 4. 해적선 */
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
</svg>`,
  /* 5. 마법의 성 */
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="castle-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f9d7ff"/>
      <stop offset="55%" stop-color="#ffdff4"/>
      <stop offset="100%" stop-color="#fff0fb"/>
    </linearGradient>
    <linearGradient id="castle-hill1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d9b8ff"/>
      <stop offset="100%" stop-color="#c39cf3"/>
    </linearGradient>
    <linearGradient id="castle-hill2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c7a4f2"/>
      <stop offset="100%" stop-color="#ae86e4"/>
    </linearGradient>
    <linearGradient id="castle-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ecd9ff"/>
      <stop offset="100%" stop-color="#d6b8f4"/>
    </linearGradient>
    <linearGradient id="castle-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff4fc"/>
      <stop offset="100%" stop-color="#f0d6f2"/>
    </linearGradient>
    <linearGradient id="castle-roof" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d18cff"/>
      <stop offset="100%" stop-color="#a466e8"/>
    </linearGradient>
    <linearGradient id="castle-roof2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ff9ad8"/>
      <stop offset="100%" stop-color="#e066b8"/>
    </linearGradient>
    <linearGradient id="castle-path" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff4fe"/>
      <stop offset="100%" stop-color="#f6dff6"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#castle-sky)"/>
  <!-- 무지개 -->
  <g fill="none" opacity="0.55" stroke-linecap="round">
    <path d="M116 300 A284 232 0 0 1 684 300" stroke="#ff8fb1" stroke-width="13"/>
    <path d="M132 300 A268 216 0 0 1 668 300" stroke="#ffb86b" stroke-width="13"/>
    <path d="M148 300 A252 200 0 0 1 652 300" stroke="#ffe27a" stroke-width="13"/>
    <path d="M164 300 A236 184 0 0 1 636 300" stroke="#9fe08e" stroke-width="13"/>
    <path d="M180 300 A220 168 0 0 1 620 300" stroke="#8fd3ff" stroke-width="13"/>
    <path d="M196 300 A204 152 0 0 1 604 300" stroke="#c4a4ff" stroke-width="13"/>
  </g>
  <!-- 달과 별 -->
  <circle cx="676" cy="80" r="58" fill="#fff6c9" opacity="0.28"/>
  <circle cx="676" cy="80" r="34" fill="#fff6c9" opacity="0.92"/>
  <path d="M685 56 A27 27 0 1 0 688 104 A21 21 0 1 1 685 56 Z" fill="#ffe9a0" opacity="0.55"/>
  <g fill="#fff8d8">
    <circle class="star-twinkle" cx="90" cy="56" r="3"/>
    <circle class="star-twinkle star-delay-1" cx="206" cy="96" r="2.4"/>
    <circle class="star-twinkle star-delay-2" cx="322" cy="48" r="2.8"/>
    <circle class="star-twinkle" cx="500" cy="42" r="3"/>
    <circle class="star-twinkle star-delay-1" cx="764" cy="156" r="2.4"/>
    <circle class="star-twinkle star-delay-2" cx="42" cy="158" r="2.2"/>
    <path class="star-twinkle star-delay-1" d="M132 88 L135 79 L138 88 L147 91 L138 94 L135 103 L132 94 L123 91 Z"/>
    <path class="star-twinkle" d="M574 58 L577 50 L580 58 L588 61 L580 64 L577 72 L574 64 L566 61 Z"/>
    <path class="star-twinkle star-delay-2" d="M748 204 L750 197 L752 204 L759 206 L752 208 L750 215 L748 208 L741 206 Z"/>
    <path class="star-twinkle" d="M62 212 L64 206 L66 212 L72 214 L66 216 L64 222 L62 216 L56 214 Z"/>
  </g>
  <!-- 구름 -->
  <g fill="#ffffff" opacity="0.88">
    <path d="M70 182 C70 164 92 156 110 164 C122 146 154 148 164 166 C182 164 196 176 192 190 C190 198 78 200 70 182 Z"/>
    <path d="M594 150 C594 134 614 126 630 134 C640 118 670 120 680 136 C696 134 708 146 704 158 C702 166 602 166 594 150 Z" opacity="0.8"/>
    <path d="M296 190 C296 180 312 174 324 180 C334 168 358 170 364 182 C376 182 386 192 380 200 L302 200 C297 198 295 194 296 190 Z" opacity="0.7"/>
  </g>
  <!-- 먼 언덕 -->
  <path d="M-20 330 Q130 258 290 300 Q440 250 610 296 Q720 264 820 300 L820 410 L-20 410 Z" fill="url(#castle-hill1)"/>
  <path d="M-20 358 Q190 306 390 340 Q590 300 820 346 L820 450 L-20 450 Z" fill="url(#castle-hill2)"/>
  <!-- 마법의 성 -->
  <g>
    <!-- 왼쪽 바깥 탑 -->
    <rect x="120" y="236" width="64" height="160" rx="6" fill="url(#castle-wall)" stroke="#d9b6e8" stroke-width="2.5"/>
    <polygon points="108,242 152,96 196,242" fill="url(#castle-roof)" stroke="#8f56d6" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M152 96 V70" stroke="#c9a4e8" stroke-width="3" stroke-linecap="round"/>
    <polygon points="152,70 178,78 152,86" fill="#ff9ad8" stroke="#d9628a" stroke-width="1.2"/>
    <path d="M120 262 h64 M120 300 h64 M120 340 h64" stroke="#e7c9f0" stroke-width="1.5" opacity="0.75"/>
    <rect x="138" y="270" width="28" height="40" rx="14" fill="#ffe58f" stroke="#c99a4a" stroke-width="2"/>
    <path d="M152 270 v40 M138 290 h28" stroke="#c99a4a" stroke-width="1.6"/>
    <circle cx="152" cy="344" r="11" fill="#ffe58f" stroke="#c99a4a" stroke-width="2"/>
    <path d="M152 333 v22 M141 344 h22" stroke="#c99a4a" stroke-width="1.5"/>
    <!-- 오른쪽 바깥 탑 -->
    <rect x="616" y="236" width="64" height="160" rx="6" fill="url(#castle-wall)" stroke="#d9b6e8" stroke-width="2.5"/>
    <polygon points="604,242 648,96 692,242" fill="url(#castle-roof)" stroke="#8f56d6" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M648 96 V70" stroke="#c9a4e8" stroke-width="3" stroke-linecap="round"/>
    <polygon points="648,70 674,78 648,86" fill="#ff9ad8" stroke="#d9628a" stroke-width="1.2"/>
    <path d="M616 262 h64 M616 300 h64 M616 340 h64" stroke="#e7c9f0" stroke-width="1.5" opacity="0.75"/>
    <rect x="634" y="270" width="28" height="40" rx="14" fill="#ffe58f" stroke="#c99a4a" stroke-width="2"/>
    <path d="M648 270 v40 M634 290 h28" stroke="#c99a4a" stroke-width="1.6"/>
    <circle cx="648" cy="344" r="11" fill="#ffe58f" stroke="#c99a4a" stroke-width="2"/>
    <path d="M648 333 v22 M637 344 h22" stroke="#c99a4a" stroke-width="1.5"/>
    <!-- 성벽 (왼쪽·오른쪽) -->
    <rect x="184" y="316" width="150" height="80" rx="4" fill="url(#castle-wall)" stroke="#d9b6e8" stroke-width="2.5"/>
    <rect x="466" y="316" width="150" height="80" rx="4" fill="url(#castle-wall)" stroke="#d9b6e8" stroke-width="2.5"/>
    <g fill="#f0d6f2" stroke="#d9b6e8" stroke-width="2">
      <rect x="190" y="302" width="24" height="18"/><rect x="232" y="302" width="24" height="18"/><rect x="274" y="302" width="24" height="18"/><rect x="312" y="302" width="20" height="18"/>
      <rect x="468" y="302" width="20" height="18"/><rect x="502" y="302" width="24" height="18"/><rect x="544" y="302" width="24" height="18"/><rect x="586" y="302" width="24" height="18"/>
    </g>
    <path d="M184 344 h150 M466 344 h150" stroke="#e7c9f0" stroke-width="1.5" opacity="0.75"/>
    <rect x="228" y="336" width="24" height="32" rx="12" fill="#ffe58f" stroke="#c99a4a" stroke-width="2"/>
    <rect x="548" y="336" width="24" height="32" rx="12" fill="#ffe58f" stroke="#c99a4a" stroke-width="2"/>
    <!-- 작은 망루 두 개 -->
    <rect x="300" y="268" width="44" height="128" rx="5" fill="url(#castle-wall)" stroke="#d9b6e8" stroke-width="2.5"/>
    <polygon points="292,272 322,196 352,272" fill="url(#castle-roof2)" stroke="#c9539f" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="312" y="300" width="20" height="28" rx="10" fill="#ffe58f" stroke="#c99a4a" stroke-width="2"/>
    <rect x="456" y="268" width="44" height="128" rx="5" fill="url(#castle-wall)" stroke="#d9b6e8" stroke-width="2.5"/>
    <polygon points="448,272 478,196 508,272" fill="url(#castle-roof2)" stroke="#c9539f" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="468" y="300" width="24" height="28" rx="12" fill="#ffe58f" stroke="#c99a4a" stroke-width="2"/>
    <!-- 가운데 성벽 -->
    <rect x="326" y="286" width="148" height="110" rx="4" fill="url(#castle-wall)" stroke="#d9b6e8" stroke-width="2.5"/>
    <g fill="#f0d6f2" stroke="#d9b6e8" stroke-width="2">
      <rect x="330" y="272" width="22" height="18"/><rect x="362" y="272" width="22" height="18"/><rect x="416" y="272" width="22" height="18"/><rect x="448" y="272" width="22" height="18"/>
    </g>
    <path d="M326 318 h148 M326 360 h148" stroke="#e7c9f0" stroke-width="1.5" opacity="0.75"/>
    <!-- 성문 -->
    <path d="M372 396 L372 346 Q400 314 428 346 L428 396 Z" fill="#8055c2" stroke="#6b45a8" stroke-width="3"/>
    <path d="M380 396 L380 350 Q400 326 420 350 L420 396 Z" fill="#ffdf9a"/>
    <path d="M400 329 V396" stroke="#e0b563" stroke-width="2"/>
    <path d="M382 360 H418" stroke="#e0b563" stroke-width="2"/>
  </g>
  <!-- 가운데 높은 탑 -->
  <g>
    <rect x="364" y="128" width="72" height="186" rx="6" fill="url(#castle-wall)" stroke="#d9b6e8" stroke-width="2.5"/>
    <polygon points="346,134 400,20 454,134" fill="url(#castle-roof2)" stroke="#c9539f" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M400 22 V-4" stroke="#e3b6e0" stroke-width="3" stroke-linecap="round"/>
    <polygon points="400,-4 434,6 400,16" fill="#ffe27a" stroke="#d9a400" stroke-width="1.5"/>
    <path d="M364 166 h72 M364 220 h72 M364 270 h72" stroke="#e7c9f0" stroke-width="1.5" opacity="0.75"/>
    <rect x="385" y="168" width="30" height="42" rx="15" fill="#ffe58f" stroke="#c99a4a" stroke-width="2"/>
    <path d="M400 168 v42 M385 189 h30" stroke="#c99a4a" stroke-width="1.6"/>
    <circle cx="400" cy="242" r="13" fill="#ffe58f" stroke="#c99a4a" stroke-width="2"/>
    <path d="M400 229 v26 M387 242 h26" stroke="#c99a4a" stroke-width="1.6"/>
  </g>
  <!-- 반짝이 -->
  <g fill="#fff6b8">
    <path class="star-twinkle star-delay-1" d="M330 112 L333 103 L336 112 L345 115 L336 118 L333 127 L330 118 L321 115 Z"/>
    <path class="star-twinkle star-delay-2" d="M472 108 L474 101 L476 108 L483 110 L476 112 L474 119 L472 112 L465 110 Z"/>
    <path class="star-twinkle" d="M232 206 L234 199 L236 206 L243 208 L236 210 L234 217 L232 210 L225 208 Z"/>
    <circle class="star-twinkle" cx="478" cy="206" r="3"/>
    <circle class="star-twinkle star-delay-2" cx="320" cy="226" r="2.4"/>
    <circle class="star-twinkle star-delay-1" cx="590" cy="212" r="2.6"/>
  </g>
  <!-- 앞마당 -->
  <path d="M-20 392 Q200 376 400 384 Q600 392 820 378 L820 510 L-20 510 Z" fill="url(#castle-ground)"/>
  <path d="M400 396 C 372 424 330 456 284 500 L 516 500 C 470 456 428 424 400 396 Z" fill="url(#castle-path)" opacity="0.92"/>
  <g>
    <ellipse cx="70" cy="428" rx="66" ry="24" fill="#b894e8" opacity="0.65"/>
    <circle cx="34" cy="418" r="22" fill="#c9a8f4"/><circle cx="70" cy="404" r="26" fill="#d3b4f8"/><circle cx="108" cy="420" r="20" fill="#c09cf0"/>
    <circle cx="46" cy="404" r="4" fill="#fff3a0"/><circle cx="72" cy="392" r="4" fill="#ffd6ec"/><circle cx="94" cy="408" r="3.5" fill="#fff3a0"/>
    <ellipse cx="734" cy="430" rx="66" ry="24" fill="#b894e8" opacity="0.65"/>
    <circle cx="698" cy="420" r="20" fill="#c09cf0"/><circle cx="734" cy="404" r="26" fill="#d3b4f8"/><circle cx="770" cy="418" r="22" fill="#c9a8f4"/>
    <circle cx="708" cy="408" r="3.5" fill="#ffd6ec"/><circle cx="736" cy="392" r="4" fill="#fff3a0"/><circle cx="762" cy="404" r="4" fill="#ffd6ec"/>
    <g transform="translate(722, 446)">
      <rect x="-7" y="-2" width="14" height="18" rx="6" fill="#fff6e8" stroke="#d9b6e8" stroke-width="2"/>
      <path d="M-18 0 Q0 -24 18 0 Z" fill="#ff9ad8" stroke="#d46aa8" stroke-width="2"/>
      <circle cx="-9" cy="-5" r="2.6" fill="#fff"/><circle cx="1" cy="-9" r="2.6" fill="#fff"/><circle cx="9" cy="-4" r="2.2" fill="#fff"/>
    </g>
    <g transform="translate(48, 452)">
      <rect x="-6" y="-2" width="12" height="16" rx="5" fill="#fff6e8" stroke="#d9b6e8" stroke-width="2"/>
      <path d="M-14 0 Q0 -20 14 0 Z" fill="#b693f5" stroke="#8f6ad6" stroke-width="2"/>
      <circle cx="-6" cy="-4" r="2.2" fill="#fff"/><circle cx="3" cy="-6" r="2.2" fill="#fff"/>
    </g>
  </g>
  <g fill="#fff6c8">
    <circle class="star-twinkle" cx="300" cy="456" r="3"/>
    <circle class="star-twinkle star-delay-1" cx="524" cy="434" r="2.6"/>
    <circle class="star-twinkle star-delay-2" cx="562" cy="470" r="2.2"/>
  </g>
</svg>`,
  /* 6. 놀이공원 */
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="park-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bfe9ff"/>
      <stop offset="55%" stop-color="#e4f6ff"/>
      <stop offset="100%" stop-color="#fff2fb"/>
    </linearGradient>
    <radialGradient id="park-sun" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff8d0" stop-opacity="0.95"/>
      <stop offset="55%" stop-color="#fff0a8" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#fff0a8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="park-hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#cdeeb0"/>
      <stop offset="100%" stop-color="#b2dd90"/>
    </linearGradient>
    <linearGradient id="park-grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#aee095"/>
      <stop offset="100%" stop-color="#8ccf78"/>
    </linearGradient>
    <linearGradient id="park-path" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff4de"/>
      <stop offset="100%" stop-color="#ffe3c2"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#park-sky)"/>
  <!-- 해 -->
  <circle cx="104" cy="86" r="82" fill="url(#park-sun)"/>
  <circle cx="104" cy="86" r="34" fill="#fff3ae"/>
  <!-- 구름 -->
  <g fill="#ffffff" opacity="0.92">
    <path d="M214 112 C214 94 236 86 254 94 C266 76 300 78 310 96 C328 94 342 106 338 120 C336 130 224 130 214 112 Z"/>
    <path d="M486 82 C486 68 504 62 518 68 C528 54 554 56 562 70 C576 70 586 80 582 92 C580 100 494 100 486 82 Z" opacity="0.8"/>
  </g>
  <!-- 알록달록 깃발 줄 -->
  <g>
    <path d="M0 118 Q200 168 400 126 Q600 88 800 130" fill="none" stroke="#c49a73" stroke-width="2.5" opacity="0.85"/>
    <polygon points="55.0,131.6 73.0,131.6 64.0,153.6" fill="#ff8fb1" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="127.0,141.4 145.0,141.4 136.0,163.4" fill="#ffd23f" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="199.0,145.1 217.0,145.1 208.0,167.1" fill="#8fd3ff" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="271.0,142.9 289.0,142.9 280.0,164.9" fill="#9fe08e" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="343.0,134.8 361.0,134.8 352.0,156.8" fill="#c4a4ff" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="455.0,115.9 473.0,115.9 464.0,137.9" fill="#ffb07a" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="527.0,109.4 545.0,109.4 536.0,131.4" fill="#ff8fb1" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="599.0,108.1 617.0,108.1 608.0,130.1" fill="#ffd23f" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="671.0,112.0 689.0,112.0 680.0,134.0" fill="#8fd3ff" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
    <polygon points="743.0,121.1 761.0,121.1 752.0,143.1" fill="#9fe08e" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
  </g>
  <!-- 먼 언덕 -->
  <path d="M-20 330 Q140 272 320 306 Q500 262 680 304 Q750 286 820 304 L820 410 L-20 410 Z" fill="url(#park-hill)"/>
  <!-- 롤러코스터 (뒤쪽 왼편) -->
  <g fill="none" stroke-linecap="round">
    <path d="M14 330 C66 240 116 240 162 304 C196 350 240 350 282 286 C306 250 332 252 354 292" stroke="#ff8fb1" stroke-width="8"/>
    <path d="M14 330 C66 240 116 240 162 304 C196 350 240 350 282 286 C306 250 332 252 354 292" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="10 16"/>
    <path d="M64 292 V348 M118 274 V348 M198 322 V352 M282 290 V352 M334 264 V350" stroke="#e2b98f" stroke-width="5"/>
    <g transform="translate(252, 284) rotate(-28)">
      <rect x="0" y="0" width="46" height="19" rx="9" fill="#ffd23f" stroke="#e0a800" stroke-width="2"/>
      <circle cx="11" cy="15" r="4.5" fill="#5a4a3a"/><circle cx="35" cy="15" r="4.5" fill="#5a4a3a"/>
      <rect x="7" y="4" width="11" height="8" rx="2.5" fill="#8fd3ff"/><rect x="22" y="4" width="11" height="8" rx="2.5" fill="#8fd3ff"/>
    </g>
  </g>
  <!-- 잔디 -->
  <path d="M-20 374 Q200 360 400 368 Q600 376 820 362 L820 510 L-20 510 Z" fill="url(#park-grass)"/>
  <!-- 산책로 -->
  <path d="M400 392 C 366 424 316 458 262 500 L 538 500 C 484 458 434 424 400 392 Z" fill="url(#park-path)" opacity="0.95"/>
  <!-- 서커스 천막 (왼쪽) -->
  <g>
    <rect x="46" y="268" width="136" height="122" rx="6" fill="#ffe8f1" stroke="#f0a8c4" stroke-width="2.5"/>
    <path d="M46 292 h136 M46 326 h136 M46 360 h136" stroke="#ffd0e0" stroke-width="2"/>
    <polygon points="34,274 114,150 194,274" fill="#ff8fb1" stroke="#d9628a" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="82,274 114,150 146,274" fill="#fff6fa" opacity="0.88"/>
    <path d="M114 150 V106" stroke="#d9628a" stroke-width="3" stroke-linecap="round"/>
    <polygon points="114,106 146,114 114,122" fill="#ffd23f" stroke="#d9a400" stroke-width="1.5"/>
    <path d="M88 390 V342 Q114 310 140 342 V390 Z" fill="#8f5bc7" stroke="#7446aa" stroke-width="2.5"/>
    <path d="M96 390 V348 Q114 326 132 348 V390 Z" fill="#4a2f7a" opacity="0.5"/>
    <circle cx="114" cy="300" r="14" fill="#fff3a0" stroke="#e0b800" stroke-width="2"/>
    <path d="M114 286 v28 M100 300 h28" stroke="#e0b800" stroke-width="1.6"/>
    <g fill="#ffffff">
      <circle cx="60" cy="262" r="6"/><circle cx="70" cy="254" r="6"/><circle cx="80" cy="262" r="6"/><circle cx="70" cy="268" r="6"/>
    </g>
    <g>
      <path d="M34 274 Q62 282 86 274" stroke="#ffd23f" stroke-width="5" fill="none" stroke-linecap="round"/>
    </g>
  </g>
  <!-- 풍선 다발 (왼쪽 위) -->
  <g>
    <path d="M74 344 Q86 300 66 246 M74 344 Q86 296 98 232 M74 344 Q76 298 118 252" stroke="#9a8b7a" stroke-width="1.8" fill="none"/>
    <ellipse cx="64" cy="232" rx="20" ry="24" fill="#ff8fb1" stroke="#d9628a" stroke-width="2"/>
    <ellipse cx="57" cy="224" rx="6" ry="9" fill="#fff6" transform="rotate(-25 57 224)"/>
    <ellipse cx="100" cy="216" rx="20" ry="24" fill="#ffd23f" stroke="#d9a400" stroke-width="2"/>
    <ellipse cx="93" cy="208" rx="6" ry="9" fill="#fff6" transform="rotate(-25 93 208)"/>
    <ellipse cx="122" cy="240" rx="20" ry="24" fill="#8fd3ff" stroke="#4aa8d8" stroke-width="2"/>
    <ellipse cx="115" cy="232" rx="6" ry="9" fill="#fff6" transform="rotate(-25 115 232)"/>
    <polygon points="61,255 67,255 64,261" fill="#ff8fb1"/><polygon points="97,239 103,239 100,245" fill="#ffd23f"/><polygon points="119,263 125,263 122,269" fill="#8fd3ff"/>
  </g>
  <!-- 대관람차 (오른쪽) -->
  <g>
    <path d="M676 258 L626 396 M676 258 L726 396" stroke="#e2b98f" stroke-width="9" stroke-linecap="round"/>
    <path d="M646 338 h60" stroke="#e2b98f" stroke-width="7" stroke-linecap="round"/>
    <circle cx="676" cy="258" r="108" fill="none" stroke="#ff8fb1" stroke-width="7"/>
    <circle cx="676" cy="258" r="86" fill="none" stroke="#ffd0e2" stroke-width="3"/>
    <g>
      <line x1="676" y1="258" x2="676.0" y2="150.0" stroke="#f2a0bd" stroke-width="3" stroke-linecap="round"/>
      <line x1="676" y1="258" x2="752.4" y2="181.6" stroke="#f2a0bd" stroke-width="3" stroke-linecap="round"/>
      <line x1="676" y1="258" x2="784.0" y2="258.0" stroke="#f2a0bd" stroke-width="3" stroke-linecap="round"/>
      <line x1="676" y1="258" x2="752.4" y2="334.4" stroke="#f2a0bd" stroke-width="3" stroke-linecap="round"/>
      <line x1="676" y1="258" x2="676.0" y2="366.0" stroke="#f2a0bd" stroke-width="3" stroke-linecap="round"/>
      <line x1="676" y1="258" x2="599.6" y2="334.4" stroke="#f2a0bd" stroke-width="3" stroke-linecap="round"/>
      <line x1="676" y1="258" x2="568.0" y2="258.0" stroke="#f2a0bd" stroke-width="3" stroke-linecap="round"/>
      <line x1="676" y1="258" x2="599.6" y2="181.6" stroke="#f2a0bd" stroke-width="3" stroke-linecap="round"/>
    </g>
    <circle cx="676" cy="258" r="17" fill="#ffd23f" stroke="#e0a800" stroke-width="2.5"/>
    <circle cx="676" cy="258" r="6" fill="#ffffff"/>
    <g>
      <g transform="translate(676.0,158.0)"><rect x="-15" y="-4" width="30" height="26" rx="9" fill="#ff8fb1" stroke="#ffffff" stroke-width="2.2"/><rect x="-15" y="6" width="30" height="5" fill="#ffffff" opacity=".55"/><path d="M0 -4 V-14" stroke="#e2b98f" stroke-width="3"/><circle cx="-7" cy="2" r="4" fill="#ffffff" opacity=".75"/></g>
      <g transform="translate(752.4,189.6)"><rect x="-15" y="-4" width="30" height="26" rx="9" fill="#ffd23f" stroke="#ffffff" stroke-width="2.2"/><rect x="-15" y="6" width="30" height="5" fill="#ffffff" opacity=".55"/><path d="M0 -4 V-14" stroke="#e2b98f" stroke-width="3"/><circle cx="-7" cy="2" r="4" fill="#ffffff" opacity=".75"/></g>
      <g transform="translate(784.0,266.0)"><rect x="-15" y="-4" width="30" height="26" rx="9" fill="#8fd3ff" stroke="#ffffff" stroke-width="2.2"/><rect x="-15" y="6" width="30" height="5" fill="#ffffff" opacity=".55"/><path d="M0 -4 V-14" stroke="#e2b98f" stroke-width="3"/><circle cx="-7" cy="2" r="4" fill="#ffffff" opacity=".75"/></g>
      <g transform="translate(752.4,342.4)"><rect x="-15" y="-4" width="30" height="26" rx="9" fill="#9fe08e" stroke="#ffffff" stroke-width="2.2"/><rect x="-15" y="6" width="30" height="5" fill="#ffffff" opacity=".55"/><path d="M0 -4 V-14" stroke="#e2b98f" stroke-width="3"/><circle cx="-7" cy="2" r="4" fill="#ffffff" opacity=".75"/></g>
      <g transform="translate(676.0,374.0)"><rect x="-15" y="-4" width="30" height="26" rx="9" fill="#c4a4ff" stroke="#ffffff" stroke-width="2.2"/><rect x="-15" y="6" width="30" height="5" fill="#ffffff" opacity=".55"/><path d="M0 -4 V-14" stroke="#e2b98f" stroke-width="3"/><circle cx="-7" cy="2" r="4" fill="#ffffff" opacity=".75"/></g>
      <g transform="translate(599.6,342.4)"><rect x="-15" y="-4" width="30" height="26" rx="9" fill="#ffb07a" stroke="#ffffff" stroke-width="2.2"/><rect x="-15" y="6" width="30" height="5" fill="#ffffff" opacity=".55"/><path d="M0 -4 V-14" stroke="#e2b98f" stroke-width="3"/><circle cx="-7" cy="2" r="4" fill="#ffffff" opacity=".75"/></g>
      <g transform="translate(568.0,266.0)"><rect x="-15" y="-4" width="30" height="26" rx="9" fill="#ff8fb1" stroke="#ffffff" stroke-width="2.2"/><rect x="-15" y="6" width="30" height="5" fill="#ffffff" opacity=".55"/><path d="M0 -4 V-14" stroke="#e2b98f" stroke-width="3"/><circle cx="-7" cy="2" r="4" fill="#ffffff" opacity=".75"/></g>
      <g transform="translate(599.6,189.6)"><rect x="-15" y="-4" width="30" height="26" rx="9" fill="#ff6b8a" stroke="#ffffff" stroke-width="2.2"/><rect x="-15" y="6" width="30" height="5" fill="#ffffff" opacity=".55"/><path d="M0 -4 V-14" stroke="#e2b98f" stroke-width="3"/><circle cx="-7" cy="2" r="4" fill="#ffffff" opacity=".75"/></g>
    </g>
    <g>
      <circle class="star-twinkle" cx="717.3" cy="158.2" r="4.5" fill="#fff6b0" stroke="#ffd23f" stroke-width="1.5"/>
      <circle class="star-twinkle star-delay-1" cx="775.8" cy="216.7" r="4.5" fill="#fff6b0" stroke="#ffd23f" stroke-width="1.5"/>
      <circle class="star-twinkle star-delay-2" cx="775.8" cy="299.3" r="4.5" fill="#fff6b0" stroke="#ffd23f" stroke-width="1.5"/>
      <circle class="star-twinkle" cx="717.3" cy="357.8" r="4.5" fill="#fff6b0" stroke="#ffd23f" stroke-width="1.5"/>
      <circle class="star-twinkle star-delay-1" cx="634.7" cy="357.8" r="4.5" fill="#fff6b0" stroke="#ffd23f" stroke-width="1.5"/>
      <circle class="star-twinkle star-delay-2" cx="576.2" cy="299.3" r="4.5" fill="#fff6b0" stroke="#ffd23f" stroke-width="1.5"/>
      <circle class="star-twinkle" cx="576.2" cy="216.7" r="4.5" fill="#fff6b0" stroke="#ffd23f" stroke-width="1.5"/>
      <circle class="star-twinkle star-delay-1" cx="634.7" cy="158.2" r="4.5" fill="#fff6b0" stroke="#ffd23f" stroke-width="1.5"/>
    </g>
  </g>
  <!-- 바닥 축제 소품 -->
  <g>
    <g transform="translate(700, 442)">
      <rect x="-30" y="-6" width="60" height="24" rx="7" fill="#fff3d9" stroke="#e0b97c" stroke-width="2"/>
      <path d="M-30 4 h60" stroke="#e0b97c" stroke-width="2"/>
      <rect x="-22" y="-24" width="44" height="20" rx="6" fill="#ff8fb1" stroke="#d9628a" stroke-width="2"/>
      <path d="M-12 -14 h24" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g fill="#ffffff" opacity="0.9">
      <circle cx="236" cy="452" r="4"/><circle cx="322" cy="470" r="3.5"/><circle cx="520" cy="446" r="4"/><circle cx="560" cy="476" r="3.2"/>
    </g>
    <g fill="#ffd23f"><circle cx="270" cy="468" r="3.2"/><circle cx="500" cy="478" r="3"/><circle cx="590" cy="452" r="3.4"/></g>
    <g fill="#ff8fb1"><circle cx="304" cy="440" r="3"/><circle cx="548" cy="462" r="3.4"/><circle cx="410" cy="484" r="2.8"/></g>
    <!-- 꽃 -->
    <g transform="translate(36, 420)">
      <circle cx="0" cy="-5" r="4" fill="#fff"/><circle cx="6" cy="0" r="4" fill="#fff"/><circle cx="0" cy="5" r="4" fill="#fff"/><circle cx="-6" cy="0" r="4" fill="#fff"/><circle cx="0" cy="0" r="3.2" fill="#ffd46b"/>
    </g>
    <g transform="translate(168, 436)">
      <circle cx="0" cy="0" r="5" fill="#ffd3dc"/><circle cx="0" cy="0" r="2.2" fill="#ffe89e"/>
    </g>
    <g transform="translate(640, 438)">
      <circle cx="0" cy="-5" r="3.6" fill="#fff"/><circle cx="5" cy="0" r="3.6" fill="#fff"/><circle cx="0" cy="5" r="3.6" fill="#fff"/><circle cx="-5" cy="0" r="3.6" fill="#fff"/><circle cx="0" cy="0" r="3" fill="#ffd46b"/>
    </g>
  </g>
  <!-- 반짝이 -->
  <g fill="#fff6b8">
    <path class="star-twinkle" d="M548 206 L550 199 L552 206 L559 208 L552 210 L550 217 L548 210 L541 208 Z"/>
    <path class="star-twinkle star-delay-1" d="M772 190 L774 183 L776 190 L783 192 L776 194 L774 201 L772 194 L765 192 Z"/>
    <circle class="star-twinkle star-delay-2" cx="212" cy="196" r="2.8"/>
    <circle class="star-twinkle" cx="470" cy="164" r="2.6"/>
  </g>
</svg>`
];
