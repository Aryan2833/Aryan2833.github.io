// Aryan, drawn from their photos. The head is measured against the latest one, at 800 by 940, then scaled down.
// Shirt, trousers and formal shoes by day. Hoodie, headphones and joggers by night.
const ME = (() => {
  const skin = '#e3b693', deep = '#c5906c', mid = '#d3a27e', lightSkin = '#f4d6ba', ink = '#221814';
  const limb = (d, color, w) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const f = (d, color, x = '') => `<path d="${d}" fill="${color}" ${x}/>`;
  const oval = (x, y, rx, ry, color, x2 = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" ${x2}/>`;
  // Black AirPods Max: a tall rounded cup, the cushion on the side nearest the head, a slim steel stem
  const cup = (x, y, a, d = 1, w = 17, h = 27) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${d} 1)"><path d="M0 ${-h / 2}v-9" stroke="#9297a0" stroke-width="2.600" stroke-linecap="round"/><rect x="${w / 2 - 5}" y="${-h / 2 + 1.5}" width="8" height="${h - 3}" rx="4" fill="#121317"/><rect x="${-w / 2}" y="${-h / 2}" width="${w - 2}" height="${h}" rx="${w * .42}" fill="#2e3037"/><path d="M${-w / 2 + 2.6} ${h * .2}V${-h * .2}q0-${w * .3} ${w * .3}-${w * .32}" fill="none" stroke="#6d727d" stroke-width="1.500" stroke-linecap="round"/></g>`;

  // Hair is locks, not a cap: each one runs along a curve somewhere between two edges
  const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const curve = q => `M${q.slice(0, 2).map(Math.round)}C${q.slice(2).map(Math.round)}`;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const locks = (a, b, n, tones, w) => [...Array(n).keys()].map(i => { const t = (i + .5) / n, q = lerp(a, b, t).map(v => v + (rnd() - .5) * 16); return limb(curve(q), tones[Math.min(tones.length - 1, (t * tones.length + (rnd() - .5) * 1.6) | 0)] || tones[0], w * (.6 + rnd() * .7)); }).join('');
  const DARK = ['#1f1613', '#2a1f1a', '#34271f', '#48362b', '#5b4537', '#6f5545', '#4a382d', '#33261f'];
  const hair = f('M120 516C98 490 94 452 88 416 66 380 74 338 70 296 66 240 92 192 134 174 152 162 172 156 192 154 190 104 226 58 274 44 304 12 352 14 382 6 440-10 502 2 548 24 606 28 648 64 676 94 724 122 746 170 754 220 784 260 772 314 770 354 778 406 752 440 744 480 736 504 722 520 708 522 706 480 702 450 690 424 664 436 636 426 616 400 590 380 578 336 554 310 520 270 470 244 420 230 370 214 318 206 264 214 224 236 196 280 178 332 158 380 150 416 144 452 140 480 134 502 120 516z', ink)
    + locks([190, 176, 120, 190, 96, 290, 104, 430], [226, 232, 180, 290, 158, 370, 142, 476], 9, ['#2a1f1a', '#48362b', '#33261f', '#1f1613'], 13)
    + locks([236, 210, 380, 176, 560, 250, 676, 410], [204, 122, 236, -18, 640, -66, 760, 300], 36, DARK, 16)
    + locks([300, 196, 430, 190, 560, 260, 640, 396], [330, 50, 500, 0, 690, 80, 750, 420], 14, ['#1f1613', '#48362b', '#7a5f4e', '#33261f'], 7)
    + limb('M462 232C494 290 492 346 456 404', ink, 13) + limb('M476 240C500 290 500 330 484 366', ink, 6) + limb('M520 270C548 306 560 344 562 384', ink, 7) + limb('M206 226C196 200 200 172 214 150', '#17100d', 9);

  const eye = (x, i) => `<g transform="translate(${x} 0)">${f('M190 502C208 472 236 462 262 463 294 464 314 480 330 500 302 511 226 514 190 502z', '#e6dcd2')}<path d="M${i - 28} 484a28 27 0 0 1 56 0q0 16-10 26h-36q-10-10-10-26z" fill="#38221a"/><circle cx="${i}" cy="488" r="12" fill="#120b09"/><circle cx="${i + 9}" cy="479" r="6.500" fill="#fff"/>
    ${f('M180 504C204 464 234 452 262 452 298 453 322 474 338 502 314 480 290 471 262 471 230 471 206 480 180 504z', '#2a1a14')}${f('M182 498C206 512 306 522 334 500 306 528 218 528 182 498z', deep, 'opacity=".6"')}${limb('M196 452C224 434 294 432 326 454', deep, 7)}</g>`;
  // Glasses traced from the photo: thick, polished dark tortoiseshell acetate with a gold T on each corner
  const LENSES = 'M165 250C163 190 176 160 220 140 290 112 450 108 540 134 610 154 640 200 638 270 636 350 618 420 570 462 520 498 340 502 270 482 196 460 168 340 165 250zM890 240C890 190 912 156 960 136 1050 102 1240 98 1320 112 1384 126 1408 170 1408 240 1406 330 1380 420 1320 466 1260 512 1090 518 1000 500 930 480 892 350 890 240z';
  const GLASSES = `<g transform="translate(84.900 382) scale(.404)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${LENSES}" fill="#fff" fill-opacity=".1"/>`
    + `<path fill-rule="evenodd" fill="#2a1a14" stroke="#2a1a14" stroke-width="15" d="M68 152Q70 146 80 142L190 112C290 70 470 76 570 118 610 136 640 162 672 170 720 154 830 154 880 168 910 152 930 122 970 104 1080 62 1290 60 1390 92L1516 128Q1530 132 1531 146L1532 232Q1532 244 1520 248L1476 262C1462 350 1420 440 1340 488 1260 540 1080 544 990 518 900 486 870 370 842 280 826 226 726 224 708 270 676 370 640 450 560 492 480 532 330 526 250 494 170 456 144 370 132 284L84 260Q72 254 71 242z${LENSES}"/>`
    + limb('M204 128q60-22 110-26M700 190q60-14 90 0M1396 130q40 30 42 100M150 330q10 60 40 100M640 350q-14 50-40 80M906 420q16 40 44 66', '#5b3622', 22) + limb('M1090 526q60 6 110-6M1330 478q36-28 56-70M1424 190q8 40 0 80M330 508q50 8 100 2', '#a5612f', 16) + limb('M1130 526q24 2 44-2M1356 456q14-16 22-32', '#d48a48', 9)
    + `<path d="M330 90q50-8 110 0M1200 80q90-4 160 16M716 172q50-8 96 0" stroke="#fff" stroke-opacity=".6" stroke-width="7"/><path d="${LENSES}" stroke="#d9c3ad" stroke-opacity=".3" stroke-width="4"/>`
    + `<path d="M76 200h52M128 178v44M1455 166v44M1455 188h70" stroke="#e9c987" stroke-width="13"/><path d="M250 330l90-150M1010 340l100-170M1070 350l50-86" stroke="#fff" stroke-opacity=".2" stroke-width="22"/></g>`;
  const HEAD = limb('M124 380v120M706 360v150', ink, 34) + oval(120, 584, 32, 70, deep) + oval(706, 580, 32, 72, deep) + limb('M108 560q-8 32 8 58M718 556q10 32-6 60', '#b27c5c', 9)
    + f('M134 380C124 540 150 670 224 780 274 856 344 914 410 914 476 914 546 854 598 778 670 668 704 540 696 380L640 170H190z', skin)
    + f('M146 590C158 664 184 720 224 780 274 856 344 914 410 914 476 914 546 854 598 778 638 718 668 656 682 590 652 684 610 752 556 806 508 852 460 874 410 874 360 874 314 852 268 808 212 752 170 684 146 590z', deep, 'opacity=".42"')
    + f('M200 262C270 200 420 220 520 290 560 330 580 380 600 404L560 390C480 300 330 270 200 300z', deep, 'opacity=".45"')
    + [[78, 56], [60, 42], [42, 28]].map(([x, y]) => oval(256, 652, x * .7, y, lightSkin, 'opacity=".14"') + oval(566, 648, x * .7, y, lightSkin, 'opacity=".14"')).join('')
    + f('M256 700C272 660 330 650 374 670 392 664 418 662 444 666 494 652 538 668 542 706 500 688 470 690 440 698 400 688 330 688 256 700z', '#8a5a48', 'opacity=".09"')
    // Nose: slim straight bridge, the tip dipping below slanted nostrils
    + f('M426 492C430 530 440 560 462 580 480 594 480 622 464 632 452 618 440 612 428 616 412 590 408 540 426 492z', deep, 'opacity=".42"') + f('M350 500C346 536 338 562 324 582 334 580 346 566 352 546z', deep, 'opacity=".3"') + f('M382 500C376 540 374 570 378 596 382 604 394 604 398 596 402 566 398 530 396 500z', lightSkin, 'opacity=".6"')
    + f('M326 624C336 614 354 618 366 636 350 638 334 636 326 624zM452 624C442 614 424 618 412 636 428 638 444 636 452 624z', '#6b402c') + limb('M322 584C304 594 300 620 318 630M458 582C478 592 482 618 462 630M352 636C366 638 374 650 389 650 404 650 412 638 426 636', '#a86f50', 8)
    + '<g transform="translate(32 0) scale(.92 1)">' + f('M268 712C310 716 344 712 368 717 384 721 396 721 410 717 446 712 486 714 526 706 486 750 330 754 268 712z', '#bb796c') + f('M288 726C334 746 456 746 506 722 486 768 442 784 398 784 350 784 310 766 288 726z', '#d99d90') + limb('M256 702C290 730 336 740 372 738 390 744 408 742 426 740 472 738 508 728 538 698', '#603530', 8) + limb('M242 680q-9 18 6 34M552 676q9 18-6 34', deep, 8) + limb('M352 764q44 10 84 0', '#eec4b8', 7) + '</g>'
    + eye(0, 264) + eye(286, 258)
    + f('M156 428C186 384 258 368 336 392 360 400 366 420 354 430 340 438 320 420 290 414 240 406 200 410 156 428z', '#241914') + f('M664 424C630 382 560 368 484 392 460 400 454 420 464 430 478 438 500 420 530 414 580 406 620 410 664 424z', '#241914')
    + hair + GLASSES;
  const place = (x, y, a = 0, s = .086) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s * .86} ${s}) translate(-410 -902)">`;
  const head = (x, y, a) => `${place(x, y, a)}${HEAD}</g>`;
  // The same head from behind
  const rear = (x, y) => `${place(x, y)}${oval(118, 560, 36, 74, deep)}${oval(706, 560, 36, 74, deep)}${f('M120 540C70 440 58 330 76 250 94 176 150 152 192 150 200 70 280 10 410 4 560 0 690 80 744 200 780 300 760 440 704 540 690 680 640 760 580 800 500 830 330 830 246 800 180 760 134 680 120 540z', ink)}
    ${locks([190, 160, 90, 260, 90, 440, 170, 700], [420, 150, 380, 340, 390, 560, 410, 800], 16, DARK, 15)}${locks([440, 130, 480, 300, 440, 560, 430, 800], [520, 60, 760, 160, 760, 460, 650, 700], 16, DARK, 15)}</g>`;

  const DAY = {
    top: '#bcd2ea', arm: '#a9c3e0', far: '#8fadd0', line: '#7f9ec2', leg: '#343b55', legBack: '#282e44', bare: true, sole: '#1a1014', shoe: '#5b2f1b',
    torso: w => f('M94 107C86 114 74 117 65 121 55 125 51 133 52 145 54 158 58 167 60 178 64 199 66 220 66.5 243H153.5C154 220 156 199 160 178 162 167 166 158 168 145 169 133 165 125 155 121 146 117 134 114 126 107z', w.top) + f('M52.5 150C55 161 58.500 168 60 178 64 199 66 220 66.500 243H75C74 212 67 178 52.500 150zM167.500 150C165 161 161.500 168 160 178 156 199 154 220 153.500 243H145C146 212 153 178 167.500 150z', w.arm)
      + f('M96 106l14 27 14-27z', mid) + f('M96 103l14 29-12 9-13-29zM124 103l-14 29 12 9 13-29z', '#dbe7f5') + limb('M110 133v107', w.line, 1.8) + [152, 172, 192, 212, 230].map(y => `<circle cx="113" cy="${y}" r="1.700" fill="#fff"/>`).join('') + limb('M127 143h15v12q-7 6-15 0z', w.line, 1.8),
    waist: f('M66 239h88v9H66z', '#4a2616') + f('M104 239h12v9h-12z', '#d9b36a'), cuff: '', neck: '', behind: '',
  };
  const NIGHT = {
    top: '#e2d4b8', arm: '#d2c2a1', far: '#b8a784', line: '#a3916c', leg: '#4d5066', legBack: '#3d4054', sole: '#c9c4ba', shoe: '#f3f0e9',
    torso: w => f('M90 109C82 115 70 118 61 122 51 126 47.500 135 48.500 147 50.500 160 55 168 57 180 61 204 63 226 63 248H157C157 226 159 204 163 180 165 168 169.500 160 171.500 147 172.500 135 169 126 159 122 150 118 138 115 130 109z', w.top) + f('M80 116C92 142 128 142 140 116L149 122C140 158 80 158 71 122z', w.arm) + limb('M99 140v32M121 140v27', '#fff8e8', 2.6) + f('M85 200h50l9 36H76z', w.arm) + limb('M85 200l-9 36M135 200l9 36M85 200h50', w.line, 1.6),
    waist: f('M62 241h96v12H62z', '#b8a784'), cuff: w => w, neck: cup(77, 128, -12) + cup(143, 128, 12, -1), behind: oval(110, 112, 40, 16, '#b8a784') + limb('M75 108C64 84 88 80 110 80S156 84 145 108', '#3d4049', 5.5),
  };

  // The watch, on the left wrist: a Seiko Alpinist, green dial with gold markers. For another dial, change these colors
  const WATCH = { strap: '#6b3a1f', steel: '#d5d9df', edge: '#8d949e', dial: '#17573b', gold: '#f0cf7a' };

  const look = w => {
    // Arms: shoulder to elbow is 72, elbow to wrist 62, so a hanging hand ends at mid-thigh. Every pose keeps to that
    const taper = (x0, y0, r0, x1, y1, r1, color) => { const a = Math.atan2(y1 - y0, x1 - x0), n = (x, y, r, t) => `${(x + Math.cos(a + t) * r).toFixed(1)} ${(y + Math.sin(a + t) * r).toFixed(1)}`, q = Math.PI / 2;
      return f(`M${n(x0, y0, r0, q)}A${r0} ${r0} 0 0 1 ${n(x0, y0, r0, -q)}L${n(x1, y1, r1, -q)}A${r1} ${r1} 0 0 1 ${n(x1, y1, r1, q)}z`, color); };
    const along = (x0, y0, x1, y1, inner) => `<g transform="translate(${x1} ${y1}) rotate(${(Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI - 90).toFixed(1)})">${inner}</g>`; // at (x1, y1), with down as the way the arm points
    const watch = f('M-6.500-19H6.500L6 1H-6z', WATCH.strap) + f('M6-11.500h3.800v2.600H6zM6-7h3.400v2.400H6z', WATCH.edge) + oval(0, -9, 8.2, 8.2, WATCH.steel) + oval(0, -9, 6.6, 6.6, WATCH.dial)
      + `<circle cx="0" cy="-9" r="5.300" fill="none" stroke="${WATCH.gold}" stroke-width="1.300" stroke-dasharray=".9 1.875"/>` + limb('M0-9L-2.400-11M0-9L3-11.600', WATCH.gold, 1.1);
    const upper = (sx, sy, ex, ey, tone = w.arm) => taper(sx, sy, 14.5, ex, ey, 11.6, tone);
    const fore = (ex, ey, x, y, tone = w.arm, wrist = '') => w.bare
      ? taper(ex, ey, 10, x, y, 6.9, skin) + taper(ex, ey, 11.6, ex + (x - ex) * .18, ey + (y - ey) * .18, 11.3, tone) + along(ex, ey, ex + (x - ex) * .24, ey + (y - ey) * .24, `<rect x="-12.500" y="-5" width="25" height="10" rx="3.500" fill="${w.far}"/>`) + along(ex, ey, x, y, wrist)
      : taper(ex, ey, 10, x, y, 6.9, skin) + taper(ex, ey, 11.6, ex + (x - ex) * .72, ey + (y - ey) * .72, 10, tone) + along(ex, ey, ex + (x - ex) * .74, ey + (y - ey) * .74, `<rect x="-9.500" y="-5" width="19" height="10" rx="3" fill="${w.far}"/>`) + along(ex, ey, x, y, wrist);
    const arm = (sx, sy, ex, ey, x, y, tone, wrist) => upper(sx, sy, ex, ey, tone) + fore(ex, ey, x, y, tone, wrist);
    // A relaxed hand. d: 1 puts the thumb on the right, -1 on the left
    const hand = (ex, ey, x, y, d) => along(ex, ey, x, y, `<g transform="scale(${d} 1)">${f('M-6.200-3H6.200C9 3 10 9 9 15 8.600 22 7 28 4 30 0 32-5 31-6.500 27-9 20-9.500 8-6.200-3z', skin)}${f('M5 1C11 4 13.500 11 12.500 18 12 21 9 21 8.500 18L6 9z', skin)}${limb('M8 9q2 4 1 9M-2 18v9M2.500 18l-.5 9', deep, 1.3)}</g>`);
    const fist = (x, y) => oval(x, y, 9.5, 11, skin) + limb(`M${x - 5} ${y - 2}h7M${x - 5} ${y + 2.500}h7`, deep, 1.4);
    const shoe = (x, y, d = 1) => `<g transform="translate(${x} ${y}) scale(${d} 1)">${f('M-15 0V-13q0-6 8-6H7q4 7 16 9 10 2 10 10z', w.shoe)}${limb('M-15 0h47', w.sole, 3.500)}${w.bare ? limb('M8-17l5 6', '#3a1c0f', 2) : limb('M6-17l8 6M2-14l8 6', '#b9b3a8', 2)}</g>`;
    const stand = f('M69 212H151C155 232 156 250 155 272L151 350 145 458H118L114.500 360 111.500 277Q110 271 108.500 277L105.500 360 102 458H75L69 350 65 272C64 250 65 232 69 212z', w.leg) + limb('M110 222v34', w.legBack, 2) + limb('M86 292l2 154M134 292l-2 154', w.legBack, 1.5)
      + [1, -1].map(d => `<g transform="translate(110 0) scale(${d} 1) translate(-109 0)">${w.bare ? '' : limb('M79 455h19', w.legBack, 10)}${f('M64 475q0-15 12-22h25v22z', w.shoe)}${limb('M64 475h38', w.sole, 3.500)}${w.bare ? limb('M75 461l15 3M73 466l15 3', '#3a1c0f', 1.8) : limb('M77 459h14M74 465h17', '#b9b3a8', 2)}</g>`).join('');
    const neck = f('M97 84h26l2.500 28q-15.500 20-31 0z', mid) + f('M97 88h26l.8 9q-13 12-27.600 0z', deep);
    const body = w.behind + neck + w.torso(w) + w.waist;
    // Hanging down by the side, the watch on this one
    const rest = hand(170, 211, 170.500, 281, -1) + arm(155, 138, 170, 211, 170.500, 281, w.arm, watch);
    const palm = (x, y) => f(`M${x - 6} ${y}C${x - 11} ${y - 8} ${x - 11} ${y - 18} ${x - 8} ${y - 21}H${x + 8}C${x + 11} ${y - 16} ${x + 10} ${y - 6} ${x + 6} ${y}z`, skin) + limb(`M${x - 7} ${y - 19}l-5-13M${x - 2.500} ${y - 21}l-1.500-17M${x + 2.500} ${y - 21}l2.500-16M${x + 7} ${y - 19}l5.500-12`, skin, 5.4) + limb(`M${x + 7} ${y - 8}l8.500-8`, skin, 6);
    const climb = (held = '', flat) => limb('M100 224L89 328L60 446', w.legBack, 31) + shoe(58, 470) + (flat ? limb('M119 224L149 328L166 446', w.leg, 32) + shoe(170, 470) : limb('M119 224L166 294L158 384', w.leg, 32) + shoe(158, 408))
      + `<g transform="translate(110 0) scale(.93) translate(-110 -12)">${arm(141, 145, 160, 214, 214, 172, w.far, watch)}${held}${fist(221, 167)}<g transform="translate(110 0) scale(.86 1) translate(-110 0)">${body}</g>${arm(73, 143, 54, 214, 72, 281)}${hand(54, 214, 72, 281, 1)}${head(114, 101, 3)}<g transform="translate(110 0) scale(.86 1) translate(-108 0)">${w.neck}</g></g>`;
    return {
      hello: `${stand}<g transform="translate(110 0) scale(.93) translate(-110 -12)">${upper(64, 139, 32, 206)}<g class="wave">${palm(22, 141)}${fore(32, 206, 22, 139)}</g>${rest}${body}${head(110, 101, -3)}${w.neck}</g>`,
      climb: climb(),
      walk: climb('', true),
      coffee: climb('<g transform="translate(216 177)"><path d="M0-32h25v24q0 6-6 6H6q-6 0-6-6zM25-27h4q8 0 8 8t-8 8h-4" fill="#f4ead2"/><path d="M25-22h3q3 0 3 3t-3 3h-3z" fill="#4a1d14"/><path d="M3-32h19v4H3z" fill="#4a2a18"/><path class="steam" d="M8-39q-6-7 0-13t0-12M17-39q-6-7 0-13t0-12" fill="none" stroke="#fff9" stroke-width="3" stroke-linecap="round"/></g>'),
      // The throwing arm turns at the shoulder
      yard: `${stand}<g transform="translate(110 0) scale(.93) translate(-110 -12)">${arm(65, 138, 50, 211, 49.500, 281)}${hand(50, 211, 49.500, 281, 1)}<g class="arm">${rest}</g>${body}${head(110, 101, 3)}${w.neck}</g>`,
      // At the desk, from behind, headphones on
      back: arm(64, 141, 32, 205, 76, 236) + arm(156, 141, 188, 205, 144, 236) + neck + f('M90 109C82 115 70 118 61 122 51 126 47.500 135 48.500 147 50.500 160 55 168 57 180 61 204 63 226 63 252H157C157 226 159 204 163 180 165 168 169.500 160 171.500 147 172.500 135 169 126 159 122 150 118 138 115 130 109z', w.top) + f('M74 120q36-22 72 0 4 34-36 42-40-8-36-42z', w.far) + f('M86 122q24-12 48 0 0 22-24 28-24-6-24-28z', w.arm)
        + rear(110, 101) + limb('M79 54Q76 16 110 16T141 54', '#3d4049', 6) + limb('M80 46Q82 19 110 18.500', '#6d727d', 1.200) + cup(81, 68, 0, 1, 13, 27) + cup(139, 68, 0, -1, 13, 27),
    };
  };
  return { day: look(DAY), night: look(NIGHT) };
})();
