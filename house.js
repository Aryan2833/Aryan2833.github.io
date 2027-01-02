// Toby, Aryan's golden retriever, drawn from his photo: pale coat, big chest, black collar.
// He sits beside Aryan in front of the house, and plays fetch at the foot of the page.
const TOBY = `<path class="tail" d="M132 206q52 8 66-36 4-24-10-20-4 10-12 14l2-10q-18 24-50 30z" fill="#e3b87c"/>
  <path d="M56 208q-12-52 10-94h68q22 42 10 94z" fill="#efd09a"/><ellipse cx="60" cy="190" rx="26" ry="23" fill="#e9c78f"/><ellipse cx="140" cy="190" rx="26" ry="23" fill="#e9c78f"/>
  <path d="M74 150h22v60H74zM104 150h22v60h-22z" fill="#f5deb2"/><path d="M36 213q0-12 15-12t15 12zM134 213q0-12 15-12t15 12zM68 213q0-13 15-13t15 13zM102 213q0-13 15-13t15 13z" fill="#fcecce"/>
  <path d="M54 98q-12 26 2 50l7-9 3 19 9-9 5 23 9-10 11 24 11-24 9 10 5-23 9 9 3-19 7 9q14-24 2-50-46-20-92 0z" fill="#fbe8c4"/>
  <path d="M78 128q0 18 6 28M100 134v32M122 128q0 18-6 28M66 118q-2 12 1 20M134 118q2 12-1 20" fill="none" stroke="#e6c48c" stroke-width="3" stroke-linecap="round"/><path d="M58 126l14 5-3 11-13-5z" fill="#2a1d1c"/>
  <path d="M57 68q0-44 43-46 43 2 43 46 2 26-14 40-12 10-29 10t-29-10Q55 94 57 68z" fill="#f3d8a6"/><path d="M80 28q20-8 40 0-6 18-10 34H90Q86 46 80 28z" fill="#fcecce"/>
  <path d="M68 36q-20 4-26 26-3 16-10 24l9-1-3 11 10-5 2 11q18-12 20-36zM132 36q20 4 26 26 3 16 10 24l-9-1 3 11-10-5-2 11q-18-12-20-36z" fill="#e3b87c"/>
  <path d="M78 92q22 10 44 0 0 26-22 28-22-2-22-28z" fill="#4a1d22"/><path d="M85 100q15 6 30 0 0 21-15 21t-15-21z" fill="#d76a92"/><path d="M100 103v11" stroke="#b84f78" stroke-width="2"/>
  <path d="M73 84q0-22 27-22t27 22q0 15-15 15-8 0-12-5-4 5-12 5-15 0-15-15z" fill="#fcecce"/>
  <path d="M85 71q0-10 15-10t15 10-15 16-15-16z" fill="#2a1d1f"/><path d="M92 67q8-4 16 0" fill="none" stroke="#7a6a70" stroke-width="2.5" stroke-linecap="round"/>
  <ellipse cx="81" cy="54" rx="10" ry="8" fill="#e3b87c" opacity=".7"/><ellipse cx="119" cy="54" rx="10" ry="8" fill="#e3b87c" opacity=".7"/><circle cx="82" cy="58" r="5.2" fill="#2a1416"/><circle cx="118" cy="58" r="5.2" fill="#2a1416"/><circle cx="84" cy="56" r="1.8" fill="#fff"/><circle cx="120" cy="56" r="1.8" fill="#fff"/>`;
const leg = (x, y, f, k) => `<path class="leg ${k}" d="M${x} ${y}h20l-3 44h9q5 0 5 7H${x + 3}z" fill="${f}"/>`;
const DASH = `<path class="tail" d="M58 74Q16 74 4 38 0 20 14 24q4 10 14 14l-4-10q20 22 44 26z" fill="#e3b87c"/>
  ${leg(66, 104, '#dcb277', 'k1')}${leg(152, 104, '#dcb277', 'k2')}
  <path d="M48 78q4-24 34-26 50-4 92 4 20 26 0 54-10 12-26 10l-6-6-7 9-8-8-8 8-8-9-9 6-9-8q-12 8-26 4-22-10-19-38z" fill="#efd09a"/>
  ${leg(56, 106, '#f5deb2', 'k2')}${leg(142, 106, '#f5deb2', 'k1')}
  <path d="M158 44q-10 26 0 48l8-6 2 16 10-8 6 14 10-14 9 4q8-24-2-46z" fill="#fbe8c4"/><path d="M164 78l12 8-5 9-11-8z" fill="#2a1d1c"/>
  <path d="M166 46q0-32 34-32 26 0 32 24l16 4q8 4 6 14-2 10-14 12-10 12-34 12-38-2-40-34z" fill="#f3d8a6"/><path d="M226 40l22 3q8 4 6 13-3 10-16 10-16 0-18-12z" fill="#fcecce"/>
  <path d="M184 24q-18 6-20 26-2 14-8 22l9-1-2 10 10-5q18-12 20-38z" fill="#e3b87c"/><path d="M242 39q14-2 15 6-2 8-11 7-6-4-4-13z" fill="#2a1d1f"/><path d="M224 68q10 4 18 0-2 14-10 14t-8-14z" fill="#d76a92"/><circle cx="214" cy="40" r="5" fill="#2a1416"/><circle cx="216" cy="38" r="1.7" fill="#fff"/>
  <circle class="held" cx="246" cy="72" r="13" fill="#d3e04f"/>`;

// The front of the house: two storeys in a thin concrete frame, an open balcony bay on the left,
// a long open one on the right, and a slim tower with a slatted front. Every room is a link. Rooms share one quiet palette and hold one main thing
// each; a room takes on its own colour when it is pointed at or reached by keyboard.
// 62 units to a metre at the house. Aryan, Toby and the car stand nearer to the viewer, so they are drawn larger.
// Colours that change between day and night are CSS variables, set in site.css.
{
  const r = (x, y, w, h, f, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
  const c = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
  const o = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const l = (d, s, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const at = (x, y, s, art) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
  const wood = '#8f5a3b', dark = '#3b2a26', cream = '#faf1de', clay = '#c4593c', teal = '#3f7f86', ochre = '#dba548';
  const con = 'var(--con)', shade = 'var(--con-dark)', pale = 'var(--con-pale)';
  let seed = 9; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Wall, its own colour underneath the hover, a floor, one thing standing on the floor (drawn up from y = 0), and the name
  const room = (id, name, x, y, w, h, tone, colour, props) => `<a href="#${id}" class="room"><g id="pic-${id}" transform="translate(${x} ${y})">
    ${r(0, 0, w, h, `var(--w${tone})`)}${r(0, 0, w, h, colour, 'class="own"')}<ellipse cx="${w / 2}" cy="${h * .55}" rx="${w * .62}" ry="${h * .62}" fill="url(#lamp)" class="dusk"/>${r(0, h - 12, w, 12, 'var(--floor)')}<g transform="translate(${w / 2} ${h - 12})">${props}</g>${r(0, 0, w, 9, '#2a0f1a1c')}
    ${r(2, 2, w - 4, h - 4, 'none', 'class="ring"')}</g><text x="${x + 16}" y="${y + 42}">${name}</text></a>`;

  const tones = [clay, cream, teal, cream, ochre, '#a9825f'];
  const row = (y, a, b) => { let s = '', x = a, n = 0; while (x < b - 9) { const w = 9 + rnd() * 5, q = 25 + rnd() * 9; s += r(x, y - q, w, q, tones[(n++ + (y & 3)) % 6]); x += w + 1.5; } return s; };
  const books = r(-40, -132, 168, 132, wood) + [-92, -51, -10].map(y => r(-34, y - 36, 156, 36, '#6e432b') + row(y, -30, 118)).join('')
    + r(-124, -14, 6, 14, dark) + r(-68, -14, 6, 14, dark) + p('M-124-12v-50q0-16 16-16h30q16 0 16 16v50z', '#cf7355') + p('M-134-10v-28q0-9 9-9t9 9v11h46v-11q0-9 9-9t9 9v28z', clay);
  const movies = r(-92, -140, 184, 92, '#221d22') + r(-87, -135, 174, 82, '#2f4a5a') + p('M-87-53v-26q50-22 92-6t82-10v42z', '#24394a') + c(44, -110, 12, '#f1d9a6') + r(-70, -10, 6, 10, dark) + r(64, -10, 6, 10, dark)
    + p('M-78-8v-18q0-14 14-14H64q14 0 14 14v18z', '#cf7355') + p('M-88-8v-20q0-8 8-8t8 8v8H72v-8q0-8 8-8t8 8v20z', clay) + l('M0-39v18', '#a9452b', 2);
  // Two decks and a laptop, on a table
  const music = r(-26, -104, 52, 34, '#2c2b31') + r(-23, -101, 46, 28, '#3a5560') + [0, 1, 2, 3, 4, 5, 6].map(i => r(-19 + i * 6, -87 - (i * 5 % 4) * 2.5, 3, 5 + (i * 5 % 4) * 5, ochre)).join('')
    + p('M-60-52l9-22H51l9 22z', '#34323a') + r(-60, -53, 120, 7, '#211f25') + [-32, 32].map(x => o(x, -64, 19, 8, '#1a191d') + o(x, -65, 14, 5.6, '#56545d') + o(x, -65, 5, 2.2, ochre)).join('') + r(-5, -70, 3, 11, cream) + r(2, -67, 3, 11, cream)
    + r(-66, -46, 132, 7, wood) + r(-58, -39, 7, 39, wood) + r(51, -39, 7, 39, wood);
  // Two screens on one long desk: a payroll run ticking off, and a new worker's card
  const screen = (x, inner) => `<g transform="translate(${x} 0)">${r(-46, -124, 92, 62, dark)}${r(-41, -119, 82, 52, cream)}${r(-8, -62, 16, 10, dark)}${r(-20, -54, 40, 3, dark)}${inner}</g>`;
  const hr = r(-132, -52, 264, 7, wood) + r(-122, -45, 7, 45, wood) + r(115, -45, 7, 45, wood)
    + screen(-62, r(-41, -119, 82, 11, clay) + [0, 1, 2].map(i => r(-33, -101 + i * 11, 42, 5, '#c9b393') + l(`M18 ${-99 + i * 11}l5 5 9-9`, teal, 3.5)).join(''))
    + screen(62, c(-20, -101, 8, clay) + p('M-34-77q0-14 14-14t14 14z', clay) + r(4, -108, 28, 5, '#c9b393') + r(4, -97, 22, 5, '#c9b393') + r(4, -86, 28, 5, teal));
  const keys = r(-66, -130, 132, 92, wood) + r(-60, -124, 120, 80, '#a9754f') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = -43 + (i % 4) * 28, y = -108 + (i > 3) * 38; return `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${cream}" stroke-width="3.500"/>` + l(`M${x} ${y + 6}v13h5M${x} ${y + 13}h4`, cream, 3.5); }).join('');
  const games = p('M-34 0v-112l10-18H32l10 18V0z', clay) + p('M-34 0v-112l10-18V0z', '#9d422b') + r(-18, -118, 52, 9, ochre) + r(-16, -102, 48, 38, '#26313a') + p('M-10-72l12-16 9 10 8-6 9 12z', '#6fa58c') + p('M-24-56h62l8 12h-70z', '#e7c98d') + l('M-6-48v-11', dark, 3.5) + c(-6, -62, 5, dark) + c(16, -50, 3.5, clay) + c(27, -50, 3.5, teal);
  const learning = r(-66, -124, 132, 84, wood) + r(-60, -118, 120, 72, '#3c5a50') + l('M-42-58v-24l20-17 20 17v24zM-28-58v-15h12v15M14-92h32M14-78h22M14-64h32', cream, 3) + r(-30, -40, 60, 4, wood);
  // My room: the hanging lit shelf, two monitors and the Mac, and someone at the desk after dark
  const mine = l('M2-104L37-138 72-104', dark, 1.8) + c(37, -138, 3, dark) + p('M2-100h70l10 26H-8z', '#ffd28a', 'opacity=".45"') + r(0, -104, 74, 5, wood) + [clay, cream, teal, ochre].map((q, i) => r(12 + i * 8, -124 + i % 2 * 3, 6.5, 20 - i % 2 * 3, q)).join('') + c(58, -110, 6, clay)
    + r(-74, -46, 148, 6, wood) + r(-68, -40, 6, 40, wood) + r(62, -40, 6, 40, wood) + r(-60, -84, 50, 32, dark) + r(-57, -81, 44, 26, teal) + r(-5, -84, 50, 32, dark) + r(-2, -81, 44, 26, ochre) + r(-38, -52, 6, 6, dark) + r(17, -52, 6, 6, dark) + p('M50-64h22l-2 18H48z', '#d5d6da')
    + `<g class="dusk" transform="translate(-34 -92) scale(.26)">${ME.night.back}</g>` + `<g class="dusk">${p('M-22-46q14-4 28 0l-2 26h-24z', '#2c2b31')}${r(-10, -20, 4, 20, '#2c2b31')}</g>`;

  // ---------- Planting ----------
  // A crown of leaves: dark underneath, lit from the upper right
  const crown = (list) => list.map(([x, y, q]) => c(x, y, q, 'var(--g1)')).join('') + list.map(([x, y, q]) => c(x + q * .12, y - q * .16, q * .8, 'var(--g2)')).join('') + list.filter((_, i) => i % 2 === 0).map(([x, y, q]) => `<path d="M${x - q * .3} ${y - q * .42}q${q * .5}-${q * .5} ${q} ${q * .1}" fill="none" stroke="var(--g3)" stroke-width="${q * .17}" stroke-linecap="round"/>`).join('');
  const tree = l('M112 656q8-62 0-118', 'var(--bark)', 17) + l('M112 570q-34-30-54-62M113 556q30-26 48-60M112 540v-60', 'var(--bark)', 9)
    + crown([[112, 470, 56], [52, 500, 44], [18, 470, 40], [168, 494, 42], [108, 506, 38], [206, 466, 30], [40, 428, 44], [92, 452, 52], [150, 440, 48], [70, 392, 40], [118, 384, 42], [178, 408, 32]]);
  const bush = (x, y, s, k = 0) => at(x, y, s, `<path d="M-46 0q-8-22 12-28 4-22 26-20 18-12 32 6 22 0 20 22 10 10 4 20z" fill="var(--g${1 + k % 3})"/><path d="M-22-8q0-20 18-26M10-6q2-18 18-22" fill="none" stroke="var(--g${1 + (k + 1) % 3})" stroke-width="4" stroke-linecap="round"/>`);
  const grass = (x, y, s, q = 'var(--g3)') => at(x, y, s, [-26, -16, -7, 2, 11, 20, 28].map((a, i) => `<path d="M${a * .3 - 2} 0Q${a * .5}-26 ${a}${-(38 + i * 7 % 13)}Q${a * .5 + 5}-22 ${a * .3 + 3} 0z" fill="${q}"/>`).join(''));
  // Long arching leaves with a pale rib, for the corner by the gate
  const leafy = (x, y, s) => at(x, y, s, [[-62, 1], [-34, 2], [58, 1], [32, 2], [-8, 3], [12, 2]].map(([a, k], i) => `<g transform="rotate(${a}) scale(${1 - (i % 3) * .08})"><path d="M0 0Q-26-52 0-112 26-52 0 0z" fill="var(--g${k})"/><path d="M0-4V-98" stroke="var(--g3)" stroke-width="2" opacity=".6"/></g>`).join(''));
  const blooms = (list, q) => list.map(([x, y]) => c(x, y, 3.4, q)).join('');
  const span = (a, b, d, f) => { let s = '', i = 0; for (let x = a; x < b; x += d) s += f(x + rnd() * d * .3, i++); return s; };

  // The garden beside the house: the big tree and a chabutro, the bird tower of the old city
  const chabutro = at(196, 654, 1, r(-6, -62, 12, 62, '#b9683f') + r(-17, -6, 34, 6, '#96502f') + p('M-24-62l7-8h34l7 8z', '#96502f') + r(-19, -96, 38, 26, '#dba06a') + [0, 1].map(i => p(`M${-13 + i * 15}-70v-13a5.500 5.500 0 0 1 11 0v13z`, dark)).join('') + p('M-26-96q26-30 52 0z', '#b9683f') + r(-1.5, -118, 3, 8, '#96502f'));

  const cast = (x, y, w, h) => r(x, y, w, h, con) + r(x, y, w, 3, pale) + r(x, y + h - 3, w, 3, shade);
  const post = (x, y, w, h) => r(x, y, w, h, con) + r(x, y, 3, h, pale) + r(x + w - 3, y, 3, h, shade);
  const fence = (x, y, w, h) => `<g fill="var(--slat)">${[...Array(Math.floor(w / 11)).keys()].map(i => `<rect x="${x + i * 11}" y="${y}" width="4" height="${h}"/>`).join('')}</g>`;
  const on = (t, a, b, c) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c;
  const swags = `<g class="dusk">${[0, 1].map(i => { const x = 264 + i * 168; return l(`M${x} 214Q${x + 84} 236 ${x + 168} 214`, '#0006', 1.5) + [.1, .3, .5, .7, .9].map((t, j) => `<circle class="bulb b${(i + j) % 3}" cx="${x + 168 * t}" cy="${on(t, 214, 236, 214) + 3}" r="3.600" fill="#ffe3a0"/>`).join(''); }).join('')}</g>`;

  document.getElementById('house').innerHTML = `<defs><radialGradient id="lamp"><stop stop-color="#ffe2a0" stop-opacity=".8"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient><linearGradient id="road" x2="0" y2="1"><stop stop-color="var(--road1)"/><stop offset="1" stop-color="var(--road2)"/></linearGradient></defs>
    <g class="sun">${c(1370, 130, 50, '#fff3b030')}${c(1370, 130, 32, '#ffe58a')}</g><g class="dusk">${[[60, 80], [170, 54], [330, 70], [420, 56], [560, 92], [640, 62], [1040, 58], [1130, 124], [1230, 60], [1420, 230], [1340, 290], [210, 190], [30, 200]].map(([x, y], i) => c(x, y, i % 3 ? 1.8 : 2.8, '#fff3d0')).join('')}${c(1370, 130, 24, '#f4ecd4')}${c(1380, 123, 22, '#1a3350')}</g>
    <g fill="var(--far)">${span(-900, 250, 74, (x, i) => o(x, 640, 66, 60 + (i * 7 % 5) * 9, 'var(--far)'))}${span(1290, 2400, 74, (x, i) => o(x, 640, 66, 74 + (i * 7 % 5) * 11, 'var(--far)'))}</g>
    ${r(1262, 572, 1110, 92, 'var(--wall)')}${r(1262, 572, 1110, 4, shade)}
    <path d="M-900 634q600-12 1160 0v40H-900z" fill="var(--lawn)"/>
    <a href="#community" class="room"><rect x="0" y="330" width="246" height="330" fill="#0000"/><g id="pic-community">${o(110, 656, 96, 6, '#0002')}${tree}${chabutro}</g><text x="14" y="334" class="out">Community</text></a>
    <a href="#astronomy" class="room"><rect x="290" y="78" width="450" height="108" fill="#0000"/>
      ${at(618, 184, 1.1, l('M0-58l-24 58M0-58l24 58M0-58V0', dark, 4.5) + `<g transform="rotate(-32 0 -62)">${r(-52, -73, 90, 21, ochre)}${r(38, -78, 24, 31, '#b97f2c')}${r(-65, -68, 14, 11, dark)}</g>`)}
      <text x="316" y="164" class="out">Astronomy</text></a>
    <g transform="translate(884 56)">${r(0, 0, 110, 134, 'var(--behind)')}${[...Array(9).keys()].map(i => r(5 + i * 12, 0, 6, 134, 'var(--slat)')).join('')}</g>${post(870, 44, 14, 146)}${post(992, 44, 14, 146)}
    ${post(286, 162, 12, 30)}${post(1192, 164, 12, 30)}
    ${cast(250, 186, 1022, 478)}
    ${room('room', 'My room', 264, 212, 178, 210, 2, '#8fb3bd', mine)}
    ${room('music', 'Music', 448, 212, 152, 210, 1, '#f0bd5c', music)}
    ${room('books', 'Books', 614, 212, 318, 210, 1, '#8dbd97', books)}
    ${room('movies', 'Movies &amp; TV', 938, 212, 320, 210, 2, '#e39a8c', movies)}
    ${room('learning', 'Learning', 264, 440, 174, 210, 3, '#f0a572', learning)}
    ${room('games', 'Games', 444, 440, 156, 210, 1, '#b99ac6', games)}
    ${room('hr', 'HR tech', 614, 440, 426, 210, 2, '#9fd3c1', hr)}
    ${room('privacy', 'Privacy', 1046, 440, 212, 210, 1, '#86b9cc', keys)}
    <g pointer-events="none">${l('M264 392H600M264 405H600', dark, 1.4)}
    ${cast(244, 188, 360, 24)}${cast(250, 422, 352, 18)}${post(250, 164, 14, 500)}
    ${cast(598, 184, 682, 28)}${cast(598, 420, 682, 20)}${post(600, 162, 14, 502)}${post(1258, 162, 16, 502)}${swags}
    ${r(-900, 650, 3272, 20, con)}${r(-900, 650, 3272, 3, pale)}
    ${span(-900, 560, 92, (x, i) => (i % 3 ? bush(x + 30, 704, .62 + (i * 5 % 4) * .1, i) : grass(x + 40, 704, 1.15)) + (i % 4 === 1 ? blooms([[x + 12, 676], [x + 24, 668], [x + 36, 678]], '#e58b6d') : ''))}
    ${fence(-900, 672, 1460, 34)}${cast(-900, 704, 1460, 20)}
    ${span(586, 1168, 40, (x, i) => i % 5 === 2 ? grass(x + 10, 676, .85) : bush(x + 10, 677, .5 + (i * 7 % 4) * .1, i))}${blooms([[640, 652], [652, 658], [812, 654], [824, 648], [1000, 654], [1090, 652], [1102, 658]], '#e58b6d')}
    ${cast(560, 674, 632, 50)}${post(556, 666, 12, 58)}${post(1182, 666, 12, 58)}
    ${[[590, 30], [612, 44], [628, 26], [764, 34], [780, 22], [900, 40], [918, 26], [936, 34], [1040, 24], [1130, 42], [1148, 28]].map(([x, q], i) => l(`M${x} 675q${i % 2 ? 5 : -5} ${q / 2} 0 ${q}`, `var(--g${1 + i % 3})`, 5) + [0, 1, 2].map(j => o(x + (j % 2 ? 4 : -4), 682 + j * q * .3, 5, 3.4, `var(--g${1 + (i + 1) % 3})`)).join('')).join('')}
    ${fence(1196, 664, 1180, 60)}${r(1196, 668, 1180, 3, 'var(--slat)')}${leafy(1226, 724, .92)}
    <rect x="-900" y="724" width="3272" height="80" fill="url(#road)"/>${r(-900, 724, 3272, 5, '#0002')}
    ${at(752, 676, .92, CAR)}
    ${r(-900, 800, 3272, 7, pale)}${r(-900, 807, 3272, 80, 'var(--pave)')}${[...Array(30).keys()].map(i => l(`M${-880 + i * 110} 807l${(i - 17) * 5} 80`, 'var(--joint)', 2)).join('')}
    ${span(-900, 420, 84, (x, i) => i % 3 === 1 ? grass(x + 30, 874, 1.35, `var(--g${2 + i % 2})`) : bush(x + 30, 876, .8 + (i * 5 % 3) * .12, i))}
    ${o(1212, 851, 60, 6, '#0003')}${at(1154, 729, .57, TOBY)}${o(1366, 853, 84, 7, '#0003')}</g><g id="hi" transform="translate(1277 483) scale(.8)" pointer-events="none"></g>`;
}
