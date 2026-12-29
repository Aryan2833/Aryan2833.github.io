{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const india = (o, d = new Date()) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...o }).format(d);

// ---------- Community: clear the haze, plant the riverbank ----------
const { PX, river, paint } = Scenes;
function plant(x, y) {
  if (river.trees.length < 60) river.trees.push([x, y, .8 + Math.random() * .7, Math.random() > .5]);
  planted();
}
function planted() {
  const n = river.trees.length, k = river.smoking, trees = `${n} tree${n > 1 ? 's' : ''} planted`;
  $('trees').textContent = (k ? `${k} chimney${k > 1 ? 's are' : ' is'} smoking` : 'The sky is clear') + (n ? `, ${trees}` : '') + (n >= 60 ? '. The bank is full.' : '.');
  $('report').disabled = !k;
  paint();
}
$('river').addEventListener('click', e => {
  const b = $('river').getBoundingClientRect(), y = (e.clientY - b.top) / PX;
  plant((e.clientX - b.left) / PX / river.w, Math.max(.05, Math.min(1, (y - river.by) / (river.h - river.by))));
});
$('plant').addEventListener('click', () => plant(.04 + Math.random() * .92, .05 + Math.random() * .9));
$('report').addEventListener('click', () => { if (river.smoking) river.smoking--; planted(); });
$('clear').addEventListener('click', () => { river.trees = []; river.smoking = 3; planted(); });

// ---------- Systems: turn the pile into four trays ----------
const TRAYS = [['Requests', '#e8553d'], ['Approvals', '#f3b43f'], ['Records', '#3f8f9c'], ['Follow-ups', '#6fa35a']];
let sorted = false;
const heap = [...Array(24).keys()].map(i => { const r = k => { const v = Math.sin(i * 91.7 + k * 37.3) * 9973; return v - Math.floor(v); }; return [40 + r(1) * 400, 50 + r(2) * 330, r(3) * 90 - 45]; });
$('papers').innerHTML = TRAYS.map(([n, f], i) => `<g class="tray"><rect x="${i * 142}" y="452" width="132" height="42" rx="6" fill="#fdf6e0"/><rect x="${i * 142}" y="488" width="132" height="8" fill="${f}"/><text x="${i * 142 + 66}" y="479">${n}</text></g>`).join('')
  + heap.map((_, i) => `<g class="sheet"><rect x="4" y="5" width="92" height="116" fill="#0002"/><rect width="92" height="116" fill="#fdf6e0"/><rect width="92" height="20" fill="${TRAYS[i % 4][1]}"/>${[34, 48, 62, 76].map((y, j) => `<rect x="12" y="${y}" width="${[68, 54, 62, 36][(i + j) % 4]}" height="5" fill="#cdbb95"/>`).join('')}<circle cx="74" cy="98" r="8" fill="none" stroke="${TRAYS[i % 4][1]}" stroke-width="4"/></g>`).join('');
function arrange() {
  $('papers').querySelectorAll('.sheet').forEach((s, i) => {
    const [x, y, a] = sorted ? [(i % 4) * 142 + 20, 20 + Math.floor(i / 4) * 58, 0] : heap[i];
    s.style.transitionDelay = sorted ? i * 25 + 'ms' : '0ms'; s.style.transform = `translate(${x}px,${y}px) rotate(${a}deg)`;
  });
  $('papers').classList.toggle('sorted', sorted);
  $('sort').textContent = sorted ? 'Mess it up again' : 'Sort it out';
  $('mess').textContent = sorted ? '24 papers, four trays. Anyone can find anything.' : '24 papers, and nobody knows whose they are.';
}
arrange();
$('sort').addEventListener('click', () => { sorted = !sorted; arrange(); });

// ---------- HR tech: small drawings of UPS and Data Desk, with made-up data ----------
// Each button flips its drawing between before and after. The note under it says the same in words, for screen readers too.
const flips = (button, box, note, before, after) => $(button).addEventListener('click', () => {
  const on = $(box).classList.toggle('on');
  [$(note).textContent, $(button).textContent] = on ? after : before;
});
flips('runmonth', 'ups', 'upsnote', ['Two files in. Nothing made yet.', 'Run a month'], ['Checked. Register, bank file, slips, and PF and ESIC files are ready.', 'Start again']);
flips('tidy', 'desk2', 'desknote', ['This is how it looks in a chat.', 'See it in Data Desk'], ['The same worker, complete and checked.', 'Back to the chat']);

// ---------- Learning: from an empty plot to a finished home ----------
const LEVELS = ["Zero. It's just some land.", 'Level 1. You know where it begins and ends.', 'Level 2. You can read the papers.', "Level 3. You know what it's worth.", 'Level 4. You can spot the catch.', 'Hero. You could teach someone else.'];
const bricks = (x, y, w, h) => { let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f4ead2"/><rect x="${x}" y="${y}" width="${w * .22}" height="${h}" fill="#dccba4"/>`; for (let j = 0; j * 26 < h - 14; j++) for (let i = 0; i < 3; i++) s += `<rect x="${x + 14 + ((i * 97 + j * 53) % (w - 44))}" y="${y + 12 + j * 26}" width="20" height="5" fill="#d2be92"/>`; return s; };
$('plot').innerHTML = `<circle cx="440" cy="96" r="50" fill="#ffd98a"/><path d="M0 330q150-56 300-22t260-20v152H0z" fill="#c9683a"/><path d="M30 356L120 318H470L540 356 500 410H60z" fill="#a4532f"/><path d="M60 410H500v14H60z" fill="#7a3b1f"/>
  <path d="M86 372q6-14 12 0M150 392q6-14 12 0M420 386q6-14 12 0M330 398q6-14 12 0" fill="none" stroke="#6fa35a" stroke-width="4"/>
  <g class="st"><path d="M58 402V368M132 332V304M462 332V304M504 402V368" stroke="#fdf6e0" stroke-width="8"/><path d="M58 376L132 312H462L504 376z" fill="none" stroke="#fdf6e0" stroke-width="3" stroke-dasharray="10 7"/></g>
  <g class="st"><path d="M140 344H440V376H140z" fill="#c9b79a"/><path d="M140 344H440v7H140z" fill="#eadcc0"/></g>
  <g class="st">${bricks(156, 230, 268, 114)}<rect x="266" y="274" width="48" height="70" fill="#6b2f1f"/><circle cx="305" cy="311" r="4" fill="#f3b43f"/><rect x="184" y="264" width="52" height="42" fill="#2c6f86"/><rect x="344" y="264" width="52" height="42" fill="#2c6f86"/></g>
  <g class="st"><rect x="144" y="216" width="292" height="16" fill="#b32639"/>${bricks(196, 130, 188, 86)}<rect x="222" y="154" width="42" height="40" fill="#2c6f86"/><rect x="316" y="154" width="42" height="40" fill="#2c6f86"/><path d="M176 132L290 62 404 132z" fill="#b32639"/><path d="M176 132L290 62 262 132z" fill="#8c1a2b"/></g>
  <g class="st"><g fill="#ffe08a"><rect x="184" y="264" width="52" height="42"/><rect x="344" y="264" width="52" height="42"/><rect x="222" y="154" width="42" height="40"/><rect x="316" y="154" width="42" height="40"/></g><path d="M210 264v42M184 285h52M370 264v42M344 285h52M243 154v40M337 154v40" stroke="#6b2f1f" stroke-width="4"/><rect x="462" y="300" width="11" height="74" fill="#6b3f22"/><circle cx="446" cy="288" r="28" fill="#2f6b3a"/><circle cx="488" cy="284" r="30" fill="#2f6b3a"/><circle cx="466" cy="256" r="32" fill="#3f8748"/><circle cx="478" cy="248" r="16" fill="#6fae52"/><path d="M290 62V22" stroke="#6b2f1f" stroke-width="5"/><path d="M292 22h44l-12 12 12 12h-44z" fill="#f3b43f"/></g>`;
let level = 0;
function levelTo(n) {
  level = n; $('plot').querySelectorAll('.st').forEach((s, i) => s.classList.toggle('on', i < n));
  $('level').textContent = LEVELS[n]; $('up').disabled = n === 5; $('up').textContent = n === 5 ? 'All the way up' : 'Level up';
}
$('up').addEventListener('click', () => level < 5 && levelTo(level + 1));
$('zero').addEventListener('click', () => levelTo(0));

// ---------- Astronomy: the planets on a date ----------
// Orbits at J2000 and their change per century (JPL's approximate elements, good from 1800 to 2050):
// name, a, e, mean longitude, its rate, perihelion, its rate, colour, drawn size
const PLANETS = [
  ['Mercury', .38709927, .20563593, 252.2503235, 149472.67411175, 77.45779628, .16047689, '#c9b79a', 6],
  ['Venus', .72333566, .00677672, 181.9790995, 58517.81538729, 131.60246718, .00268329, '#f4d9a0', 9],
  ['Earth', 1.00000261, .01671123, 100.46457166, 35999.37244981, 102.93768193, .32327364, '#4fa3c7', 9],
  ['Mars', 1.52371034, .0933941, -4.55343205, 19140.30268499, -23.94362959, .44441088, '#e8553d', 7],
  ['Jupiter', 5.202887, .04838624, 34.39644051, 3034.74612775, 14.72847983, .21252668, '#e0a878', 17],
  ['Saturn', 9.53667594, .05386179, 49.95424423, 1222.49362201, 92.59887831, -.41897216, '#f0cf8a', 14],
  ['Uranus', 19.18916464, .04725744, 313.23810451, 428.48202785, 170.9542763, .40805281, '#9ad9d6', 11],
  ['Neptune', 30.06992276, .00859048, -55.12002969, 218.45945325, 44.96476227, -.32241464, '#5a7fe0', 11],
];
const rad = Math.PI / 180, cent = ms => (ms / 864e5 + 2440587.5 - 2451545) / 36525, turn = d => ((d % 360) + 360) % 360;
function planetAt([, a, e, L, dL, w, dw], T) {
  const peri = w + dw * T, M = turn(L + dL * T - peri) * rad;
  let E = M; for (let i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E);
  return { lon: turn(Math.atan2(y, x) / rad + peri), r: Math.hypot(x, y) };
}
// Main terms of the moon's motion (Meeus)
function moonLon(T) {
  const s = d => Math.sin(d * rad), D = 297.8501921 + 445267.1114034 * T, M = 357.5291092 + 35999.0502909 * T, m = 134.9633964 + 477198.8675055 * T, F = 93.272095 + 483202.0175233 * T;
  return 218.3164477 + 481267.88123421 * T + 6.288774 * s(m) + 1.274027 * s(2 * D - m) + .658314 * s(2 * D) + .213618 * s(2 * m) - .185116 * s(M) - .114332 * s(2 * F)
    + .058793 * s(2 * D - 2 * m) + .057066 * s(2 * D - M - m) + .053322 * s(2 * D + m) + .045758 * s(2 * D - M) - .040923 * s(M - m) - .03472 * s(D) - .030383 * s(M + m);
}
function skyOn(ms) {
  const T = cent(ms), at = PLANETS.map(p => planetAt(p, T)), xy = q => [q.r * Math.cos(q.lon * rad), q.r * Math.sin(q.lon * rad)], home = xy(at[2]);
  const away = at.map((q, i) => { const [x, y] = xy(q); return [PLANETS[i][0], Math.hypot(x - home[0], y - home[1])]; });
  const elong = turn(moonLon(T) - (at[2].lon + 180 + 1.397 * T));
  return { at, away, elong, lit: (1 - Math.cos(elong * rad)) / 2 };
}
const ORBIT = [50, 76, 104, 132, 164, 196, 222, 246];
$('orrery').innerHTML = [...Array(70).keys()].map(i => { const a = i * 2.4, q = 40 + (i * 53) % 215; return `<circle cx="${Math.cos(a) * q}" cy="${Math.sin(a) * q}" r="${i % 5 ? .9 : 1.6}" fill="#f4ecd4" opacity=".6"/>`; }).join('')
  + ORBIT.map(q => `<circle r="${q}" fill="none" stroke="#3a5488" stroke-width="1.5"/>`).join('')
  + '<circle r="38" fill="#f0b03a" opacity=".18"/><circle r="26" fill="#f0b03a"/><circle r="19" fill="#ffd87a"/>'
  + PLANETS.map(([n, , , , , , , f, q]) => `<g class="planet"><g class="ball"><circle r="${q}" fill="${f}"/>${n === 'Jupiter' ? `<path d="M-16-5H16M-16 5H16" stroke="#b8744a" stroke-width="3"/>` : n === 'Earth' ? '<path d="M-6-5q5-3 7 1t-3 4zM1 2q5-1 5 2t-4 3z" fill="#6fae52"/>' : ''}<path d="M0 ${-q}A${q} ${q} 0 0 1 0 ${q}A${q * 1.3} ${q * 1.3} 0 0 0 0 ${-q}" fill="#0004"/>${n === 'Saturn' ? '<ellipse rx="24" ry="6" fill="none" stroke="#d9a866" stroke-width="3"/>' : ''}</g><text y="${q + 15}">${n}</text></g>`).join('');
const balls = [...$('orrery').querySelectorAll('.planet')];
let shown = Date.now(), live = true, running = 0;
function draw() {
  const { at, away, elong, lit } = skyOn(shown), today = live && !running;
  at.forEach((q, i) => {
    const a = q.lon * rad; // counter-clockwise, as seen from the north
    balls[i].setAttribute('transform', `translate(${(Math.cos(a) * ORBIT[i]).toFixed(1)} ${(-Math.sin(a) * ORBIT[i]).toFixed(1)})`);
    balls[i].firstChild.setAttribute('transform', `rotate(${(-q.lon).toFixed(1)})`); // night side faces away from the sun
  });
  // Two planets close together: lift the second name above its planet
  const tags = balls.map(b => b.querySelector('text')), boxes = [];
  tags.forEach(t => { t.dataset.y ??= t.getAttribute('y'); t.setAttribute('y', t.dataset.y); });
  if (!running) tags.forEach(t => {
    const hit = () => { const m = t.getBoundingClientRect(); return boxes.some(o => m.left < o.right && m.right > o.left && m.top + 3 < o.bottom && m.bottom - 3 > o.top); };
    if (hit()) { t.setAttribute('y', 8 - t.dataset.y); }
    boxes.push(t.getBoundingClientRect());
  });
  $('when').textContent = (today ? 'Today, ' : '') + india({ day: 'numeric', month: 'long', year: 'numeric' }, new Date(shown));
  const names = ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'];
  const k = elong < 8 || elong > 352 ? 0 : elong < 82 ? 1 : elong < 98 ? 2 : elong < 172 ? 3 : elong < 188 ? 4 : elong < 262 ? 5 : elong < 278 ? 6 : 7;
  const [near, au] = away.filter(x => x[0] !== 'Earth').sort((p, q) => p[1] - q[1])[0];
  $('facts').textContent = `${names[k]}, ${Math.round(lit * 100)}% lit. The nearest planet to Earth is ${near}, about ${Math.round(au * 149.6)} million km away.`;
  const w = 44 * Math.cos(elong * rad), wax = elong < 180; // the lit limb is on the right while waxing
  $('phase').innerHTML = `<circle r="44" fill="#2c4069"/><path d="M0-44A44 44 0 0 ${wax ? 1 : 0} 0 44A${Math.abs(w).toFixed(1)} 44 0 0 ${(w > 0) === wax ? 0 : 1} 0-44" fill="#fdf6e0"/>`;
}
function halt() { cancelAnimationFrame(running); running = 0; $('run').textContent = 'Run time'; }
draw(); setInterval(() => { if (live && !running) { shown = Date.now(); draw(); } }, 6e5);
$('birth').addEventListener('submit', e => {
  e.preventDefault(); const t = Date.parse(`${$('bdate').value}T12:00:00+05:30`);
  if (!isNaN(t)) { halt(); live = false; shown = t; draw(); }
});
$('run').addEventListener('click', () => {
  if (running) { halt(); return draw(); }
  live = false; $('run').textContent = 'Stop'; let last = performance.now();
  const go = t => {
    shown += Math.min(60, t - last) / 1000 * 30 * 864e5; last = t; // a month each second
    if (cent(shown) > .51) shown = Date.UTC(1900, 0, 1);
    draw(); running = requestAnimationFrame(go);
  };
  running = requestAnimationFrame(go);
});
// Stop the planets once they're off screen
const away = new IntersectionObserver(([e]) => { if (!e.isIntersecting && running) { halt(); draw(); } });
away.observe($('orrery'));
$('now').addEventListener('click', () => { halt(); live = true; shown = Date.now(); draw(); });

// ---------- Games: Retro Rush in the handheld ----------
let game = null, ps4 = null; // ps4 answers the controller's buttons while the room shows the PS4
function boot() {
  if (game || ps4) return;
  game = Object.assign(document.createElement('iframe'), { src: 'play/index.html', title: 'Retro Rush' });
  game.addEventListener('load', () => game.focus());
  $('screen').replaceChildren(game);
}
const shelved = [...$('screen').children];
function eject() { if (game) { $('screen').replaceChildren(...shelved); game = null; } }
$('boot').addEventListener('click', boot);
document.querySelectorAll('[data-key]').forEach(b => {
  const send = type => game?.contentWindow.postMessage({ type, code: b.dataset.key }, '*');
  b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); ps4 ? ps4(b.dataset.key) : game ? send('keydown') : boot(); });
  for (const ev of ['pointerup', 'pointercancel']) b.addEventListener(ev, () => send('keyup'));
  b.addEventListener('contextmenu', e => e.preventDefault());
  b.addEventListener('keydown', e => { if (/^(Enter| )$/.test(e.key)) { e.preventDefault(); if (ps4) { if (!e.repeat) ps4(b.dataset.key); } else game ? send('keydown') : boot(); } });
  b.addEventListener('keyup', () => send('keyup'));
});

// ---------- Privacy: 60 keys, one per platform Phantom is meant to check ----------
const tints = ['#fdeec0', '#f0b03a', '#dfe7ea', '#e88f6a'];
$('keys').innerHTML = `<rect x="6" y="10" width="520" height="400" fill="#1f5468"/><rect width="520" height="396" fill="#6b2f1f"/><rect x="14" y="14" width="492" height="368" fill="#c98a4c"/>`
  + [...Array(60).keys()].map(i => {
    const x = 45 + (i % 10) * 48, y = 42 + Math.floor(i / 10) * 59, t = tints[(i * 7 + (i >> 2)) % 4], teeth = i % 3;
    return `<circle cx="${x}" cy="${y - 8}" r="3" fill="#43190f"/><g data-k="${i}"><rect x="${x - 20}" y="${y - 14}" width="40" height="56" fill="#0000"/><circle cx="${x}" cy="${y}" r="8" fill="none" stroke="${t}" stroke-width="5"/><path d="M${x} ${y + 9}v27m0-3h${8 + teeth * 2}m-${8 + teeth * 2}-9h${10 - teeth}" fill="none" stroke="${t}" stroke-width="5"/></g>`;
  }).join('');
const hooks = [...$('keys').querySelectorAll('g')];
function count() { const n = hooks.filter(k => !k.classList.contains('gone')).length; $('left').textContent = n ? `${n} key${n > 1 ? 's' : ''} on the wall.` : 'The wall is empty.'; }
$('keys').addEventListener('click', e => { const k = e.target.closest('g'); if (k) { k.classList.add('gone'); count(); } });
$('take').addEventListener('click', () => {
  const on = hooks.filter(k => !k.classList.contains('gone'));
  for (let i = 0; i < 6 && on.length; i++) on.splice(Math.random() * on.length | 0, 1)[0].classList.add('gone');
  count();
});
$('hang').addEventListener('click', () => { hooks.forEach(k => k.classList.remove('gone')); count(); });

// ---------- Books, movies, music. Titles live in content.js ----------
const { books, movies, mixes } = CONTENT;
const cover = ['#e8553d', '#f3b43f', '#f4ead2', '#5fb0bd', '#d98ba0', '#a5c97b'];
const blanks = Math.max(0, 34 - books.length * 2), slots = [];
for (let i = 0, b = 0; i < blanks + books.length; i++) slots.push(b < books.length && (i % 3 === 1 || blanks - (i - b) <= 0) ? b++ : null);
$('shelf').innerHTML = slots.map((b, i) => {
  const st = `height:${b === null ? 60 + (i * 37) % 31 : 88 + (i * 37) % 13}%;background:${cover[(i * 5 + (i >> 1)) % 6]}`;
  return b === null ? `<i style="${st}"></i>` : `<button data-b="${b}" aria-pressed="false" style="${st}" title="${esc(books[b].title)}"><span>${esc(books[b].title)}</span></button>`;
}).join('');
// Covers and film stills drawn for this page, not the real artwork
const COVER = {
  habits: '<rect width="120" height="170" fill="#f4ead2"/>' + [1, 1, 2, 3, 5, 8].map((n, i) => [...Array(n)].map((_, k) => `<circle cx="${20 + i * 16}" cy="${142 - k * 14}" r="5.5" fill="${['#3f8f9c', '#e8553d', '#f3b43f'][(i + k) % 3]}"/>`).join('')).join('') + '<path d="M12 154h96" stroke="#43190f" stroke-width="4"/>',
  mountain: '<rect width="120" height="170" fill="#e8a07a"/><circle cx="60" cy="54" r="30" fill="#ffe0a3"/><path d="M-6 150L36 84l18 24 14-20 58 62v22H-6z" fill="#8a5a78"/><path d="M8 170L60 50l52 120z" fill="#4b3a63"/><path d="M60 50l16 37-10-5-7 9-8-8-7 3z" fill="#fdf6e0"/><path d="M60 50v-15" stroke="#2a1416" stroke-width="2.5"/><path d="M61 35l14 4-14 5z" fill="#e8553d"/>',
  creative: '<rect width="120" height="170" fill="#2f3b4c"/><path d="M60 120C20 116 14 70 40 56s52 4 44 28-38 18-36 0 24-16 22-4" fill="none" stroke="#f3b43f" stroke-width="5" stroke-linecap="round"/><path d="M60 120l-8 10 3 28h10l3-28z" fill="#e8553d"/><path d="M52 130l8-10 8 10z" fill="#fdf6e0"/><path d="M92 34v14M85 41h14M24 32v10M19 37h10M98 104v10M93 109h10" stroke="#fdf6e0" stroke-width="3" stroke-linecap="round"/>',
  alchemist: '<rect width="120" height="170" fill="#e39a3c"/><circle cx="84" cy="44" r="20" fill="#fff1b8"/><path d="M0 104l38-42 34 42zM52 104l30-30 38 34v6H52z" fill="#a4532f"/><path d="M38 62l34 42H46zM82 74l38 34H88z" fill="#c9764a"/><path d="M0 104q30-10 62 2t58-2v66H0z" fill="#f3c56b"/><path d="M0 134q40-16 120 6v30H0z" fill="#d98a3a"/><path d="M58 128v-14q0-6 5-6t5 6v14z" fill="#43190f"/><circle cx="63" cy="104" r="4" fill="#43190f"/><path d="M70 128V104" stroke="#43190f" stroke-width="2"/>',
  giver: '<rect width="120" height="170" fill="#2c6f86"/><circle cx="60" cy="66" r="42" fill="#ffd98a" opacity=".35"/><rect x="38" y="50" width="44" height="36" fill="#e8553d"/><path d="M34 42h52v11H34z" fill="#f3b43f"/><path d="M56 42h8v44h-8z" fill="#fdf6e0"/><path d="M60 42q-20-4-14-14t14 14q8-24 14-14t-14 14" fill="none" stroke="#fdf6e0" stroke-width="5"/><path d="M14 122q16-20 34-14h26q8 0 8 7t-8 7H58h20l22-14q8-4 11 2t-3 11l-28 24H42l-14 8-14-10z" fill="#c98a5a"/>',
};
const FILM = { hole: '<svg viewBox="0 0 840 430" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M60 60h3M180 30h2M260 90h3M700 50h3M780 130h2M110 210h2M640 30h2M740 250h3M50 300h2M560 60h2M330 40h2" stroke="#fff" stroke-width="3"/><circle cx="420" cy="150" r="108" fill="#ffb45a" opacity=".22"/><circle cx="420" cy="150" r="92" fill="#ffcf8a"/><circle cx="420" cy="150" r="80" fill="#e8843a"/><circle cx="420" cy="150" r="70" fill="#05060a"/><path d="M130 158q290-40 580 0-290 34-580 0z" fill="#ffcf8a"/><path d="M200 157q220-20 440 0-220 16-440 0z" fill="#fff3d0"/></svg>' };
$('booknote').textContent = books.length ? `${books.length} favourites on the shelf so far. Pull one out.` : 'Titles are on their way.';
const next = CONTENT.next || [];
$('next').hidden = !next.length;
$('pile').innerHTML = next.map((k, i) => `<li style="background:${cover[(i * 2 + 1) % 6]};width:${[86, 78, 96, 72, 90][i % 5]}%;margin-left:${[4, 10, 0, 16, 6][i % 5]}%"><b>${esc(k.title)}</b> <span>${esc(k.by)}</span></li>`).join('');
// The hall and the stairs between floors, with Toby leading the way and Aryan behind. dress() draws Aryan, because the clothes change with the hour.
document.querySelectorAll('.flight').forEach(s => {
  if (s.classList.contains('hall')) { // along the ground floor, past an open door
    s.innerHTML = `<circle cx="430" cy="96" r="130" fill="url(#lamp)"/><path d="M372 196V44h116v152z" fill="#8b867c"/><path d="M382 196V54h96v142z" fill="#f0c987"/><path d="M382 196V54l34 16v126z" fill="#7c3a22"/><circle cx="408" cy="136" r="3.500" fill="#f3b43f"/><path d="M-3000 196H3560v14H-3000z" fill="#8b867c"/><path d="M-3000 196H3560v7H-3000z" fill="#d3ccbd"/><g class="climber" transform="translate(60 36) scale(.335)"></g><g transform="translate(176 126) scale(.46)">${DASH}</g>`;
    return;
  }
  const step = i => [20 + i * 66, 196 - i * 22];
  s.innerHTML = `<circle cx="500" cy="40" r="120" fill="url(#lamp)"/><path d="M20 210V196${[...Array(8).keys()].map(i => { const [x, y] = step(i); return `H${x}V${y}`; }).join('')}H3000V210z" fill="#8b867c"/>`
    + [...Array(8).keys()].map(i => { const [x, y] = step(i); return `<path d="M${x - 5} ${y}h${i === 7 ? 2600 : 71}v7h-${i === 7 ? 2600 : 71}z" fill="#d3ccbd"/>`; }).join('')
    + `<g class="climber" transform="translate(104 15) scale(.335)"></g><g transform="translate(224 70) rotate(-18) scale(.46)">${DASH}</g>`;
});
const pull = b => {
  $('shelf').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const k = books[b.dataset.b];
  $('cover').innerHTML = COVER[k.art] || ''; $('booknote').innerHTML = `<b>${esc(k.title)}</b>${esc([k.by, k.about, k.why].filter(Boolean).map(x => x.replace(/\.$/, '')).join('. ') + '.')}`;
};
$('shelf').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pull(b); });
if (books.length) pull($('shelf').querySelector('button')); // one is always out, so visitors see what's here
let reel = -1, roll = 0;
function still(svg = '') { $('film').querySelector('svg')?.remove(); $('film').classList.toggle('art', !!svg); $('film').insertAdjacentHTML('afterbegin', svg); }
$('dim').addEventListener('click', () => {
  const show = () => {
    clearInterval(roll);
    if (!movies.length) { $('reel').innerHTML = 'Coming soon<small>The film list is on its way.</small>'; return; }
    const f = movies[reel = (reel + 1) % movies.length];
    $('dim').textContent = reel === movies.length - 1 ? 'Lights up' : 'Next film';
    still(FILM[f.art]);
    $('reel').innerHTML = `${esc(f.title)}<small>${esc([f.by, f.why].filter(Boolean).join('. '))}</small>`;
  };
  if ($('movies').classList.contains('dark')) {
    if (movies.length && reel < movies.length - 1) return show();
    clearInterval(roll); $('movies').classList.remove('dark'); still(); $('reel').textContent = 'Take a seat'; $('dim').textContent = 'Dim the lights'; reel = -1; return;
  }
  $('movies').classList.add('dark'); $('dim').textContent = movies.length ? 'Skip the countdown' : 'Lights up';
  let n = 3; $('reel').textContent = n;
  roll = setInterval(() => { if (--n) $('reel').textContent = n; else { clearInterval(roll); show(); } }, 700);
});
// The telly: scenes drawn for this page, one per show
const { shows } = CONTENT;
const people = (x, y, list) => list.map(([dx, h, skin, shirt]) => `<path d="M${x + dx - 11} ${y}v-${h}q0-9 11-9t11 9v${h}z" fill="${shirt}"/><circle cx="${x + dx}" cy="${y - h - 16}" r="8.5" fill="${skin}"/>`).join('');
const frame = (x, y, w, h, back, who) => `<path d="M${x + w / 2 - 16} ${y}l16-16 16 16" fill="none" stroke="#8a6a4a" stroke-width="2"/><rect x="${x - 7}" y="${y - 7}" width="${w + 14}" height="${h + 14}" fill="#fff"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${back}"/>${people(x, y + h, who)}`;
const SHOW = {
  atom: '<path fill="#9fc3bd" d="M0 0h320v220H0z"/><path fill="#7a5a48" d="M0 192h320v28H0z"/><path fill="#fdfdf8" stroke="#8a8f98" stroke-width="5" d="M34 18h252v112H34z"/><g fill="none" stroke="#3f8f9c" stroke-width="3.5"><ellipse cx="160" cy="72" rx="54" ry="18"/><ellipse cx="160" cy="72" rx="54" ry="18" transform="rotate(60 160 72)"/><ellipse cx="160" cy="72" rx="54" ry="18" transform="rotate(-60 160 72)"/></g><circle cx="160" cy="72" r="8" fill="#e8553d"/><path d="M50 40h38M50 54h26M50 68h34M50 82h20M50 104h40M234 40h36M246 54h24M234 68h30M240 82h30M232 104h38" stroke="#2a1416" stroke-width="3" stroke-linecap="round"/><path fill="#7a3f26" d="M50 146q0-12 12-12h196q12 0 12 12v52H50z"/><path fill="#a65a36" d="M70 162h58v26H70zM131 162h58v26h-58zM192 162h58v26h-58z"/><path fill="#8f4a2c" d="M42 158q0-9 14-9t14 9v44H42zM250 158q0-9 14-9t14 9v44h-28z"/><path fill="#f3b43f" d="M78 140l24-4 4 24-24 4z"/>',
  frames: '<path fill="#e6d3b3" d="M0 0h320v220H0z"/><path fill="#d3bb93" d="M0 196h320v24H0z"/>'
    + frame(22, 34, 124, 82, '#8fc3d6', [[18, 32, '#f0c8a0', '#3f6f9c'], [42, 28, '#f0c8a0', '#d98ba0'], [64, 21, '#f0c8a0', '#e8553d'], [84, 17, '#f0c8a0', '#6fa35a'], [104, 12, '#f0c8a0', '#f3b43f']])
    + frame(180, 24, 114, 74, '#f3c98a', [[26, 27, '#e3b48c', '#7a4a6a'], [56, 13, '#e8c49a', '#fdf6e0'], [86, 29, '#f0c8a0', '#2f6b5a']])
    + frame(176, 128, 104, 66, '#b9d08f', [[22, 24, '#e8bd94', '#5a5f78'], [50, 26, '#c98a5a', '#c13d2b'], [80, 16, '#c98a5a', '#3f8f9c']])
    + '<path fill="#8a5a3a" d="M30 172h104v10H30zM38 182h8v16h-8zM118 182h8v16h-8z"/><path fill="#3f8f9c" d="M68 150h20l-3 22H71z"/><path d="M78 150q-14-10-10-20 12 4 10 20 0-18 14-22 2 14-14 22" fill="#6fa35a"/>',
};
$('telly').innerHTML = `<ellipse cx="320" cy="430" rx="310" ry="28" fill="#8a4a5a"/><ellipse cx="320" cy="430" rx="250" ry="19" fill="none" stroke="#f3b43f" stroke-width="3"/>
  <circle cx="60" cy="110" r="110" fill="url(#lamp)"/><path d="M60 120v296" stroke="#2a1416" stroke-width="5"/><path d="M34 414h52v8H34z" fill="#2a1416"/><path d="M42 78h36l20 50H22z" fill="#ffd98a"/>
  <rect id="ambi" x="138" y="22" width="464" height="282" rx="60" opacity=".34"/><rect x="154" y="38" width="432" height="250" rx="24" fill="#ffffff14"/>
  <rect x="166" y="48" width="408" height="232" rx="7" fill="#08080a"/><svg id="channel" x="171" y="53" width="398" height="220" viewBox="0 0 320 177" preserveAspectRatio="xMidYMid slice"></svg><path d="M171 53h120l-70 220h-50z" fill="#fff" opacity=".05"/><circle cx="566" cy="276.500" r="1.6" fill="#ff5a4a"/>
  <rect x="272" y="308" width="200" height="14" rx="7" fill="#17171b"/><path d="M282 315h180" stroke="#3a3a42" stroke-width="5" stroke-dasharray="2 3"/>
  <path d="M130 322h488v12H130z" fill="#c4bdaf"/><path d="M142 334h464v62H142z" fill="#5a2c1c"/>${[...Array(46).keys()].map(i => `<path d="M${144 + i * 10} 334h6v62h-6z" fill="#8f4d2c"/>`).join('')}<path d="M160 396h12v22h-12zM576 396h12v22h-12z" fill="#2a1416"/>
  <path d="M548 322v-22h26v22z" fill="#e8553d"/><path d="M561 300q-20-8-18-28 16 6 18 28 0-24 20-32 4 22-20 32M561 300q-2-28 2-40" fill="#4f9450" stroke="#2f6b3a" stroke-width="1.5"/>
  <g transform="translate(-14 236) scale(.88)">${TOBY}</g>`;
let channel = 0, fuzz = 0;
function tune(k, wait) {
  channel = k; const s = shows[k];
  $('ambi').setAttribute('fill', { atom: '#7fd0c8', frames: '#f3c27a' }[s.art] || '#b9c4e0'); // the wall picks up the screen's colour
  $('nowon').innerHTML = `<b>${esc(s.title)}</b>${esc([s.by, s.why].filter(Boolean).join('. '))}`;
  clearTimeout(fuzz);
  if (wait) $('channel').innerHTML = '<path fill="#0d0f14" d="M0-30h320v240H0z"/><path d="M120 92h80" stroke="#3a3f4a" stroke-width="4" stroke-linecap="round"/><path d="M120 92h46" stroke="#e8553d" stroke-width="4" stroke-linecap="round"/>';
  fuzz = setTimeout(() => { $('channel').innerHTML = `<g transform="translate(0 -21)">${SHOW[s.art] || ''}</g>`; }, wait);
}
const zap = () => tune((channel + 1) % shows.length, calm ? 0 : 280);
if (shows.length) { tune(0, 0); $('zap').addEventListener('click', zap); $('telly').addEventListener('click', zap); } else $('tv').hidden = true;

$('mixes').innerHTML = mixes.map(t => `<li>${/^https:/.test(t.url) ? `<a href="${esc(t.url)}"><b>${esc(t.title)}</b></a>` : `<b>${esc(t.title)}</b>`}${esc(t.why || '')}</li>`).join('');

// ---------- Music: two decks, a crossfader and a beat to match ----------
// Every sound is synthesised. Patterns are 16 steps; notes are semitones from A.
// 16 steps to a bar; tunes run over two bars. Both records stay in A so they can overlap.
const BEATS = {
  A: { bpm: 120, tint: '#e8553d', kick: [0, 4, 8, 12], clap: [], shaker: 1, rim: [3, 6, 10, 13],
    drum: { 2: 330, 3: 330, 6: 220, 7: 247, 10: 330, 11: 220, 14: 294, 15: 330 },
    bass: { 0: 0, 3: 0, 6: 3, 10: -5, 14: -2 },
    wood: { 0: 0, 3: 3, 6: 7, 10: 5, 13: 3, 16: 0, 19: 3, 22: 10, 26: 7, 29: 5 }, sitar: {}, drone: [] },
  B: { bpm: 124, tint: '#3f8f9c', kick: [0, 4, 8, 12], clap: [4, 12], shaker: .6, rim: [],
    drum: { 0: 392, 3: 392, 5: 150, 6: 175, 8: 392, 10: 392, 11: 150, 14: 196 },
    bass: { 0: 0, 6: 0, 8: -4, 14: -2 },
    wood: {}, sitar: { 0: 12, 2: 13, 3: 12, 6: 10, 8: 8, 11: 7, 16: 10, 18: 12, 19: 10, 22: 8, 24: 7, 27: 5, 28: 7 }, drone: [0, 16] },
};
let ac = null, noise = null, pump = 0, spin = 0;
const decks = {};
for (const [d, k] of Object.entries(BEATS)) {
  decks[d] = { ...k, on: false, step: 0, next: 0, low: true, turn: 0 };
  $('deck' + d).querySelector('.platter').innerHTML = `<circle r="107" fill="#08080a"/><circle r="100" fill="none" stroke="#4a4a54" stroke-width="9" stroke-dasharray="3 2.500"/><circle r="93" fill="#0d0d10"/><g class="disc"><circle r="88" fill="#26262c"/><path d="M0-88A88 88 0 0 1 62-62L0 0zM0 88A88 88 0 0 1-62 62L0 0z" fill="#ffffff12"/>${[74, 60].map(q => `<circle r="${q}" fill="none" stroke="#1a1a1f" stroke-width="2"/>`).join('')}<circle r="44" fill="#0d0d10"/><circle r="38" fill="none" stroke="${k.tint}" stroke-width="7"/><path d="M0-84v32" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle r="5" fill="#fff"/></g>`;
}
const hand = {}; // the pads skip the faders, so a tap is always heard
const { A: dA, B: dB } = decks, len = d => 15 / d.bpm; // a step is a sixteenth note
function wake() {
  if (ac) return ac.resume();
  ac = new AudioContext();
  noise = ac.createBuffer(1, ac.sampleRate * .3, ac.sampleRate);
  const v = noise.getChannelData(0); for (let i = 0; i < v.length; i++) v[i] = Math.random() * 2 - 1;
  const out = ac.createDynamicsCompressor(); out.connect(ac.destination);
  for (const d of [dA, dB]) { d.cut = ac.createBiquadFilter(); d.cut.type = 'highpass'; d.vol = ac.createGain(); d.cut.connect(d.vol).connect(out); }
  hand.cut = ac.createGain(); hand.cut.gain.value = .8; hand.cut.connect(out);
  levels();
}
function levels() {
  if (!ac) return;
  const x = $('fader').value / 100, up = k => $('vol' + k).value / 100, set = (p, v) => p.setTargetAtTime(v, ac.currentTime, .015);
  set(dA.vol.gain, Math.cos(x * Math.PI / 2) * .8 * up('A')); set(dB.vol.gain, Math.sin(x * Math.PI / 2) * .8 * up('B'));
  for (const d of [dA, dB]) set(d.cut.frequency, d.low ? 20 : 320);
}
function voice(d, t, long, peak, make) {
  const g = ac.createGain(); g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(.0001, t + long); g.connect(d.cut);
  for (const s of make(g)) { s.start(t); s.stop(t + long); }
}
const osc = (type, f, to) => { const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); return o; };
const filt = (type, f, to) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.connect(to); return b; };
const hiss = to => { const n = ac.createBufferSource(); n.buffer = noise; n.connect(to); return n; };
const note = (s, base) => base * 2 ** (s / 12);
function sound(d, n, t) {
  const i = n % 16, bar2 = n % 32;
  if (d.kick.includes(i)) voice(d, t, .3, .85, g => { const o = osc('sine', 130, g); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(46, t + .1); return [o]; });
  if (d.clap.includes(i)) voice(d, t, .14, .22, g => [hiss(filt('bandpass', 1500, g))]);
  voice(d, t, .06, d.shaker * (i % 4 === 2 ? .1 : i % 2 ? .035 : .055), g => [hiss(filt('highpass', 6500, g))]);
  if (d.rim.includes(i)) voice(d, t, .05, .14, g => [osc('triangle', 1650, g), osc('square', 820, g)]);
  if (i in d.drum) voice(d, t, .2, .26, g => { const f = d.drum[i], o = osc('sine', f, g); o.frequency.setValueAtTime(f * 1.35, t); o.frequency.exponentialRampToValueAtTime(f, t + .035); return [o]; });
  if (i in d.bass) voice(d, t, .34, .42, g => [osc('triangle', note(d.bass[i], 55), filt('lowpass', 300, g))]);
  if (bar2 in d.wood) { const f = note(d.wood[bar2], 440); voice(d, t, .38, .17, g => [osc('sine', f, g)]); voice(d, t, .07, .06, g => [osc('sine', f * 3.9, g)]); }
  if (bar2 in d.sitar) voice(d, t, .6, .11, g => { // a plucked string that slides up into its note
    const f = note(d.sitar[bar2], 220), body = filt('bandpass', f * 4, g); body.Q.value = .8;
    return [-5, 5].map(c => { const o = osc('sawtooth', f, body); o.detune.setValueAtTime(c - 70, t); o.detune.linearRampToValueAtTime(c, t + .06); return o; });
  });
  if (d.drone.includes(bar2)) voice(d, t, 2, .05, g => { const f = filt('lowpass', 900, g); return [0, 7].map(x => osc('sawtooth', note(x, 110), f)); });
}
function schedule() {
  for (const d of [dA, dB]) while (d.on && d.next < ac.currentTime + .14) { if (d.next > ac.currentTime - .02) sound(d, d.step, Math.max(d.next, ac.currentTime)); d.next += len(d); d.step++; }
}
// How far apart the beats are, in beats, from -0.5 to 0.5
function drift() {
  const at = d => (d.step - (d.next - ac.currentTime) / len(d)) / 4, x = at(dB) - at(dA);
  return x - Math.round(x);
}
let said = '';
function advise() {
  const x = +$('fader').value, gap = dB.bpm - dA.bpm;
  let s;
  if (!dA.on && !dB.on) s = 'Start deck A.';
  else if (!dA.on || !dB.on) s = dA.on ? 'Good. Now start deck B.' : 'Good. Now start deck A.';
  else if (gap) s = `Deck B is ${Math.abs(gap)} BPM ${gap > 0 ? 'faster' : 'slower'}. Match the tempos, or press Sync.`;
  else if (Math.abs(drift()) > .04) s = 'Same tempo, but the beats are apart. Drag a jog wheel to nudge it, or press Sync.';
  else s = x < 10 || x > 90 ? 'Locked. Now slide the crossfader across.' : "That's a mix. Try turning the low knob down on one deck.";
  if (s !== said) $('mixnote').textContent = said = s;
}
function whirl(t) {
  for (const [k, d] of Object.entries(decks)) {
    if (d.on && !calm) d.turn += Math.min(60, t - spin) * d.bpm * .0017;
    $('deck' + k).querySelector('.disc').setAttribute('transform', `rotate(${(d.turn % 360).toFixed(1)})`);
    if (d.on) $('wave' + k).style.backgroundPositionX = `calc(50% - ${((d.step - (d.next - ac.currentTime) / len(d)) / 4 % 1 * 60 + 2).toFixed(1)}px)`;
  }
  spin = t; advise();
  if (dA.on || dB.on) requestAnimationFrame(whirl);
}
function play(k, on) {
  const d = decks[k], idle = !dA.on && !dB.on;
  if (d.on === on) return;
  d.on = on; $('play' + k).setAttribute('aria-label', `${on ? 'Stop' : 'Play'} ${k}`); $('wave' + k).classList.toggle('live', on); $('play' + k).classList.toggle('on', on);
  if (on) {
    wake(); d.step = 0; d.next = ac.currentTime + .06; schedule();
    if (idle) { clearInterval(pump); pump = setInterval(schedule, 25); spin = performance.now(); requestAnimationFrame(whirl); }
  } else if (!dA.on && !dB.on) clearInterval(pump);
  advise();
}
function tempo(k, v) { decks[k].bpm = +v; $('tempo' + k).value = v; $('bpm' + k).textContent = v; advise(); }
for (const k of ['A', 'B']) {
  const d = decks[k];
  $('play' + k).addEventListener('click', () => play(k, !d.on));
  $('tempo' + k).addEventListener('input', e => tempo(k, e.target.value));
  $('vol' + k).addEventListener('input', levels);
  $('cue' + k).addEventListener('click', () => { play(k, false); d.turn = 0; $('deck' + k).querySelector('.disc').removeAttribute('transform'); });
  $('bass' + k).addEventListener('click', e => { d.low = !d.low; e.target.setAttribute('aria-pressed', d.low); levels(); });
  const disc = $('deck' + k).querySelector('.platter'); let from = null;
  const along = e => $('flx').style.getPropertyValue('--r') === '90deg' ? e.clientY : e.clientX;
  disc.addEventListener('pointerdown', e => { from = along(e); disc.setPointerCapture(e.pointerId); });
  disc.addEventListener('pointermove', e => { // dragging right pushes the track ahead, left holds it back
    if (from === null) return;
    const dx = along(e) - from; from = along(e); d.turn += dx * .6;
    if (d.on) d.next -= dx * .0008; else disc.querySelector('.disc').setAttribute('transform', `rotate(${d.turn % 360})`);
  });
  for (const ev of ['pointerup', 'pointercancel']) disc.addEventListener(ev, () => { from = null; });
}
// Performance pads: one-shots played by hand
const SHOT = [
  t => sound({ ...hand, kick: [0], clap: [], shaker: 0, rim: [], drum: {}, bass: {}, wood: {}, sitar: {}, drone: [] }, 0, t),
  t => voice(hand, t, .16, .5, g => [hiss(filt('bandpass', 1500, g))]),
  t => voice(hand, t, .07, .3, g => [hiss(filt('highpass', 6500, g))]),
  t => voice(hand, t, .06, .3, g => [osc('triangle', 1650, g), osc('square', 820, g)]),
  t => voice(hand, t, .3, .5, g => { const o = osc('sine', 150, g); o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(95, t + .2); return [o]; }),
  t => voice(hand, t, .22, .5, g => { const o = osc('sine', 330, g); o.frequency.setValueAtTime(440, t); o.frequency.exponentialRampToValueAtTime(330, t + .035); return [o]; }),
  t => { voice(hand, t, .8, .3, g => [osc('sine', 880, g)]); voice(hand, t, .3, .1, g => [osc('sine', 880 * 2.76, g)]); },
  t => voice(hand, t, .29, .35, g => { const f = filt('bandpass', 500, g); f.Q.value = 3; f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(6000, t + .28); g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(.03, t); g.gain.exponentialRampToValueAtTime(3, t + .25); g.gain.linearRampToValueAtTime(0, t + .29); return [hiss(f)]; }),
];
document.querySelectorAll('[data-pad]').forEach(b => {
  const hit = () => { wake(); SHOT[+b.dataset.pad[1]](ac.currentTime + .005); b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 110); };
  b.addEventListener('pointerdown', hit); // on the way down, so it lands on the beat
  b.addEventListener('click', e => { if (!e.detail) hit(); }); // keyboard
});
$('fader').addEventListener('input', () => { levels(); advise(); });
$('sync').addEventListener('click', () => { // the quieter deck follows the louder one
  const lead = $('fader').value > 50 ? 'B' : 'A', other = lead === 'A' ? 'B' : 'A';
  tempo(other, decks[lead].bpm);
  if (dA.on && dB.on) { decks[other].step = decks[lead].step; decks[other].next = decks[lead].next; }
  advise();
});
function silence() { play('A', false); play('B', false); }
document.addEventListener('visibilitychange', () => { if (document.hidden) silence(); });

// ---------- The PSP and the FLX4 on small screens ----------
const stages = [$('psp'), $('flx')], phone = matchMedia('(max-height: 500px) and (pointer: coarse)');
let full = null, asleep = [];
function fit() {
  for (const el of stages) {
    if (el.classList.contains('ps4')) continue; // sized by the PS4 part below
    const [w, h] = el.dataset.size.split(' ').map(Number), big = el === full, small = big || innerWidth <= 880 || phone.matches;
    const W = el.clientWidth, H = el.clientHeight, turned = big && H > W;
    const s = big ? Math.min((turned ? H : W) / w, (turned ? W : H) / h) : Math.min(W / w, phone.matches ? .8 : 2), mini = small && !big && (s < .8 || phone.matches);
    el.classList.toggle('fitted', small); el.classList.toggle('mini', mini); el.querySelector('.rig').inert = mini;
    for (const [k, v] of [['--w', w], ['--h', h], ['--s', s.toFixed(4)], ['--r', turned ? '90deg' : '0deg']]) el.style.setProperty(k, v);
  }
}
function fill(el) {
  full = el; el.classList.add('full'); el.closest('section').classList.add('on-top'); document.documentElement.classList.add('reading');
  // Everything behind it sleeps until it's closed
  for (let n = el; n !== document.body; n = n.parentElement) for (const x of n.parentElement.children) if (x !== n && !x.inert) { x.inert = true; asleep.push(x); }
  history.pushState({ full: el.id }, ''); fit(); el.querySelector('.shut').focus();
  if (el.id === 'psp') boot();
}
function shrink() {
  if (!full) return;
  const el = full; full = null; el.classList.remove('full'); el.closest('section').classList.remove('on-top'); document.documentElement.classList.remove('reading');
  asleep.forEach(x => { x.inert = false; }); asleep = [];
  silence(); eject(); fit(); el.querySelector('.open').focus({ preventScroll: true });
}
for (const el of stages) {
  el.querySelector('.open').addEventListener('click', () => fill(el));
  el.querySelector('.shut').addEventListener('click', () => history.back()); // the phone's own back button closes it too
}
// Browsers lose track of a slider that's drawn sideways, so full screen the finger's own position sets it
document.querySelectorAll('#flx input').forEach(s => {
  const upright = s.id !== 'fader';
  const slide = e => {
    const r = s.getBoundingClientRect(), turned = $('flx').style.getPropertyValue('--r') === '90deg';
    const down = turned === upright ? null : (e.clientY - r.top) / r.height, across = (turned ? r.right - e.clientX : e.clientX - r.left) / r.width;
    const long = Math.max(r.width, r.height), knob = 18 * $('flx').style.getPropertyValue('--s') / long;
    const u = Math.min(1, Math.max(0, ((down ?? across) - knob / 2) / (1 - knob)));
    s.value = +s.min + (s.classList.contains('vol') ? 1 - u : u) * (s.max - s.min);
    s.dispatchEvent(new Event('input', { bubbles: true }));
  };
  s.addEventListener('touchstart', e => { if (full) e.preventDefault(); }, { passive: false });
  s.addEventListener('pointerdown', e => { if (full) { s.setPointerCapture(e.pointerId); slide(e); } });
  s.addEventListener('pointermove', e => { if (full && s.hasPointerCapture(e.pointerId)) slide(e); });
});
addEventListener('popstate', shrink);
addEventListener('keydown', e => { if (e.key === 'Escape' && full && !game) history.back(); });
addEventListener('resize', fit); fit();

// ---------- The PSP turns into a PS4 as the page scrolls ----------
// One number, t, runs from 0 (PSP) to 1 (PS4) and follows the scroll like something with weight.
// The real screen and buttons travel, and one canvas draws the body the whole way, PSP included, so there is no moment where one drawing replaces another.
{
  const el = $('psp'), room = el.closest('section'), rig = el.querySelector('.rig'), screen = $('screen'), [cross, shapes] = el.querySelectorAll('.pad'), device = el.querySelector('.device'), track = $('track'), hold = $('hold');
  const menu = $('menu'), name = $('pick'), tiles = $('tiles'), play = $('boot'), poster = screen.querySelector('img'), before = room.querySelector('.on-psp'), after = room.querySelector('.on-ps4');
  const small = [play, el.querySelector('.open'), el.querySelector('.keys'), el.querySelector('.nub'), before]; // what fades before anything moves
  const labels = [...el.querySelectorAll('.pad [data-key]')].map(b => [b, b.getAttribute('aria-label')]), says = { ArrowLeft: 'Left, previous game', ArrowRight: 'Right, next game', ArrowUp: 'Up', ArrowDown: 'Down', KeyR: 'Triangle', KeyE: 'Square', Enter: 'Circle, back to the PSP', Space: 'Cross, show it again' };
  const at = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * u * (u * (6 * u - 15) + 10); }, mix = (a, b, u) => a + (b - a) * u;
  const hump = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return Math.sin(Math.PI * u) ** 2; };
  let t = 0, speed = 0, raf = 0, last = 0, from, to, chosen = 0, turn = 0, B, S, left = 0, pin = 0, wait = 0, morph = 1, each = 1, sized = [], shown = 1, ink, dpr = 1, parts = {};
  const EDGE = 24; // room around the drawing for shadows
  const seen = (n, o) => { n.style.opacity = o; n.style.visibility = o > .01 ? 'visible' : 'hidden'; };
  const svg = i => `<svg viewBox="0 78 960 444" preserveAspectRatio="xMidYMax slice">${Games.list[i][1]}</svg>`;
  $('art').innerHTML = Games.list.map((_, i) => `<div class="scene">${svg(i)}</div>`).join('');
  tiles.innerHTML = Games.list.map(([n], i) => `<button aria-label="${n}" aria-pressed="false">${svg(i)}</button>`).join('');
  const scenes = [...$('art').children], board = new Image(); board.onload = () => { if (from) pose(); };
  board.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">${Games.guts}</svg>`)}`;
  function pick(i) {
    chosen = (i + 3) % 3; const [title, , glow] = Games.list[chosen];
    scenes.forEach((n, k) => n.classList.toggle('on', k === chosen)); if (name.textContent !== title) name.textContent = title;
    if (parts.halo) parts.halo.style.boxShadow = `0 0 ${80 * S}px ${glow}99`; [...tiles.children].forEach((b, n) => b.setAttribute('aria-pressed', n === chosen));
  }
  // How big the PS4 can be here, how much scrolling the change takes, and where the PSP really sits on this screen
  function plan() {
    if (full) return;
    if (el.classList.contains('ps4')) leave();
    sized = [innerWidth, innerHeight]; const V = innerHeight, below = $('below').offsetHeight + 20;
    B = innerWidth <= 700 ? Games.TALL : Games.WIDE; S = Math.min(1, el.clientWidth / B.size[0], Math.max(.5, (V - 32 - below) / B.size[1]));
    const F = Math.max(B.size[1] * S, el.offsetHeight) + below;
    pin = Math.max(12, (V - F) / 2); wait = V * .2; morph = V * (calm ? .4 : 2); each = V * .4;
    hold.style.height = `${F}px`; hold.style.top = `${pin}px`; track.style.height = `${F + wait + morph + each * 3}px`;
    const o = el.getBoundingClientRect(); left = (o.width - B.size[0] * S) / 2;
    const box = n => { const q = n.getBoundingClientRect(); return [(q.left - o.left - left) / S, (q.top - o.top) / S, q.width / S, q.height / S]; };
    const real = device.getBoundingClientRect().width / device.offsetWidth;
    from = { h: o.height, dev: box(device), tv: box(screen), pads: [box(cross), box(shapes)], key: cross.offsetWidth, edge: real / S };
    from.path = Games.psp(from.dev, parseFloat(getComputedStyle(device).borderTopLeftRadius) * real / S);
    const [px, py, pw] = B.pad, k = pw / 340, d = 74 * k;
    to = { h: B.size[1] * S, path: Games.ds4(B.pad), pads: [62, 278].map(x => [px + x * k - d / 2, py + 72 * k - d / 2, d]) };
    // Layers, back to front: shelf, PS4, the TV's light, the body, the controller's small parts
    const w = o.width + EDGE * 2, h = Math.max(from.h, to.h) + EDGE + 130, cut = B.set.indexOf('<g class="slab">');
    dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3e6 / (w * h)));
    const [vw, vh] = B.size, layer = (n, s) => `<svg data-n="${n}" viewBox="0 0 ${vw} ${vh}" width="${vw * S}" height="${vh * S}" style="left:${left}px;top:0">${s}</svg>`;
    $('morph').innerHTML = layer('set', B.set.slice(0, cut)) + layer('slab', B.set.slice(cut)) + `<div class="halo" data-n="halo" style="left:${left + B.tv[0] * S}px;top:0;width:${B.tv[2] * S}px;height:${B.tv[3] * S}px"></div><canvas data-n="body" width="${Math.round(w * dpr)}" height="${Math.round(h * dpr)}" style="left:${-EDGE}px;top:${-EDGE}px;width:${w}px;height:${h}px"></canvas><svg data-n="bits" viewBox="0 0 340 215" width="${pw * S}" height="${215 * k * S}" style="left:${left + px * S}px;top:${py * S}px">${Games.extras()}</svg>`;
    parts = Object.fromEntries([...$('morph').children].map(n => [n.dataset.n, n])); ink = parts.body.getContext('2d'); // sharp enough at twice the size, and light enough for a phone to redraw every frame
    pick(chosen); pose();
  }
  const gone = () => pin - track.getBoundingClientRect().top; // pixels scrolled since the PSP came to rest
  function enter() {
    el.classList.remove('fitted', 'mini'); el.classList.add('ps4'); el.classList.toggle('tall', B === Games.TALL); rig.inert = false;
    for (const [k, v] of [['--w', B.size[0]], ['--h', B.size[1]], ['--s', S.toFixed(4)], ['--key', `${from.key / 3}px`]]) el.style.setProperty(k, v);
    el.style.height = `${to.h}px`; before.style.transform = `translateY(${from.h - to.h}px)`;
    const [, , w, h] = B.tv; Object.assign(screen.style, { width: `${w}px`, height: `${h}px`, borderWidth: `${10 * from.edge * w / from.tv[2]}px` });
  }
  function leave() {
    el.classList.remove('ps4', 'tall'); el.style.height = before.style.transform = ''; for (const n of [screen, cross, shapes]) n.style.cssText = '';
    fit();
  }
  function body(fold, sink, apart, spark, chips) {
    const c = ink, z = S * dpr, [x, y, dw, dh] = from.dev, [px, py, pw, ph] = B.pad, k = pw / 340, a = from.tv, e = from.edge;
    const mid = mix(x + dw / 2, px + pw / 2, fold), cy = mix(y + dh / 2, py + ph / 2, fold), top = mix(y, py, fold), tall = mix(dh, ph, fold), gap = apart * dw * .035, tilt = apart * 4 * Math.PI / 180;
    const shape = new Path2D(Games.outline(from.path, to.path, fold)), fill = c.createLinearGradient(0, top, 0, top + tall);
    for (const [o, v] of [[0, '#4a4a52'], [.09, '#25252b'], [.42, '#17171b'], [1, '#0d0d10']]) fill.addColorStop(o, v);
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height);
    c.setTransform(z, 0, 0, z, (EDGE + left) * dpr, EDGE * dpr);
    c.save(); c.translate(0, sink + mix(16 * e, 7, fold)); c.globalAlpha = (1 - Math.min(1, apart * 1.6)) * mix(1, .55, fold); c.fillStyle = '#451a40'; c.fill(shape); c.restore();
    for (const n of apart > .001 ? [0, 1] : [2]) { // whole while it's closed, two halves while it's open
      const way = n === 2 ? 0 : n ? 1 : -1;
      c.save(); c.translate(way * gap + mid, sink + cy); c.rotate(way * tilt); c.translate(-mid, -cy);
      if (n !== 2) { c.beginPath(); n ? c.rect(mid - .4, -400, 1400, 1800) : c.rect(mid - 1400, -400, 1400.4, 1800); c.clip(); }
      for (const m of n === 2 ? [0, 1] : [n]) {
        const aw = mix(dw * .17, 62 * k, fold), ax = mix(m ? x + dw * .76 : x + dw * .07, px + (m ? 246 : 32) * k, fold), ay = mix(y - 7 * e, py - 5 * k, fold), r = aw * .3, g = Math.round(mix(0, 1, fold) * 255) / 255;
        c.fillStyle = `rgb(${[[143, 43], [134, 43], [164, 51]].map(([p, q]) => Math.round(mix(p, q, g))).join()})`;
        c.beginPath(); c.moveTo(ax, ay + r * 2); c.lineTo(ax, ay + r); c.quadraticCurveTo(ax, ay, ax + r, ay); c.lineTo(ax + aw - r, ay); c.quadraticCurveTo(ax + aw, ay, ax + aw, ay + r); c.lineTo(ax + aw, ay + r * 2); c.fill();
      }
      c.fillStyle = fill; c.fill(shape); c.strokeStyle = '#6a6a74'; c.lineWidth = 1.5; c.stroke(shape);
      if (chips > .01 && board.complete && board.naturalWidth) { const gw = mix(a[2], 100 * k, fold), gh = mix(a[3], 58 * k, fold); c.globalAlpha = chips; c.drawImage(board, mid - gw / 2, mix(a[1], py + 8 * k, fold), gw, gh); }
      c.restore();
    }
    if (spark > .01) {
      const sx = px + pw / 2, sy = py + ph * .36 + sink, r = pw * .42, g = c.createRadialGradient(sx, sy, 0, sx, sy, r);
      g.addColorStop(0, '#d9eeffcc'); g.addColorStop(.35, '#7cc0ff66'); g.addColorStop(1, '#5db4ff00'); c.save(); c.globalAlpha = spark; c.fillStyle = g; c.fillRect(sx - r, sy - r, r * 2, r * 2); c.restore();
    }
    return { mid, cy: cy + sink, was: cy, gap, tilt };
  }
  function pose() {
    // Every part starts before the one ahead of it has finished, and each eases in and out, so something is always on the move and nothing stops short
    const lift = at(t, 0, .56), drop = at(t, 0, .58), fold = at(t, .1, .8), apart = hump(t, .06, .72), set = at(t, .34, .84), slide = at(t, .46, .92), bits = at(t, .6, .86), on = at(t, .7, 1);
    const [, py, , ph] = B.pad, sink = (drop - fold) * (py + ph / 2 - from.dev[1] - from.dev[3] / 2) * .85;
    const b = body(fold, sink, apart, hump(t, .56, .9) * .8, 1 - at(t, .5, .74));
    parts.set.style.opacity = set; parts.set.style.transform = `translateY(${(1 - set) * 60 * S}px)`;
    parts.slab.style.opacity = slide; parts.slab.style.transform = `translate(${(slide - 1) * 80 * S}px,${(1 - set) * 60 * S}px)`;
    parts.halo.style.opacity = on; parts.bits.style.opacity = bits; parts.bits.style.transform = `translateY(${sink * S}px)`;
    seen(menu, on);
    if (!el.classList.contains('ps4')) return;
    const p = from.tv, q = B.tv;
    screen.style.transform = `translate(${mix(p[0], q[0], lift)}px,${mix(p[1], q[1], lift)}px) scale(${mix(p[2], q[2], lift) / q[2]},${mix(p[3], q[3], lift) / q[3]})`;
    [cross, shapes].forEach((pad, n) => {
      const way = n ? 1 : -1, f = from.pads[n], g = to.pads[n], s = mix(f[2], g[2], fold), an = way * b.tilt, dx = mix(f[0] + f[2] / 2, g[0] + g[2] / 2, fold) - b.mid, dy = mix(f[1] + f[2] / 2, g[1] + g[2] / 2, fold) - b.was;
      const cx = b.mid + way * b.gap + dx * Math.cos(an) - dy * Math.sin(an), y = b.cy + dx * Math.sin(an) + dy * Math.cos(an), h = s / 2;
      pad.style.transform = `translate(${cx}px,${y}px) rotate(${an}rad) translate(${-h}px,${-h}px) scale(${s / from.key})`;
    });
  }
  function state(px) { // everything that isn't the drawing: which words show, and what the buttons do
    const dim = game || calm ? +(t === 0) : 1 - at(px / wait, .15, .95);
    if (dim !== shown) { shown = dim; small.forEach(n => { n.style.opacity = dim; n.style.visibility = dim > .02 ? '' : 'hidden'; }); }
    seen(after, at(t, .86, 1));
    const on = t > .9; if (on === !!ps4) return;
    labels.forEach(([b, was]) => b.setAttribute('aria-label', on ? says[b.dataset.key] : was)); menu.inert = !on;
    ps4 = on ? key => { if (key === 'ArrowLeft') pick(chosen - 1); else if (key === 'ArrowRight') pick(chosen + 1); else if (key === 'Enter') back(); } : null;
  }
  function step(now) {
    raf = 0; if (full) return;
    const px = gone(), dt = Math.max(0, Math.min(50, now - last)) / 1000, was = t; last = now;
    let goal = Math.min(1, Math.max(0, (px - wait) / morph)); if (calm) goal = +(goal > .5);
    if (calm || px < -innerHeight * 1.5 || px > wait + morph + each * 3 + innerHeight * 1.5) { t = goal; speed = 0; } // out of sight
    else { // a spring that never overshoots: it picks up speed and slows down, however jerky the finger or wheel is
      const W = 11, n = 4, h = dt / n; for (let i = 0; i < n; i++) { speed += ((goal - t) * W * W - 2 * W * speed) * h; speed = Math.max(-1.1, Math.min(1.1, speed)); t += speed * h; }
      if (Math.abs(goal - t) < .0004 && Math.abs(speed) < .004) { t = goal; speed = 0; } t = Math.min(1, Math.max(0, t));
    }
    if (t > 0 && !el.classList.contains('ps4')) { eject(); enter(); }
    state(px); if (t === 0 && el.classList.contains('ps4')) leave(); if (t !== was) pose();
    const n = Math.min(2, Math.max(0, Math.floor((px - wait - morph) / each))); // scrolling on goes through the games
    if (n !== turn) { turn = n; pick(n); }
    if (t !== goal) raf = requestAnimationFrame(step);
  }
  const wakeUp = () => { if (!raf) { last = performance.now() - 16; raf = requestAnimationFrame(step); } };
  const back = () => { scrollTo({ top: scrollY + track.getBoundingClientRect().top - pin, behavior: calm ? 'auto' : 'smooth' }); play.focus({ preventScroll: true }); };
  menu.inert = true;
  [...tiles.children].forEach((b, i) => b.addEventListener('click', () => pick(i)));
  $('backToPsp').addEventListener('click', back);
  addEventListener('scroll', wakeUp, { passive: true });
  addEventListener('resize', () => { // a phone's address bar sliding away isn't a new size
    if (full || (innerWidth === sized[0] && Math.abs(innerHeight - sized[1]) < 140)) return;
    t = speed = 0; plan(); wakeUp();
  });
  plan();
  // Once the lettering has loaded and heights are final, a link straight to a room lands on it exactly
  let moved = false; for (const n of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(n, () => { moved = true; }, { once: true, passive: true });
  Promise.all([document.fonts?.ready, new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true }))]).then(() => {
    if (!t) plan();
    const aim = location.hash.length > 1 && $(decodeURIComponent(location.hash.slice(1)));
    if (aim) for (const ms of [60, 300, 900, 1800]) setTimeout(() => { if (!moved && Math.abs(aim.getBoundingClientRect().top) > 2) aim.scrollIntoView({ behavior: 'instant' }); }, ms);
    wakeUp();
  });
}

// ---------- The hour in Ahmedabad, and rain on the roof ----------
// The house follows the clock there, day from 6 am to 7 pm, until a visitor flips the switch.
let sunny = null, flipped = null, lit = 0;
const GLOW = ['#ffc46b', '#ff7a5e', '#b58cff', '#5cc3d4', '#8fd694'];
const desk = () => { $('desk').innerHTML = ROOM(sunny, GLOW[lit]); };
$('glow').addEventListener('click', () => { lit = (lit + 1) % GLOW.length; desk(); });
function dress(day) {
  if (day === sunny) return;
  sunny = day; document.documentElement.classList.toggle('day', day);
  const me = day ? ME.day : ME.night;
  $('hi').innerHTML = $('face').innerHTML = me.hello; $('me').innerHTML = me.yard;
  document.querySelectorAll('.climber').forEach((g, n) => { g.innerHTML = n === 2 ? me.coffee : n ? me.climb : me.walk; });
  $('porch').setAttribute('aria-label', `Aryan waving hello, in ${day ? 'a shirt, trousers and formal shoes' : 'a hoodie and joggers, headphones around the neck'}`);
  $('flip').textContent = $('flip2').textContent = day ? 'See it at night' : 'See it by day';
  $('whereami').textContent = day ? "The chair's empty while the sun's up. Come back after dark." : 'At night, this is where you can usually find me.';
  desk();
}
function hour() {
  const h = +india({ hour: 'numeric', hourCycle: 'h23' }), t = india({ hour: 'numeric', minute: '2-digit' }), day = h >= 6 && h < 19;
  const note = flipped !== null && flipped !== day ? (flipped ? 'In here the sun is out.' : 'In here the lamps are lit.')
    : h < 5 ? 'The lamps are low.' : h < 11 ? 'First coffee of the day.' : h < 16 ? "It's cooler in here." : h < 19 ? 'Coffee time.' : 'The lamps are lit.';
  $('hour').textContent = `It's ${t} in Ahmedabad. ${note}`;
  dress(flipped ?? day);
}
for (const id of ['flip', 'flip2']) $(id).addEventListener('click', () => { flipped = !sunny; hour(); });
hour(); setInterval(hour, 15000);
let shower = null, fall = 0;
function rain(on) {
  $('rain').setAttribute('aria-pressed', on); $('rain').textContent = on ? 'Stop the rain' : 'Let it rain outside';
  $('drops').hidden = !on; $('dry').hidden = !on;
  if (on && !shower) {
    wake();
    const n = ac.sampleRate * 5, buf = ac.createBuffer(2, n, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) { // soft noise with scattered drops; the ends fade into each other so the loop is seamless
      const v = buf.getChannelData(ch); let low = 0;
      for (let i = 0; i < n; i++) { low = low * .93 + (Math.random() * 2 - 1) * .07; v[i] = low * 1.1; }
      for (let k = 0; k < 260; k++) { const at = Math.random() * (n - 900) | 0, f = .05 + Math.random() * .12, q = Math.random() * .16; for (let i = 0; i < 800; i++) v[at + i] += Math.sin(i * f) * q * Math.exp(-i / 130); }
      const e = ac.sampleRate / 4 | 0; for (let i = 0; i < e; i++) { const m = i / e; v[i] *= m; v[n - 1 - i] *= m; }
    }
    shower = [0, 2.5].map(at => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; s.loop = true; g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime(.32, ac.currentTime + 1.5); s.connect(g).connect(ac.destination); s.start(0, at); return [s, g]; });
  } else if (!on && shower) {
    shower.forEach(([s, g]) => { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(0, ac.currentTime, .2); s.stop(ac.currentTime + 1.2); }); shower = null;
  }
  clearInterval(fall);
  if (on && !calm) { let y = 0; fall = setInterval(() => { $('drops').style.backgroundPosition = `${-y * .17}px ${y += 13}px`; }, 40); }
}
$('rain').addEventListener('click', () => rain(!shower));
$('dry').addEventListener('click', () => rain(false));

// ---------- Toby, and how to write ----------
$('mail').href = `mailto:${CONTENT.email}`; $('mail').textContent = CONTENT.email;
$('pet').querySelector('svg').innerHTML = TOBY;
let pets = 0, happy = 0;
$('pet').addEventListener('click', () => {
  $('woof').textContent = ++pets === 1 ? 'Good boy, Toby.' : `${pets} rubs. Toby could do this all day.`;
  $('pet').classList.add('happy'); clearTimeout(happy); happy = setTimeout(() => $('pet').classList.remove('happy'), 1600);
  const h = document.createElement('span'); h.className = 'heart'; h.textContent = '\u2665'; h.style.setProperty('--x', `${Math.random() * 90 - 45}px`);
  $('pet').append(h); setTimeout(() => h.remove(), 1300);
});

// Fetch: tap the grass, or the button, and he runs for it
$('dash').innerHTML = DASH;
const dog = $('dog'), ball = $('ball'), me = $('me');
let fetched = 0, busy = false;
const glide = (ms, step) => new Promise(done => {
  if (calm) { step(1); return done(); }
  let from; const tick = t => { from ??= t; const k = Math.min(1, (t - from) / ms); step(k); k < 1 ? requestAnimationFrame(tick) : done(); };
  requestAnimationFrame(tick);
});
const put = (x, y = 0) => { ball.style.transform = `translate(${x}px,${-y}px)`; };
const feet = () => dog.offsetLeft + dog.offsetWidth + 4;
async function fetchIt(x) {
  if (busy) return;
  busy = true;
  const home = feet(), to = Math.max(home + 40, Math.min($('yard').clientWidth - 40, x)), far = to - home, ms = 350 + far * 2.2;
  $('woof').textContent = 'Go on, Toby!';
  // The ball hops to the raised hand, then the arm comes over and lets go
  const box = me.getBoundingClientRect(), hx = box.left - $('yard').getBoundingClientRect().left + box.width * .97, hy = box.height * .99;
  me.classList.add('wind');
  await glide(380, k => put(home + (hx - home) * k, hy * k + Math.sin(k * Math.PI) * 24));
  me.classList.replace('wind', 'let');
  await glide(500 + far * .5, k => put(hx + (to - hx) * k, hy * (1 - k) + Math.sin(k * Math.PI) * Math.min(120, 40 + far * .2) + (k > .8 ? Math.abs(Math.sin((k - .8) * 31)) * 14 : 0)));
  me.classList.remove('let');
  dog.classList.add('running');
  await glide(ms, k => { dog.style.transform = `translateX(${far * k}px)`; });
  dog.classList.add('carry');
  await glide(ms, k => { dog.style.transform = `translateX(${far * (1 - k)}px) scaleX(-1)`; });
  dog.classList.remove('running', 'carry'); dog.style.transform = ''; put(feet());
  $('woof').textContent = ++fetched === 1 ? 'He brought it back. Again?' : `${fetched} fetches. Again?`;
  busy = false;
}
$('throw').addEventListener('click', () => fetchIt($('yard').clientWidth * (.6 + Math.random() * .4)));
$('yard').addEventListener('click', e => { if (!e.target.closest('#pet')) fetchIt(e.clientX - $('yard').getBoundingClientRect().left); });
put(feet()); addEventListener('resize', () => { if (!busy) put(feet()); });

// ---------- Courses open over the house, each at its own #name ----------
const ART = {
  door: '<rect width="280" height="150" fill="#f6c667"/><path d="M0 92q70-26 140-8t140-10v76H0z" fill="#6f9e4f"/><path d="M0 116l86-26M0 134l112-40M24 150l114-52M74 150l80-50" stroke="#4d7a39" stroke-width="5"/><path d="M178 58h70v72h-70z" fill="#fdf6e0"/><path d="M168 60l45-34 45 34z" fill="#a4532f"/><path d="M201 86h24v44h-24z" fill="#2c6f86"/><circle cx="220" cy="109" r="2.500" fill="#f3b43f"/><path d="M196 150l8-20h18l16 20z" fill="#c99a5b"/><g transform="rotate(-8 62 46)"><path d="M34 14h54v66H34z" fill="#fdf6e0"/><path d="M42 40h38M42 50h38M42 60h26" stroke="#c9a877" stroke-width="4"/><text x="61" y="33" text-anchor="middle" font-size="17" font-weight="700" fill="#a4532f">7/12</text></g>',
  rain: '<rect width="280" height="150" fill="#2f5f86"/><path d="M0 0h140v150H0z" fill="#ffc933"/><path d="M168 24l-8 20M204 14l-8 20M246 26l-8 20M226 62l-8 20M262 78l-8 20M252 116l-8 20M196 112l-8 20" stroke="#9cc7e2" stroke-width="5" stroke-linecap="round"/><path d="M20 116l26-22 22 12 30-36" fill="none" stroke="#a4532f" stroke-width="6" stroke-linejoin="round"/><path d="M76 78a64 60 0 0 1 128 0q-11-12-21 0-11-12-22 0-10-12-21 0-11-12-21 0-11-12-22 0-10-12-21 0z" fill="#c81e6a"/><path d="M140 18v-8M140 74v48q0 12 11 12t11-12" fill="none" stroke="#2a1416" stroke-width="6" stroke-linecap="round"/>',
  build: '<rect width="280" height="150" fill="#8fc9d6"/><path d="M0 128h280v22H0z" fill="#a4532f"/><path d="M60 128V62h96v66z" fill="#f4ead2"/><path d="M60 62h96v8H60zM60 92h96v7H60z" fill="#b9a789"/><path d="M72 74h18v14H72zM100 74h18v14h-18zM72 104h18v14H72zM124 102h18v26h-18z" fill="#2c6f86"/><path d="M206 128V24M176 34h84M206 24l-30 10M206 24l54 10" stroke="#f3b43f" stroke-width="6" fill="none"/><path d="M188 34v34" stroke="#2a1416" stroke-width="2"/><path d="M174 68h28v12h-28z" fill="#b32639"/>',
  app: '<rect width="280" height="150" fill="#6a2f63"/><path d="M40 30l74-8 10 100-74 8z" fill="#fdf6e0"/><path d="M52 48l50-5M54 64l36-4M56 80l46-5M58 96l28-3" stroke="#d98ba0" stroke-width="5"/><path d="M128 74h30m-10-10l12 10-12 10" stroke="#f3b43f" stroke-width="6" fill="none"/><rect x="176" y="18" width="66" height="116" rx="10" fill="#2a1416"/><rect x="182" y="28" width="54" height="94" fill="#7fd0c4"/><rect x="188" y="36" width="42" height="22" fill="#fdf6e0"/><rect x="188" y="64" width="42" height="14" fill="#e8553d"/><rect x="188" y="84" width="19" height="28" fill="#f3b43f"/><rect x="211" y="84" width="19" height="28" fill="#fdf6e0"/>',
  sky: '<rect width="280" height="150" fill="#101f3d"/><path d="M30 60h2M70 26h3M120 48h2M250 90h2M160 20h3M100 92h2M36 100h3M200 100h2" stroke="#f4ecd4" stroke-width="3"/><circle cx="196" cy="58" r="30" fill="#f0cf8a"/><path d="M196 28a30 30 0 0 1 0 60 40 40 0 0 0 0-60" fill="#c99a55"/><ellipse cx="196" cy="58" rx="52" ry="12" fill="none" stroke="#d98ba0" stroke-width="6" transform="rotate(-16 196 58)"/><path d="M0 126h280v24H0z" fill="#6b2f1f"/><path d="M74 126l12-34 12 34M86 92v34" stroke="#f4ead2" stroke-width="4" fill="none"/><path d="M58 92l52-30 8 13-52 30z" fill="#f3b43f"/>',
  chart: '<rect width="280" height="150" fill="#b32639"/><path d="M85 20h110v110H85z" fill="#fdf6e0"/><path d="M85 20h110v110H85zM85 20l110 110M195 20L85 130M140 20l55 55-55 55-55-55z" fill="none" stroke="#b32639" stroke-width="4"/><circle cx="140" cy="50" r="9" fill="#f3b43f"/><circle cx="113" cy="75" r="7" fill="#3f8f9c"/><circle cx="168" cy="106" r="6" fill="#e8553d"/>',
};
const courses = CONTENT.courses;
$('courses').innerHTML = courses.filter(c => c.card !== false).map(c => `<li><a href="learn/${esc(c.id)}/index.html" data-course="${esc(c.id)}"><svg viewBox="0 0 280 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[c.art] || ''}</svg><div><b>${esc(c.title)}</b><span>${esc(c.about)}</span><small>${esc(c.size)}</small></div></a></li>`).join('');
$('courses').addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); location.hash = a.dataset.course;
});
const pages = [...courses.map(c => ({ ...c, room: 'learning', src: `learn/${c.id}/index.html` })), ...CONTENT.tools.map(t => ({ ...t, src: `apps/${t.id}/index.html` }))];
let from = 'learning';
function route() {
  const c = pages.find(x => '#' + x.id === location.hash), box = $('reader');
  if (c) {
    from = c.room; silence(); if (!box.open) box.showModal();
    document.documentElement.classList.add('reading'); $('rtitle').textContent = c.title;
    const page = Object.assign(document.createElement('iframe'), { src: c.src, title: c.title });
    // Field to front door and Plot twist link to each other, so the name on the bar follows
    page.addEventListener('load', () => { const at = pages.find(x => page.contentWindow.location.pathname.includes(`/${x.id}/`)); if (at) $('rtitle').textContent = page.title = at.title; });
    $('page').replaceChildren(page);
  } else if (box.open) {
    box.close(); $('page').replaceChildren(); document.documentElement.classList.remove('reading');
  }
}
const leave = () => { location.hash = from; };
$('leave').addEventListener('click', leave);
$('reader').addEventListener('cancel', e => { e.preventDefault(); leave(); });
addEventListener('hashchange', route); route();

// ---------- New public repos walk into the room their topic names ----------
fetch(`https://api.github.com/users/${CONTENT.github}/repos?per_page=100&sort=pushed`).then(r => r.ok ? r.json() : []).then(list => {
  for (const [room, topics] of Object.entries(CONTENT.rooms)) {
    const mine = list.filter(x => !x.fork && !CONTENT.skip.includes(x.name) && x.topics?.some(t => topics.includes(t)));
    document.querySelector(`[data-room="${room}"]`).innerHTML = mine.map(x => `<li><a href="https://github.com/${esc(x.full_name)}"><b>${esc(x.name.replace(/[-_]/g, ' '))}</b>${esc(x.description || 'On GitHub')}</a></li>`).join('');
  }
}).catch(() => {}); // offline or blocked: the page is complete without it
}
