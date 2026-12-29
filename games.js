// The PS4 side of the Games room: Aryan's favourite games as original scenes, the PS4 on its shelf,
// and the one outline that turns from a PSP into a PS4 controller. Nothing here is copied from the games.
const Games = (() => {
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, r = (x, y, w, h, f, q = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${q}/>`;
  const line = (d, c, w, x = '') => p(d, 'none', `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
  const layer = (n, s) => `<g class="l${n}">${s}</g>`;
  const fade = (id, ...stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;

  // GTA 5: a west coast city at sundown, and an open road
  const palm = (x, y, h, c) => line(`M${x} ${y}q${h * .07} ${-h * .5} ${-h * .03} ${-h}`, c, h * .035) + [[-1, .02], [-.86, -.26], [-.42, -.36], [.32, -.38], [.8, -.24], [.95, .06], [-.6, .24], [.6, .26]].map(([a, b]) => p(`M${x - h * .03} ${y - h}q${a * h * .17} ${b * h * .5 - h * .1} ${a * h * .34} ${b * h * .5 + h * .06}q${-a * h * .16} ${-h * .09} ${-a * h * .34} ${-b * h * .5 - h * .06}z`, c)).join('');
  const tower = (x, w, h, c, lit) => r(x, 372 - h, w, h, c) + Array.from({ length: Math.floor(h / 17) * 3 }, (_, i) => (i * 7 + x) % 5 < 2 ? r(x + 5 + (i % 3) * (w - 10) / 3, 380 - h + Math.floor(i / 3) * 17, (w - 10) / 3 - 4, 7, lit) : '').join('');
  const city = `<defs>${fade('cs', [0, '#3b2a6b'], [.38, '#c2437c'], [.68, '#ff8a4c'], [1, '#ffd27a'])}${fade('cw', [0, '#ffb867'], [.5, '#c4507f'], [1, '#4a2c69'])}</defs>`
    + r(-60, 0, 1080, 380, 'url(#cs)') + '<circle cx="610" cy="300" r="86" fill="#ffe9a8"/>'
    + layer(1, p('M-80 372V300l90-44 70 26 96-62 84 40 70-30 96 60 90-22 110 40 120-58 90 40 104-22 100 40v74z', '#7a3a72') + r(-80, 372, 1120, 12, '#7a3a72'))
    + layer(2, [[300, 44, 96], [350, 38, 150], [394, 50, 210], [450, 40, 128], [496, 46, 262], [548, 54, 172], [608, 40, 120], [654, 48, 196], [708, 44, 108], [250, 44, 60], [758, 50, 70]].map(([x, w, h]) => tower(x, w, h, x % 4 ? '#43265c' : '#552f69', '#ffc46b')).join('') + r(517, 78, 4, 34, '#43265c'))
    + r(-60, 372, 1080, 70, 'url(#cw)') + [[540, 386, 150], [570, 398, 96], [520, 412, 190], [580, 426, 80]].map(([x, y, w]) => r(x, y, w, 4, '#ffe0a0', 'rx="2"')).join('')
    + layer(3, p('M-80 540v-92q560-46 1120-14v106z', '#2b2140') + p('M-80 454q560-46 1120-14v9q-560-32-1120 14z', '#d9c7b4') + line('M-60 512q520-34 1060-12', '#f3c766', 6, 'stroke-dasharray="54 40"')
      + palm(118, 456, 300, '#241a38') + palm(212, 450, 214, '#241a38') + palm(838, 440, 262, '#241a38') + palm(916, 444, 344, '#241a38'))
    + layer(4, `<g transform="translate(380 420)">${p('M0 62q-2-22 26-25l54-6 38-24q8-5 20-5h58q12 0 20 7l24 21 40 6q18 3 18 20v12q0 6-8 6H10q-9 0-10-12z', '#e23b3b')}${p('M90 31l33-21q5-3 12-3h22v24zM166 7h28q9 0 15 6l19 18h-62z', '#26203a')}${r(0, 50, 300, 6, '#a3242f')}${p('M4 42h20v9H2zM282 40h14v9h-13z', '#ffe9a8')}${[62, 236].map(x => `<circle cx="${x}" cy="72" r="24" fill="#16121f"/><circle cx="${x}" cy="72" r="12" fill="#cfd3de"/><circle cx="${x}" cy="72" r="4" fill="#16121f"/>`).join('')}</g>`);

  // Uncharted: a rope bridge to a lost city in the jungle
  const leaf = (x, y, s, a, c) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${p('M0 0q30-46 118-40Q92 22 0 0z', c)}${line('M4-2q50-22 100-34', '#0002', 3)}</g>`;
  const temple = p('M600 330V206h22v-34h24v-32h26v-34l44-40 44 40v34h26v32h24v34h22v124z', '#c9b27a') + p('M716 66l44 40v34h26v32h24v34h22v124H716z', '#a88f5c')
    + r(692, 232, 48, 98, '#33402f') + p('M692 232q24-32 48 0z', '#33402f') + [634, 664, 756, 786].map(x => r(x, 224, 14, 106, '#8c7648')).join('') + r(600, 206, 232, 9, '#ead79c') + r(646, 138, 140, 8, '#ead79c') + '<circle cx="716" cy="116" r="13" fill="#ead79c"/><circle cx="716" cy="116" r="6" fill="#8c7648"/>'
    + p('M612 206q8 40 0 62 -12-20-6-62zM800 172q14 40 4 74-14-30-10-74z', '#4f7d3f');
  const planks = Array.from({ length: 19 }, (_, i) => { const u = i / 18, x = 236 + u * 372, y = 352 - 18 * u + 190 * u * (1 - u); return i === 7 || i === 12 ? '' : r(x - 9, y, 17, 8, '#7a5230', `rx="2" transform="rotate(${(24 - u * 50).toFixed(0)} ${x} ${y})"`); }).join('');
  const jungle = `<defs>${fade('js', [0, '#f6d98a'], [.55, '#f3e8bd'], [1, '#a9cfae'])}${fade('jm', [0, '#dcebc6', 0], [1, '#dcebc6', .95])}</defs>` + r(-60, 0, 1080, 540, 'url(#js)') + '<circle cx="500" cy="120" r="58" fill="#fff6d2"/>'
    + layer(1, p('M-80 540V250l110-96 92 60 80-128 104 148 96-60 110 110 120-90 130 70 100-120 130 90v306z', '#8fb79a'))
    + layer(2, p('M640 540q-34-60-30-104-34-30-28-62-24-14-22-38 170-26 480-10v214z', '#4c7a55') + `<g transform="translate(0 24)">${temple}</g>` + p('M870 330q14 90 4 210h40q8-120-6-212z', '#e9f6f0') + p('M560 336q170-26 480-10v16q-300-14-478 14z', '#6fa35a'))
    + r(-60, 340, 1080, 200, 'url(#jm)')
    + layer(3, p('M-80 540V334q200-20 320 12 26 60 8 194z', '#3a5b44') + p('M-80 334q200-20 320 12v16q-140-28-320-12z', '#6fa35a')
      + line('M236 356Q420 470 608 336', '#5d3d22', 5) + line('M236 306Q420 404 608 286', '#8a5a34', 4) + planks + [.1, .28, .46, .64, .82].map(u => { const x = 236 + u * 372, q = (a, b, c) => (1 - u) ** 2 * a + 2 * u * (1 - u) * b + u * u * c; return line(`M${x} ${q(306, 404, 286)}V${q(356, 470, 336)}`, '#8a5a34', 3); }).join('') + r(228, 290, 12, 72, '#5d3d22', 'rx="3"') + r(602, 272, 11, 68, '#5d3d22', 'rx="3"'))
    + layer(4, p('M-80-10h330q-60 66-140 74T-80 190z', '#1f3d30') + leaf(-20, 120, 1.7, 30, '#2f5d49') + leaf(40, 40, 1.8, 42, '#27503f') + leaf(180, 0, 1.3, 58, '#2f5d49') + leaf(990, 560, 2.3, 205, '#27503f') + leaf(1000, 450, 1.8, 190, '#2f5d49') + leaf(900, 580, 1.8, 236, '#2f5d49') + leaf(-40, 560, 2, -14, '#27503f') + leaf(40, 580, 1.8, -44, '#2f5d49') + line('M330-10q14 90-6 150M352-10q-6 60 8 104', '#2f5d49', 5));

  // God of War: a frozen lake up north, a boat, and an axe with frost in it
  const pine = (x, y, h, c) => p(`M${x} ${y - h}l${h * .2} ${h * .36}h${-h * .08}l${h * .16} ${h * .3}h${-h * .1}l${h * .16} ${h * .34}h${-h * .68}l${h * .16} ${-h * .34}h${-h * .1}l${h * .16} ${-h * .3}h${-h * .08}z`, c);
  const north = `<defs>${fade('ns', [0, '#16283f'], [.5, '#3f6d86'], [1, '#c6dfe2'])}${fade('nl', [0, '#a9ccd3'], [1, '#2c5169'])}${fade('nm', [0, '#dcebee', 0], [1, '#dcebee', .9])}</defs>` + r(-60, 0, 1080, 540, 'url(#ns)')
    + line('M40 96q180-70 330 0t330-14 260 10', '#7fe3c4', 26, 'opacity=".22"') + line('M90 60q190-46 320 10t300-22', '#8fd0ff', 16, 'opacity=".25"')
    + layer(1, '<g transform="translate(0 26)">' + p('M-80 350l150-170 90 90L330 60l150 190 80-70 130 130L800 110l250 240z', '#5b8195') + p('M330 60l74 94-32-8-22 26-22-30-30 14-28-4zM800 110l66 64-30-4-24 22-22-26-30 6zM70 180l44 44-24-2-20 16-26-22z', '#eef7f8') + '</g>')
    + r(-60, 250, 1080, 104, 'url(#nm)')
    + layer(2, [[-20, 130], [40, 170], [104, 140], [160, 108], [706, 104], [760, 142], [822, 180], [890, 150], [950, 190]].map(([x, h]) => pine(x, 362, h, '#264a5a')).join(''))
    + r(-60, 354, 1080, 200, 'url(#nl)') + [[120, 392, 150], [520, 380, 210], [430, 424, 120], [250, 470, 170]].map(([x, y, w]) => r(x, y, w, 4, '#e3f1f2', 'rx="2" opacity=".6"')).join('')
    + layer(3, `<g transform="translate(286 354)">${p('M34 44q4-40 24-40t24 40zM102 46q2-26 16-26t16 26z', '#14232f')}<circle cx="58" cy="-6" r="13" fill="#14232f"/><circle cx="118" cy="12" r="9" fill="#14232f"/>${line('M84 14L136 78', '#3a2a20', 6)}${p('M-14 30q12 34 34 34h134q24 0 38-36-20 14-46 14H26Q2 42-14 30z', '#4b3324')}${line('M-14 30Q2 42 26 42h120q26 0 46-14', '#8a5f3f', 5)}${r(8, 72, 160, 4, '#e3f1f2', 'rx="2" opacity=".7"')}</g>`)
    + layer(4, p('M520 560q60-90 190-96t330 20v80z', '#eef7f8') + p('M560 560q90-54 220-52t260 30v30z', '#c6dce2')
      + `<g transform="translate(742 486) rotate(14)">${line('M0 0V-250', '#5a3b27', 17)}${line('M0-30V-96', '#a4763f', 19, 'stroke-dasharray="3 14"')}${p('M-10-262h20v78h-20z', '#8b98a5')}${p('M8-256q56-16 92-52 22 74-12 146-34-34-80-32z', '#b9c6cf')}${p('M100-308q22 74-12 146l-15-13q24-58 9-118z', '#f2fbff')}${p('M-8-250l-34 12v40l34 6z', '#8b98a5')}${line('M36-242l20-8M34-226l34-10M36-210l24-6', '#6fe0ff', 5)}<circle cx="0" cy="-222" r="6" fill="#6fe0ff"/></g>` + p('M690 500q50-26 104 0z', '#eef7f8') + pine(920, 520, 230, '#17323f') + pine(1000, 540, 290, '#112733'));

  // The shelf under the TV, with the PS4 on it: a slanted slab with one blue line of light
  const slab = (x, y, w, h, on) => `<g class="slab">${p(`M${x + h * .3} ${y}H${x + w}l${-h * .12} ${h * .44}H${x + h * .12}z`, '#2b2b33')}${p(`M${x + h * .3} ${y}H${x + w * .62}l${-h * .12} ${h * .44}H${x + h * .12}z`, '#43434d')}${p(`M${x + h * .1} ${y + h * .5}H${x + w - h * .14}l${-h * .14} ${h * .4}H${x}z`, '#1d1d23')}${r(x + h * .2, y + h * .43, w - h * .4, h * .08, '#050507')}<path class="lamp" d="M${x + w * .62} ${y}l${-h * .12} ${h * .44}" stroke="#5db4ff" stroke-width="${h * .08}"/>${r(x + h * .4, y + h * .9, h * .4, h * .1, '#0d0d10')}${r(x + w - h * .9, y + h * .9, h * .4, h * .1, '#0d0d10')}</g>`;
  const shelf = (x, y, w, h, [sx, sw, sh]) => `<g class="wood">${r(x, y, w, h, '#8a4a2a', 'rx="6"')}${r(x + 12, y + 16, w - 24, h - 28, '#4a2217', 'rx="3"')}${r(x, y, w, 9, '#b46a3d', 'rx="4"')}${r(x + 26, y + h, 12, 14, '#43190f')}${r(x + w - 38, y + h, 12, 14, '#43190f')}</g>` + slab(sx, y + h - 12 - sh, sw, sh);

  // Where everything sits once it's a PS4. Boxes are x, y, width, height; pads are centre x, centre y, scale
  const WIDE = { size: [1100, 712], tv: [150, 0, 800, 450], pad: [600, 470, 370, 234], set: r(420, 446, 14, 26, '#17171b') + r(666, 446, 14, 26, '#17171b') + shelf(60, 470, 980, 156, [130, 380, 84]) };
  const TALL = { size: [440, 632], tv: [0, 0, 440, 248], pad: [36, 392, 368, 232], set: r(130, 246, 10, 14, '#17171b') + r(300, 246, 10, 14, '#17171b') + shelf(4, 258, 432, 98, [96, 250, 54]) };

  // Both outlines have the same seven curves on each side, so one can turn into the other
  const psp = ([x, y, w, h], rx) => { const k = .5523, m = w / 2, a = h / 2, half = [[m, 0], [m + (m - rx) / 3, 0, m + (m - rx) / 2, 0, m + (m - rx) * .6, 0], [m + (m - rx) * .8, 0, w - rx * 1.1, 0, w - rx, 0], [w - rx + rx * k, 0, w, a - a * k, w, a], [w, a + a * k, w - rx + rx * k, h, w - rx, h], [w - rx * 1.1, h, m + (m - rx) * .8, h, m + (m - rx) * .6, h], [m + (m - rx) / 2, h, m + (m - rx) / 3, h, m, h]]; return place(half, x, y, w, 1); };
  const ds4 = ([x, y, w]) => { const half = [[170, 12], [195, 12, 215, 12, 232, 12], [248, 2, 286, 2, 298, 12], [318, 24, 330, 72, 336, 118], [342, 156, 346, 206, 316, 210], [290, 214, 276, 170, 256, 154], [238, 146, 210, 146, 170, 146]]; return place(half, x, y, 340, w / 340); };
  const place = (half, x, y, w, s) => {
    const [start, ...c] = half, put = (a, b) => [x + a * s, y + b * s], out = [put(...start)];
    for (const q of c) out.push(put(q[0], q[1]), put(q[2], q[3]), put(q[4], q[5]));
    const pts = half.flatMap((q, i) => i ? [[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]] : [q]).reverse().slice(1); // back up the other side
    for (const [a, b] of pts) out.push(put(w - a, b));
    return out;
  };
  const outline = (A, B, t, dy = 0) => { const q = A.map((a, i) => `${(a[0] + (B[i][0] - a[0]) * t).toFixed(2)} ${(a[1] + (B[i][1] - a[1]) * t + dy).toFixed(2)}`); return `M${q[0]}` + Array.from({ length: (q.length - 1) / 3 }, (_, i) => `C${q.slice(1 + i * 3, 4 + i * 3).join(' ')}`).join('') + 'Z'; };
  // The parts only a PS4 controller has, in its own 340-wide space
  const extras = () => `<g>${r(120, 8, 100, 58, '#2f2f37', 'rx="7"')}${r(121, 9, 98, 3, '#5a5a66', 'rx="1.5"')}<rect class="lamp" x="138" y="1" width="64" height="6" rx="3" fill="#5db4ff"/>${r(104, 26, 6, 15, '#4a4a55', 'rx="3"')}${r(230, 26, 6, 15, '#4a4a55', 'rx="3"')}${[118, 222].map(c => `<circle cx="${c}" cy="122" r="27" fill="#101014"/><circle cx="${c}" cy="120" r="21" fill="#3a3a43"/><circle cx="${c}" cy="120" r="14" fill="#26262c"/>`).join('')}<circle cx="170" cy="112" r="7" fill="#3a3a43"/></g>`;
  // What the PSP looks like behind its screen, in a 640 by 360 space
  const guts = r(0, 0, 640, 360, '#0c1512', 'rx="14"') + r(14, 14, 612, 332, '#1d4a3c', 'rx="10"') + line('M60 60H200L240 100H400L440 60H580M60 300H180L230 250H410L460 300H580M60 180H210M430 180H580M280 100V60M360 100V60M280 250V310M360 250V310M100 60V130H160M540 60V130H480M100 300V230H160M540 300V230H480', '#e0b04a', 5) + r(230, 110, 180, 130, '#15151a', 'rx="8"') + r(246, 126, 148, 98, '#2c2c35', 'rx="5"') + r(150, 110, 44, 44, '#15151a', 'rx="4"') + r(446, 110, 44, 44, '#15151a', 'rx="4"') + r(150, 206, 44, 44, '#15151a', 'rx="4"') + r(446, 206, 44, 44, '#15151a', 'rx="4"') + [60, 580].map(x => [60, 180, 300].map(y => `<circle cx="${x}" cy="${y}" r="10" fill="#e0b04a"/>`).join('')).join('');
  return { guts, list: [['GTA 5', city, '#ff8a4c'], ['Uncharted', jungle, '#6fa35a'], ['God of War', north, '#6fc3e0']], WIDE, TALL, psp, ds4, outline, extras };
})();
