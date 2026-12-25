// Toby, Aryan's golden retriever, drawn from his photo: pale coat, big chest, black collar.
// He sits in the Community garden, and plays fetch at the foot of the page.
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

// The house, cut open: a concrete frame, wooden slat screens and a garden. Every room is a link.
// Colours that change between day and night are CSS variables, set in site.css.
{
  const r = (x, y, w, h, f, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
  const c = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const l = (d, s, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
  const wood = '#6b2f1f', dark = '#43190f', con = 'var(--con)', shade = 'var(--con-dark)', pale = 'var(--con-pale)';
  // Wall with a floor strip and shade down the left, as the light comes from the right
  const room = (id, name, x, y, w, h, wall, side, floor, props) => `<a href="#${id}" class="room"><g transform="translate(${x} ${y})">
    ${r(0, 0, w, h, wall)}${p(`M0 0H${w * .2}L${w * .1} ${h}H0Z`, side)}${r(0, h - 16, w, 16, floor)}${props}${r(0, 0, w, h, '#2a0f1a26', 'class="dusk"')}
    <svg width="${w}" height="${h}"><ellipse cx="${w * .68}" cy="22" rx="${w * .6}" ry="${h * .95}" fill="url(#lamp)" class="dusk"/></svg>${l(`M${w * .68} 0V13`, dark, 2)}<circle class="bulb" cx="${w * .68}" cy="19" r="6" fill="#fff1b8"/>
    <rect class="glow" width="${w}" height="${h}" fill="#fff3c4"/>${y > 600 && w < 200 ? r(4, 4, w - 8, h - 8, 'none', 'stroke="#7a3f26" stroke-width="6"') : ''}<text x="${y < 600 ? 20 : 14}" y="34">${name}</text></g></a>`;

  let seed = 9; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cols = ['#e8553d', '#f3b43f', '#f4ead2', '#3f8f9c', '#d98ba0', '#8fb867'];
  const spines = (x, y, w) => { let s = '', a = x; while (a < x + w - 8) { const b = 7 + rnd() * 8, h = 26 + rnd() * 12; s += r(a, y - h, b, h, cols[rnd() * 6 | 0]) + r(a, y - h + 5, b, 2, '#0003'); a += b + 1; } return s + r(x - 6, y, w + 12, 5, dark); };

  const books = spines(120, 62, 130) + spines(120, 108, 130) + spines(120, 154, 130)
    + p('M22 154V108q0-14 16-14h26q16 0 16 14v46z', '#e8553d') + p('M14 154v-26q0-9 9-9t9 9v10h40v-10q0-9 9-9t9 9v26z', '#c13d2b') + p('M42 116l14-6 14 6v14l-14-5-14 5z', '#f4ead2')
  ;
  const movies = p('M94 48L222 92 94 128z', '#fff3c440') + r(18, 46, 78, 60, '#fdf6e0') + r(18, 46, 78, 60, 'none', `stroke="${dark}" stroke-width="5"`) + p('M48 62l24 14-24 14z', '#b32639')
    + r(198, 84, 28, 20, '#2a1416') + c(204, 78, 8, '#4a2a2c') + c(219, 76, 10, '#4a2a2c') + l('M212 104l-9 50M212 104l10 50', '#2a1416', 4)
    + [0, 1, 2].map(i => p(`M${40 + i * 48} 154v-22q0-8 8-8h22q8 0 8 8v22z`, i % 2 ? '#f3b43f' : '#e39a2c') + (i % 2 ? c(59 + i * 48, 116, 10, '#2a1416') : '')).join('');
  const music = r(10, 112, 130, 42, '#2a1416') + r(10, 112, 130, 6, '#5a3034') + [40, 110].map(x => c(x, 104, 21, '#1a0d10') + c(x, 104, 14, '#3a2226') + c(x, 104, 6, x < 60 ? '#e8553d' : '#3f8f9c')).join('') + r(66, 122, 18, 4, '#fdf6e0') + r(72, 118, 5, 12, '#f4ead2') + r(24, 134, 28, 5, '#e8553d') + r(98, 134, 28, 5, '#3f8f9c')
    + l('M58 82a17 17 0 0 1 34 0', '#2a1416', 5) + r(53, 78, 9, 15, '#b32639') + r(88, 78, 9, 15, '#b32639') + [[20, 74], [126, 66]].map(([x, y]) => c(x, y, 5, '#7a2b14') + l(`M${x + 4} ${y}v-20l9 5`, '#7a2b14', 3)).join('');
  const hr = r(104, 104, 122, 7, wood) + r(110, 111, 6, 43, wood) + r(212, 111, 6, 43, wood) + r(150, 62, 58, 38, '#20403d') + r(154, 66, 50, 30, '#f4ead2') + r(159, 72, 26, 4, '#e8553d') + r(159, 80, 38, 4, '#3f8f9c') + r(159, 88, 18, 4, '#3f8f9c') + r(174, 100, 10, 5, '#20403d')
    + r(116, 90, 22, 14, '#fdf6e0') + r(114, 86, 22, 14, '#f3b43f')
    + r(24, 54, 48, 58, '#b32639') + c(48, 76, 16, '#fdf6e0') + l('M48 76V66M48 76l7 4', '#20403d', 2.5) + r(34, 98, 28, 4, '#20403d') + r(39, 100, 18, 22, '#fdf6e0');
  // Loose paper on one side, the same paper filed on the other
  const systems = [[18, 128, -14], [44, 136, 9], [30, 112, 22], [62, 122, -24], [52, 98, 12], [24, 88, -8], [72, 84, 30]].map(([x, y, a], i) => `<g transform="rotate(${a} ${x + 11} ${y + 14})">${r(x, y, 22, 28, '#fdf6e0')}${r(x, y, 22, 6, cols[i % 4])}${r(x + 4, y + 12, 14, 2, '#c9b79a')}${r(x + 4, y + 17, 10, 2, '#c9b79a')}</g>`).join('')
    + r(118, 50, 96, 104, '#20403d') + [0, 1, 2, 3].map(i => r(124, 55 + i * 25, 84, 21, cols[i]) + r(154, 63 + i * 25, 24, 5, '#20403d')).join('') + r(126, 36, 30, 14, '#fdf6e0') + r(126, 36, 30, 4, cols[1]);
  const keys = r(22, 48, 160, 72, '#c98a4c') + r(22, 48, 160, 72, 'none', `stroke="${wood}" stroke-width="5"`)
    + [...Array(14).keys()].map(i => { const x = 40 + (i % 7) * 21, y = 62 + (i > 6) * 28; return `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#fdeec0" stroke-width="3"/>` + l(`M${x} ${y + 5}v11h4`, '#fdeec0', 3); }).join('')
    + p('M140 154v-20a16 16 0 0 1 32 0v20l-5-5-6 5-5-5-6 5-5-5z', '#f4f1ff') + c(151, 133, 2.5, '#222') + c(162, 133, 2.5, '#222');
  const games = p('M30 164V62l16-14h46l10 14v102z', '#e8553d') + p('M30 164V62l16-14v116z', '#b23726') + r(52, 64, 42, 34, '#14251f') + r(52, 90, 42, 8, '#a69275') + c(66, 84, 6, '#ff6b78') + r(78, 80, 9, 10, '#c4b396') + p('M46 106h54l6 10H46z', '#f3b43f') + c(58, 108, 4, '#14251f') + l('M80 110v-10', '#14251f', 3) + c(80, 98, 4, '#fdf6e0')
    + p('M110 164q-4-32 20-32t28 32z', '#3f8f9c') + p('M110 164q-4-32 20-32-10 8-8 32z', '#2f707b');
  // A blackboard with a house on it, and a small one built on the table
  const learning = r(18, 48, 124, 66, '#23483c') + r(18, 48, 124, 66, 'none', `stroke="${wood}" stroke-width="5"`) + l('M34 100V80l16-14 16 14v20zM46 100V88h8v12M80 66h46M80 78h34M80 90h42', '#f4ead2', 2.5)
    + r(24, 138, 112, 6, wood) + r(32, 144, 6, 20, wood) + r(122, 144, 6, 20, wood) + r(62, 118, 34, 20, '#fdf6e0') + p('M56 119l23-17 23 17z', '#b32639') + r(74, 125, 9, 13, '#3f8f9c') + r(108, 132, 20, 6, '#3f8f9c') + r(110, 126, 17, 6, '#f3b43f');
  const community = p('M0 0H330V180H0Z', '#f5c56b') + p('M0 120q70-18 150-6t180-10v76H0z', '#6fa35a') + r(0, 164, 330, 16, '#d9a566')
    // chabutro, the bird tower of the old city
    + r(66, 100, 14, 64, '#c9764a') + r(54, 156, 38, 9, '#a4532f') + p('M44 100l8-9h42l8 9z', '#a4532f') + r(49, 62, 48, 29, '#e39a5c') + [0, 1, 2].map(i => p(`M${54 + i * 14} 91V76a5 5 0 0 1 10 0v15z`, dark)).join('') + p('M42 62q31-34 62 0z', '#c9764a') + r(71, 38, 3, 9, dark)
    + [[112, 50, 1], [126, 66, 1], [28, 72, -1]].map(([x, y, d]) => l(`M${x} ${y}q5-7 9 0q5-7 9 0`, dark, 2.5)).join('')
    + l('M262 164q-6-30 2-52M262 140q-18-8-22-24M263 128q18-6 24-20M264 112q-2-16-8-26', '#6b3f22', 5) + [[238, 112, 19], [289, 104, 20], [256, 80, 21], [276, 134, 15]].map(([x, y, q]) => `<ellipse cx="${x}" cy="${y}" rx="${q}" ry="${q * .52}" fill="#2f6b3a"/><ellipse cx="${x + 2}" cy="${y - 3}" rx="${q * .8}" ry="${q * .34}" fill="#4f9450"/>`).join('')
    + r(0, 0, 330, 9, '#cfc8b8') + `<g fill="#7a3f26"><ellipse cx="200" cy="15" rx="22" ry="3.500"/><ellipse cx="247" cy="15" rx="22" ry="3.500"/></g>`
    + `<g transform="translate(94 101) scale(.3)">${TOBY}</g>` + c(142, 160, 5, '#d3e04f')
    + r(150, 146, 62, 6, wood) + r(156, 152, 5, 12, wood) + r(201, 152, 5, 12, wood) + '<g id="mini" transform="translate(156 81) scale(.242)"></g>';
  const kite = (x, y, s, a, b, t) => `<g transform="translate(${x} ${y}) rotate(18) scale(${s})">${p('M0-30L24 0 0 32-24 0z', a)}${p('M0-30L24 0 0 32z', b)}${l('M-24 0Q0-16 24 0M0-30V32', '#fff9', 1.5)}${p('M0 32l-8 12h16z', b)}</g>${l(t, 'var(--string)', 1.4)}`;

  // Concrete cast against boards, so the grain runs across it
  const cast = (x, y, w, h, line = 9) => r(x, y, w, h, con) + [...Array(Math.max(0, Math.ceil(h / line) - 1)).keys()].map(i => r(x, y + (i + 1) * line, w, 1.2, shade)).join('');
  const slab = y => r(26, y, 708, 14, con) + r(26, y, 708, 3, pale) + r(26, y + 11, 708, 3, shade);
  const fin = x => p(`M${x} 792V${x < 300 ? 172 : 164}l22 ${x < 300 ? -8 : 8}V792z`, con) + [...Array(62).keys()].map(i => r(x, 184 + i * 10, 22, 1.2, shade)).join('') + r(x < 300 ? x : x + 18, 174, 4, 618, x < 300 ? shade : pale);
  // Slat screens, slid open to let you see in. Light comes through them at night.
  const slats = (x, y, w) => `<g pointer-events="none">${r(x, y, w, 170, 'var(--behind)')}${[...Array(Math.floor(w / 6.4)).keys()].map(i => r(x + 1 + i * 6.4, y, 4, 170, 'var(--slat)')).join('')}${r(x, y, w, 4, dark)}${r(x, y + 166, w, 4, dark)}</g>`;
  const screens = slats(36, 238, 20) + slats(298, 238, 32) + slats(548, 238, 32) + slats(704, 238, 20) + slats(36, 424, 20) + slats(258, 424, 32) + slats(508, 424, 32) + slats(704, 424, 20);
  let s2 = 5; const rnd2 = () => (s2 = (s2 * 16807) % 2147483647) / 2147483647;
  const hedge = (a, b) => { let s = ''; for (let x = a; x < b; x += 11) s += `<ellipse cx="${x}" cy="${789 - rnd2() * 4}" rx="${9 + rnd2() * 3}" ry="${7 + rnd2() * 4}" fill="${rnd2() > .5 ? '#2f6b3a' : '#3f8748'}"/>`; for (let x = a; x < b; x += 13) s += c(x + rnd2() * 8, 783 + rnd2() * 7, 2.6, rnd2() > .25 ? '#e2403a' : '#f7a8a0'); return s; };
  // Evening comforts: lanterns up the kite string, a swag of lights, a cat, a cup of chai
  const on = (t, a, b, c) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c;
  const lanterns = [.22, .45, .68].map(t => { const x = on(t, 108, 190, 296), y = on(t, 100, 170, 188); return `<circle cx="${x}" cy="${y + 11}" r="19" fill="url(#lamp)"/>${r(x - 6, y + 2, 12, 17, '#ffcf66')}${r(x - 6, y + 2, 12, 3, '#e8553d')}${r(x - 6, y + 16, 12, 3, '#e8553d')}`; }).join('');
  const swags = [...Array(9).keys()].map(i => { const x = 40 + i * 75.5; return l(`M${x} 210Q${x + 38} 238 ${x + 75.5} 210`, dark, 1.5) + [.17, .39, .61, .83].map((t, j) => `<circle class="bulb b${(i + j) % 3}" cx="${x + 75.5 * t}" cy="${on(t, 210, 238, 210) + 3}" r="4" fill="${['#ffe08a', '#ffb56b', '#fff1b8'][(i + j) % 3]}"/>`).join(''); }).join('');
  const cat = `<g class="cat">${p('M462 204q-4-24 24-24 30 0 30 24z', '#e39a5c')}${p('M478 181l4 9M488 180l2 10M498 181v9', 'none', 'stroke="#b8703a" stroke-width="3"')}${c(468, 193, 11, '#e39a5c')}${p('M458 188l1-11 8 6zM470 182l7-6 2 10z', '#e39a5c')}${l('M462 194q2 2 4 0M470 194q2 2 4 0', dark, 1.6)}</g>${l('M514 202q14 2 12 14', '#e39a5c', 6)}`;
  const chai = `<g transform="translate(596 750)">${p('M0-13h15l-3 13H3z', '#c9764a')}${r(1, -13, 13, 3, '#7a3b1f')}<g class="steam">${l('M5-17q-4-5 0-9t0-9M11-17q-4-5 0-9t0-9', '#fff9', 2)}</g></g>`;
  document.getElementById('house').innerHTML = `<defs><radialGradient id="lamp"><stop stop-color="#ffd98a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
    <g class="sun">${c(640, 118, 62, '#fff3b030')}${c(640, 118, 38, '#ffe58a')}</g><g class="dusk">${[[30, 30], [150, 14], [330, 40], [410, 16], [500, 62], [560, 22], [716, 90], [270, 84], [470, 108], [60, 130]].map(([x, y], i) => c(x, y, i % 3 ? 1.6 : 2.4, '#fff3d0')).join('')}</g>
    ${kite(96, 62, 1, '#e8553d', '#c13d2b', 'M108 100Q190 170 296 188')}${kite(640, 40, .8, '#f3b43f', '#d98f1f', 'M630 72Q560 150 452 188')}${kite(214, 26, .55, '#fdf6e0', '#d98ba0', 'M208 48Q230 140 300 186')}${lanterns}
    <a href="#astronomy" class="room"><rect class="glow" x="40" y="96" width="680" height="126" fill="#fff3c4"/><rect x="40" y="96" width="680" height="126" fill="#0000"/>
      ${cast(556, 136, 118, 86)}${r(546, 126, 138, 12, con)}${r(546, 126, 138, 3, pale)}${r(546, 136, 138, 2.5, shade)}${r(596, 158, 60, 64, 'var(--behind)')}${[...Array(9).keys()].map(i => r(597 + i * 6.7, 158, 4.2, 64, 'var(--slat)')).join('')}
      ${l('M352 158l-24 64M352 158l26 64M352 158v64', '#f4ead2', 5)}<g transform="rotate(-32 352 154)">${r(296, 142, 96, 22, '#f3b43f')}${r(392, 136, 26, 34, '#d98f1f')}${r(282, 147, 16, 12, '#43190f')}</g>
      ${p('M262 222v-34q0-12 13-12t13 12v34z', 'var(--top)')}${c(277, 163, 12, '#c08259')}${p('M263 164q0-17 14-17t13 13q-8 0-13-4-6 6-14 8z', '#17121a')}${r(279, 160, 9, 7, 'none', 'stroke="#17121a" stroke-width="2"')}${l('M279 163h-9', '#17121a', 2)}
      <text x="54" y="188">Astronomy</text></a>
    ${cast(26, 206, 708, 18, 6)}${r(26, 204, 708, 3, pale)}
    ${cast(26, 222, 708, 584, 10)}
    ${room('books', 'Books', 40, 238, 268, 170, '#2d6b54', '#205040', '#8a4a2a', books)}
    ${room('movies', 'Movies &amp; TV', 320, 238, 238, 170, '#7d1f35', '#5c1426', '#43190f', movies)}
    ${room('music', 'Music', 570, 238, 150, 170, '#f0b03a', '#d6932a', '#a4532f', music)}
    ${room('systems', 'Systems', 40, 424, 228, 170, '#d98ba0', '#bd6d84', '#43190f', systems)}
    ${room('hr', 'HR tech', 280, 424, 238, 170, '#a9d8c8', '#86bfae', '#a4532f', hr)}
    ${room('privacy', 'Privacy', 530, 424, 190, 170, '#2c6f86', '#1f5468', '#43190f', keys)}
    ${room('games', 'Games', 40, 612, 168, 180, '#6a2f63', '#4e1f49', '#43190f', games)}
    ${room('learning', 'Learning', 220, 612, 160, 180, '#e88a55', '#cf6f3c', '#a4532f', learning)}
    ${room('community', 'Community', 392, 612, 328, 180, '#f5c56b', '#e0a94c', '#d9a566', community)}
    ${slab(224)}${slab(410)}${slab(596)}
    ${screens}${fin(16)}${fin(722)}${swags}${cat}${chai}
    ${hedge(48, 384)}${hedge(664, 716)}${cast(6, 794, 748, 36, 9)}${r(6, 792, 748, 4, pale)}`;
}
