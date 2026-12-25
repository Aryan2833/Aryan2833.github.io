{
const $ = s => document.querySelector(s), S = Sky, { MIN, HOUR, clamp, clock, fromAltAz } = S;
const CREAM = '#fff3df', MOON = '#ffe58a';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* ---- choices, remembered in this browser ---- */
const KEY = 'terrace-tonight';
let pref = { city: 'ahmedabad', sky: null };
try { pref = { ...pref, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
if (!S.CITIES.some(c => c.id === pref.city)) pref.city = 'ahmedabad';
const thisNight = () => S.tonight(Date.now(), S.CITIES.find(c => c.id === pref.city));
let day = thisNight(), t = 0, az = 90, up = 20, pick = null, all = false, N, spot, sky, clouds = null, live;
const same = (a, b) => a.y === b.y && a.m === b.m && a.d === b.d;
const iso = d => `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
const word = (d, o) => new Date(Date.UTC(d.y, d.m - 1, d.d)).toLocaleDateString('en-IN', { timeZone: 'UTC', ...o });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(pref)); } catch {} };

/* ---- the plan ---- */
const listed = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const mid = n => n.replace(/^The /, 'the ');
const nameIn = i => i.id === 'moon' ? 'the Moon' : i.id === 'eclipse' ? 'an eclipse of the Moon' : i.id.startsWith('shower') ? 'the ' + i.name : mid(i.name);
function plan(jump = true) {
  spot = S.CITIES.find(c => c.id === pref.city); sky = pref.sky || spot.sky;
  live = same(day, thisNight());
  N = S.night(day, spot, sky, { from: live ? Date.now() : 0, cloud: cloudAt });
  $('#city').value = spot.id; $('#sky').value = sky; $('#date').value = iso(day);
  const b = N.best, el = $('#t');
  el.min = 0; el.max = Math.floor((N.rise - N.set) / MIN / 5) * 5;
  if (jump) { all = false; pick = b ? b.top[0].id : null; t = b ? b.ms : N.set + 90 * MIN; look(); }
  t = clamp(t, N.set, N.rise); el.value = (t - N.set) / MIN;
  if (b) {
    const soon = live && b.ms <= Date.now() + 5 * MIN, head = b.top[0], here = head.seen.reduce((p, x) => Math.abs(x.ms - b.ms) < Math.abs(p.ms - b.ms) ? x : p);
    const names = [...new Set(b.top.slice(0, 3).map(nameIn))];
    $('#go').textContent = `${soon ? 'Go up now' : `Go up at ${clock(b.ms)}`} and ${here.alt >= 72 ? 'look straight up' : 'face ' + S.wind(here.az)}`;
    const m = N.moon, bright = b.moonAlt > 0 && b.shine > .5, rising = N.frames.find(f => f.ms > b.ms && f.moonAlt > 0), veil = b.cloud > 70;
    $('#why').textContent = `${live ? 'Tonight' : word(day, { weekday: 'long', day: 'numeric', month: 'long' })}, look for ${listed(names)}. ` + (veil ? 'Expect cloud, so check the sky before you climb.' : bright ? 'Bright moonlight hides the faint stars.' : b.moonAlt < 0 && m.lit > .3 && rising && rising.ms < b.ms + 4 * HOUR ? `The Moon comes up around ${clock(rising.ms)} and hides the faint stars, so don't be late.` : m.lit < .15 || b.moonAlt < 0 ? 'No moonlight to spoil it.' : '');
    const inTop = new Set(b.top.slice(0, 4).map(i => i.id)), extra = N.items.filter(i => !i.gone && !inTop.has(i.id) && i.best.ms > b.ms + 40 * MIN && i.score > 2.9).sort((x, y) => x.best.ms - y.best.ms)[0];
    $('#later').textContent = extra ? `If you stay up: ${nameIn(extra)}, ${S.wind(extra.best.az)} at ${clock(extra.best.ms)}.` : '';
  } else {
    $('#go').textContent = 'The night is nearly over'; $('#why').textContent = 'The sky is too bright now. Try the next night.'; $('#later').textContent = '';
  }
  $('#set').textContent = 'Sunset ' + clock(N.set); $('#rise').textContent = 'Sunrise ' + clock(N.rise);
  const dark = N.frames.filter(f => f.sunAlt < -15); $('#mid').textContent = dark.length ? 'Fully dark by ' + clock(dark[0].ms) : '';
  list(); tick();
}
const ICON = {
  moon: () => { const w = N.moon.waxing, k = 14 * Math.abs(1 - 2 * N.moon.lit), big = N.moon.lit > .5, R = w ? 1 : 0; return `<circle cx="20" cy="20" r="14" fill="#5a1a10"/><path d="M20 6A14 14 0 0 ${R} 20 34A${k.toFixed(1)} 14 0 0 ${(w === big) ? 1 : 0} 20 6z" fill="${MOON}"/>`; },
  planet: i => ({ saturn: '<circle cx="20" cy="20" r="9" fill="#f3d9a0"/><ellipse cx="20" cy="20" rx="18" ry="5" fill="none" stroke="#fff3df" stroke-width="2.5" transform="rotate(-18 20 20)"/>', jupiter: '<circle cx="20" cy="20" r="14" fill="#f2cfa5"/><path d="M7.2 15h25.600M6.500 23h27" stroke="#b9714a" stroke-width="3"/>', mars: '<circle cx="20" cy="20" r="11" fill="#ff8a5a"/>', venus: '<circle cx="20" cy="20" r="12" fill="#fffbe8"/>', mercury: '<circle cx="20" cy="20" r="8" fill="#d8cabb"/>' })[i.id],
  event: i => i.id.startsWith('shower') ? '<path d="M6 34L27 13M4 22l12-12M18 36l11-11" stroke="#ffd9c4" stroke-width="2.500" stroke-linecap="round"/><circle cx="28" cy="12" r="4" fill="#fff3df"/>' : i.id === 'eclipse' ? '<circle cx="20" cy="20" r="14" fill="#e2683f"/>' : `<circle cx="13" cy="24" r="9" fill="${MOON}"/><circle cx="30" cy="12" r="5" fill="#fff3df"/>`,
  star: () => '<path d="M20 5l3.500 11.500L35 20l-11.500 3.500L20 35l-3.500-11.500L5 20l11.500-3.500z" fill="#fff3df"/>'
};
function list() {
  const W = N.rise - N.set, P = ms => ((ms - N.set) / W * 100).toFixed(2), show = N.items.filter((i, k) => all || k < 7 || i.id === pick);
  $('#list').innerHTML = show.map(i => { const open = i.id === pick; return `<li class="${i.gone ? 'gone' : ''}"><button class="it" id="it-${i.id}" data-id="${i.id}" aria-expanded="${open}"><svg viewBox="0 0 40 40" aria-hidden="true">${ICON[i.kind](i)}</svg><span><b>${esc(i.name)}</b><small>${esc(i.line)}${i.tool === 'eyes' ? '' : '. Needs binoculars'}</small></span><span class="when"><b>${i.gone ? 'Already set' : clock(i.best.ms)}</b><small>${i.gone ? 'Was best at ' + clock(i.best.ms) : S.wind(i.best.az)[0].toUpperCase() + S.wind(i.best.az).slice(1) + ', ' + S.height(i.best.alt)}</small></span><span class="bar" title="Up when">${i.spans.map(([a, b]) => `<i style="left:${P(a)}%;width:${P(b - a + N.set)}%"></i>`).join('')}<u style="left:${P(t)}%"></u></span></button><p class="how" ${open ? '' : 'hidden'}>${esc(i.how)} Visible ${i.spans.map(([a, b]) => clock(a) + ' to ' + clock(b)).join(', and ')}.</p></li>`; }).join('');
  const m = $('#more'); m.hidden = N.items.length <= 7; m.textContent = all ? 'Show fewer' : `Show ${N.items.length - 7} more`;
}
/* ---- cloud: works on a normal website, and quietly does without where the page can't reach out ---- */
const cloudAt = ms => { if (!clouds || clouds.id !== pref.city) return null; const v = clouds.at[Math.round(ms / HOUR) * HOUR]; return v ?? null; };
async function getCloud() {
  const c = S.CITIES.find(x => x.id === pref.city), say = $('#cloud');
  const words = () => {
    const f = N.frames.filter(x => x.cloud != null && x.sunAlt < -6 && x.ms < S.at(day, 25));
    if (!f.length) return say.textContent = clouds?.id === c.id ? 'The cloud forecast covers only the next two weeks.' : 'No cloud forecast here, so look out of the window first.';
    const v = Math.round(f.reduce((s, x) => s + x.cloud, 0) / f.length);
    say.textContent = `${v < 20 ? 'Clear evening forecast' : v < 55 ? 'Some cloud forecast this evening' : v < 85 ? 'Mostly cloudy evening forecast' : 'Solid cloud forecast this evening'}, about ${v}% cover.`;
  };
  if (clouds?.id === c.id) return words();
  words();
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.lat.toFixed(1)}&longitude=${c.lon.toFixed(1)}&hourly=cloud_cover&timeformat=unixtime&timezone=GMT&forecast_days=16&past_days=1`);
    if (!r.ok) throw 0;
    const j = await r.json(), at = {};
    j.hourly.time.forEach((s, i) => { const v = j.hourly.cloud_cover[i]; if (Number.isFinite(v)) at[s * 1000] = v; });
    if (pref.city !== c.id) return;
    clouds = { id: c.id, at }; plan(!touched);
  } catch {}
  if (pref.city === c.id) words();
}
let touched = false;

/* ---- the sky ---- */
const cv = $('#map'), g = cv.getContext('2d');
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', HUE = ['#bcd0ff', '#f2f6ff', '#fff4d8', '#ffdba3', '#ffb780'];
const STARS = [];
for (let i = 0; i < STAR_DATA.stars.length; i += 6) { const v = [0, 1, 2, 3, 4, 5].map(k => B64.indexOf(STAR_DATA.stars[i + k])); STARS.push([S.equ((v[0] * 64 + v[1]) / 10, (v[2] * 64 + v[3]) / 10 - 90), v[4] / 8 - 1.6, v[5]]); }
const LINES = Object.entries(STAR_DATA.lines).map(([id, ls]) => [id, ls.map(l => { const o = []; for (let i = 0; i < l.length; i += 2) o.push(S.equ(l[i], l[i + 1])); return o; })]);
const NAMED = [['Sirius', 101.29, -16.72], ['Rohini (Aldebaran)', 68.98, 16.51], ['Betelgeuse', 88.79, 7.41], ['Rigel', 78.63, -8.2], ['Dhruva (pole star)', 37.95, 89.26], ['Swati (Arcturus)', 213.92, 19.18], ['Chitra (Spica)', 201.3, -11.16], ['Jyeshtha (Antares)', 247.35, -26.43], ['Vega', 279.23, 38.78], ['Agastya (Canopus)', 95.99, -52.7], ['Capella', 79.17, 46], ['Magha (Regulus)', 152.09, 11.97], ['Punarvasu (Pollux)', 116.33, 28.03], ['Shravana (Altair)', 297.7, 8.87], ['Deneb', 310.36, 45.28], ['Fomalhaut', 344.41, -29.62], ['Krittika', 56.87, 24.1], ['Procyon', 114.83, 5.22]].map(([n, a, d]) => [n, S.equ(a, d)]);
const BIG = { Ori: 'Orion', UMa: 'Saptarishi', Cas: 'Cassiopeia', Sco: 'Scorpius', Leo: 'Leo', Tau: 'Taurus', Gem: 'Gemini', Cyg: 'Cygnus', Cru: 'Southern Cross', Sgr: 'Sagittarius', Peg: 'Pegasus' };
const LOOK = { Venus: ['#fffbe8', 7], Jupiter: ['#ffe3bd', 6.5], Mars: ['#ff9a68', 5.5], Saturn: ['#f3d9a0', 5], Mercury: ['#e8dccd', 4] };
/* the Milky Way as soft patches along the galaxy's plane */
const HAZE = []; for (let l = 0; l < 360; l += 5) { const d = Math.asin(S.cos(27.13) * S.cos(122.93 - l)) / S.RAD, a = 192.86 + Math.atan2(S.sin(122.93 - l), -S.sin(27.13) * S.cos(122.93 - l)) / S.RAD, near = 1 - Math.min(l, 360 - l) / 180; HAZE.push([S.equ(a, d), near]); }
/* the skyline: flat roofs, stair towers, water tanks and a few trees, fixed to the compass */
let seed = 77; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const TOWN = []; for (let a = 0; a < 360;) { const w = 3 + rnd() * 6, h = 1.200 + rnd() * 3.800, k = rnd(); TOWN.push({ a, w, h, k, lit: [...Array(6)].map(() => rnd() < .3) }); a += w; }
const TOP = [[-90, '#0b1a48'], [-18, '#0c1f56'], [-9, '#17357f'], [-4, '#2a55a4'], [0, '#4474b8']], LOW = [[-90, '#24478c'], [-18, '#2a4f94'], [-9, '#5b6aa6'], [-4, '#c98a8c'], [0, '#f7b48a']];
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const shade = (tab, x) => `rgb(${[0, 1, 2].map(k => Math.round(S.along(tab.map(([a, c]) => [a, hex(c)[k]]), x))).join()})`;
let W = 0, H = 0, R = 1, base = 0, spots = [], queued = false, turnIn, turnDay = '';
function size() { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); R = Math.max(H * .95, W * .42); base = 2 * Math.atan((H * .5 - 78) / R) / S.RAD; up = Math.max(up, base); draw(); }
function view() {
  const f = fromAltAz(up, az), r = [S.cos(az), -S.sin(az), 0], u = [-S.sin(az) * S.sin(up), -S.cos(az) * S.sin(up), S.cos(up)];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  return v => { const z = dot(v, f); if (z < -.62) return null; const k = R / (1 + z); return [W / 2 + k * dot(v, r), H / 2 - k * dot(v, u)]; };
}
const on = p => p && p[0] > -30 && p[0] < W + 30 && p[1] > -30 && p[1] < H + 30;
const disc = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const glow = (x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
const draw = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
function paint() {
  queued = false; if (!N || !W) return;
  const B = S.bodies(t), here = S.place(t, spot.lat, spot.lon), P = view();
  if (turnDay !== iso(day)) { turnDay = iso(day); turnIn = S.drift(S.cent(N.set)); }
  const sun = here(B.Sun), sa = S.altOf(sun), moon = S.lowerMoon(here(B.Moon)), ma = S.altOf(moon), lim = S.limit(sky, sa, ma, B.shine), now = N.items.find(i => i.id === pick);
  spots = [];
  const horizon = P(fromAltAz(0, az)), hy = horizon ? Math.min(H * 1.4, horizon[1]) : H * 1.4, bg = g.createLinearGradient(0, 0, 0, hy);
  bg.addColorStop(0, shade(TOP, sa)); bg.addColorStop(.45, shade(TOP, sa)); bg.addColorStop(1, shade(LOW, sa)); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  if (sa > -17) { const p = P(fromAltAz(-2, S.azOf(sun))); if (p) glow(p[0], p[1], R * .9, '255,158,110', .75 * (1 + sa / 17)); }
  if (sky !== 'dark') { const p = P(fromAltAz(-6, az)); if (p) glow(W / 2, p[1], R * .9, '255,196,150', sky === 'city' ? .2 : .1); }
  const hazy = clamp((lim - 4.300) / 1.600, 0, 1);
  if (hazy) for (const [v, near] of HAZE) { const w = here(turnIn(v)), p = w[2] > -.05 && P(w); if (on(p)) glow(p[0], p[1], R * (.09 + .07 * near), '226,226,255', hazy * (.03 + .09 * near * near)); }
  const seen = (v, m) => v[2] > 0 && m < lim - S.dimming(S.altOf(v));
  let count = 0;
  for (const [e, m, c] of STARS) {
    if (m > lim) break; const v = here(turnIn(e)); if (!seen(v, m)) continue; count++;
    const p = P(v); if (!on(p)) continue;
    const r = clamp(2.900 - .5 * m, .7, 3.900); if (m < .6) glow(p[0], p[1], r * 5, '220,230,255', .35);
    g.globalAlpha = clamp((lim - m) * .9 + .3, .3, 1); disc(p[0], p[1], r, HUE[c]); g.globalAlpha = 1;
  }
  /* labels keep clear of one another; the first asked for wins */
  const used = [], solid = [], label = (x, y, s, c, big) => {
    g.font = `${big ? 700 : 600} ${big ? 17 : 14}px Mukta, "Nirmala UI", sans-serif`; const w = g.measureText(s).width / 2 + 5; if (x < w || x > W - w) return x > -10 && x < W + 10 && big ? label(clamp(x, w + 1, W - w - 1), y, s, c, big) : 0;
    if (y < 16 || y > Math.min(H - 60, hy - 14) || used.some(u => Math.abs(u[0] - x) < w + u[2] && Math.abs(u[1] - y) < 18) || !big && solid.some(u => Math.abs(u[0] - x) < w + u[2] && Math.abs(u[1] - y + 5) < 8 + u[2])) return 0;
    used.push([x, y, w]); g.textAlign = 'center'; g.fillStyle = c; g.fillText(s, x, y); return 1;
  };
  const late = [];
  /* the planets and the Moon */
  for (const n in LOOK) { const v = here(B[n]); if (!seen(v, B.mag[n])) continue; const p = P(v); spots.push([v, n, n.toLowerCase()]); if (!on(p)) continue; const [c, r] = LOOK[n]; glow(p[0], p[1], r * 5, '255,236,200', .5); disc(p[0], p[1], r, c); solid.push([p[0], p[1], r]); late.push([p[0], p[1] - (pick === n.toLowerCase() ? 32 : r + 9), n, MOON, 1]); }
  if (ma > -1) {
    const p = P(moon); if (ma > 0) spots.push([moon, S.phaseName(B.elong, B.waxing), 'moon']);
    if (on(p)) {
      const r = W < 600 ? 13 : 17, q = P(S.unit(moon.map((x, k) => x + sun[k] * .02))) || p, a = Math.atan2(q[1] - p[1], q[0] - p[0]), dark = B.shade > .9;
      glow(p[0], p[1], r * (3 + 6 * B.shine), '255,240,205', .12 + .4 * B.shine); disc(p[0], p[1], r, '#33457c');
      g.save(); g.translate(p[0], p[1]); g.rotate(a); g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, r * Math.abs(1 - 2 * B.lit), r, 0, Math.PI / 2, -Math.PI / 2, B.lit < .5); g.closePath(); g.fillStyle = dark ? '#d2643c' : '#fff6da'; g.fill(); g.clip();
      g.rotate(-a); for (const [x, y, s] of [[-.3, -.35, .24], [.15, -.45, .17], [.35, -.1, .2], [-.45, .08, .2], [-.12, .05, .13], [.2, .35, .1]]) disc(x * r, y * r, s * r, dark ? '#b04e2c' : '#e2d5ae'); g.restore();
      solid.push([p[0], p[1], r]); late.push([p[0], p[1] - (pick === 'moon' ? 32 : pick?.includes('moon') || pick === 'eclipse' ? 42 : r + 9), 'Moon', MOON, 1]);
    }
  }
  /* constellation lines, only where their stars could be made out */
  for (const [id, ls] of LINES) {
    const mine = now?.con === id; if (!mine && (!BIG[id] || lim < 3)) continue;
    let sx = 0, n = 0, top = 1e9, low = 0; g.strokeStyle = mine ? MOON : 'rgba(190,206,255,.42)'; g.lineWidth = mine ? 2 : 1.200; g.beginPath();
    for (const l of ls) { let pen = 0; for (const e of l) { const v = here(turnIn(e)), p = v[2] > .03 && P(v); if (!p) { pen = 0; low++; continue; } g[pen ? 'lineTo' : 'moveTo'](p[0], p[1]); pen = 1; sx += p[0]; n++; top = Math.min(top, p[1]); } }
    if (n > 2 && low < n) { g.stroke(); if (BIG[id]) late.push([sx / n, top - 12, BIG[id], mine ? MOON : '#b9c6f5', mine]); }
  }
  /* what is picked in the list */
  if (now) {
    const s = now.seen.reduce((a, x) => Math.abs(x.ms - t) < Math.abs(a.ms - t) ? x : a), is = Math.abs(s.ms - t) <= 11 * MIN, fx = S.FIXED.find(f => f.id === now.id);
    const v = fx ? here(turnIn(fx.eq)) : now.kind === 'planet' ? here(B[now.name]) : now.id === 'moon' || now.id === 'eclipse' ? moon : fromAltAz(s.alt, s.az), p = is && P(v);
    if (on(p)) {
      if (now.id.startsWith('shower')) { g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = i * .7 + .3, d = R * (.09 + .05 * (i % 3)), e = d + R * (.07 + .03 * (i % 2)); const q = g.createLinearGradient(p[0] + d * Math.cos(a), p[1] + d * Math.sin(a), p[0] + e * Math.cos(a), p[1] + e * Math.sin(a)); q.addColorStop(0, 'rgba(255,243,223,0)'); q.addColorStop(1, CREAM); g.strokeStyle = q; g.lineWidth = 2; g.beginPath(); g.moveTo(p[0] + d * Math.cos(a), p[1] + d * Math.sin(a)); g.lineTo(p[0] + e * Math.cos(a), p[1] + e * Math.sin(a)); g.stroke(); } }
      if (!now.con) { g.strokeStyle = MOON; g.lineWidth = 2; g.beginPath(); g.arc(p[0], p[1], now.kind === 'event' ? 34 : 25, 0, 7); g.stroke(); }
      if (fx && !fx.con) label(p[0], p[1] + 44, now.name, MOON, 1);
      if (now.id.startsWith('shower')) label(p[0], p[1] + 54, now.name.replace(' meteor shower', ''), MOON, 1);
    }
  }
  late.sort((a, b) => (b[4] || 0) - (a[4] || 0)).filter(l => l[4]).forEach(l => label(...l));
  for (const [n, e] of NAMED) { const v = here(turnIn(e)); if (!seen(v, n[0] === 'K' ? 2.900 : n[0] === 'D' ? 2 : 1.300)) continue; spots.push([v, n]); const p = P(v); if (on(p)) label(p[0], p[1] - 11, n, CREAM); }
  late.filter(l => !l[4]).forEach(l => label(...l));
  town(P); terrace();
  $('#tag').textContent = tapped || `Facing ${S.wind(az)}${up > base + 12 ? ', looking up' : ''}. ${count < 1 ? 'No stars yet' : `About ${count < 40 ? count : Math.round(count / 10) * 10} star${count === 1 ? '' : 's'}${sa > -12 && t < N.set + 3 * HOUR ? ' so far' : ' out'}`}`;
  tapped = '';
}
let tapped = '';
function town(P) {
  const edge = (a, h) => P(fromAltAz(h, a));
  /* in this projection the horizon is a circle, and the ground is everything outside it */
  g.fillStyle = '#070f30'; g.beginPath(); g.rect(-9, -9, W + 18, H + 18); g.arc(W / 2, H / 2 - R / Math.tan(up * S.RAD), R / S.sin(up), 0, 7); g.fill('evenodd');
  for (const b of TOWN) {
    const A = edge(b.a, -1), C = edge(b.a + b.w, -1), D = edge(b.a + b.w, b.h), E = edge(b.a, b.h); if (!A || !C || !D || !E || Math.max(A[0], C[0]) < -20 || Math.min(A[0], C[0]) > W + 20) continue;
    const box = (x0, x1, y0, y1, c) => { const q = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => edge(b.a + b.w * x, y)); g.fillStyle = c; g.beginPath(); q.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.fill(); };
    if (b.k < .2) { for (const [x, y, s] of [[.5, b.h * .7, 1.700], [.2, b.h * .4, 1.300], [.8, b.h * .4, 1.400]]) { const p = edge(b.a + b.w * x, y), q = edge(b.a + b.w * x, y + s); if (p && q) disc(p[0], p[1], Math.abs(p[1] - q[1]) + 1, '#0a1a3a'); } continue; }
    box(0, 1, -1, b.h, '#070f30');
    if (b.k > .72) { box(.3, .62, b.h, b.h + .9, '#070f30'); box(.36, .4, b.h - .1, b.h + .3, '#070f30'); } else if (b.k > .5) box(.1, .32, b.h, b.h + 1.500, '#070f30');
    b.lit.forEach((l, i) => l && b.h > 1.800 && box(.12 + .28 * (i % 3), .12 + .28 * (i % 3) + .13, b.h - 1 - (i > 2 ? 1.300 : 0), b.h - .45 - (i > 2 ? 1.300 : 0), '#ffcf8f'));
  }
  g.font = '700 16px Mukta, sans-serif'; g.textAlign = 'center';
}
/* the terrace wall, someone sitting on it, and a golden retriever who came along */
function terrace() {
  const y = H - 48; g.fillStyle = '#872c1d'; g.fillRect(0, y, W, 48); g.fillStyle = '#c25a42'; g.fillRect(0, y, W, 6);
  const x = Math.max(W * .84, W - 190), s = W < 600 ? .8 : 1; g.save(); g.translate(W < 600 ? W - 100 : x, y + 1); g.scale(s, s);
  const p = (d, c) => { g.fillStyle = c; g.fill(new Path2D(d)); };
  p('M-20 0C-24-26-20-44-6-47L6-47C20-44 24-26 20 0z', '#e8664a'); p('M-6-46h12v-8h-12z', '#8a4f30'); p('M-11-60a11 12 0 1 1 22 0a11 12 0 1 1-22 0z', '#8a4f30'); p('M-12-58C-14-76 14-76 12-58C10-50 6-49 0-49C-6-49-10-50-12-58z', '#1c100c');
  /* dog, sitting, seen from behind and looking up at the same sky */
  p('M40 0C36-16 42-34 50-37L64-37C73-33 77-15 74 0z', '#d99a4a'); p('M72-3C84-2 92-10 91-20C97-8 89 4 74 2z', '#c4833a'); p('M46-44a11.500 11 0 1 1 23 0a11.500 11 0 1 1-23 0z', '#e3a857'); p('M47-51C40-50 40-37 45-34C50-37 50-46 47-51z', '#b87530'); p('M68-51C75-50 75-37 70-34C65-37 65-46 68-51z', '#b87530'); p('M49-35h17l-1 4h-15z', '#3d6fd0');
  g.restore();
}

/* ---- moving about ---- */
let anim = 0;
function look(v) {
  const i = N.items.find(q => q.id === pick); let a = az, u = base;
  if (v) [a, u] = v; else if (i) { const s = i.seen.reduce((p, x) => Math.abs(x.ms - t) < Math.abs(p.ms - t) ? x : p); a = s.az; u = clamp(s.alt * .85, base, 66); }
  cancelAnimationFrame(anim); const a0 = az, u0 = up, d = ((a - az + 540) % 360) - 180, t0 = performance.now();
  if (still || document.hidden) { az = S.turn(a); up = u; return draw(); }
  const go = n => { const k = clamp((n - t0) / 420, 0, 1), e = 1 - (1 - k) ** 3; az = S.turn(a0 + d * e); up = u0 + (u - u0) * e; draw(); if (k < 1) anim = requestAnimationFrame(go); };
  anim = requestAnimationFrame(go); faces(a, u);
}
const faces = (a = az, u = up) => document.querySelectorAll('.face button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.az == null ? u > 58 : u <= 58 && Math.abs(((a - b.dataset.az + 540) % 360) - 180) < 23)));
function tick() {
  $('#now').textContent = clock(t); $('#t').setAttribute('aria-valuetext', clock(t));
  const p = ((t - N.set) / (N.rise - N.set) * 100).toFixed(2) + '%'; document.querySelectorAll('.bar u').forEach(u => u.style.left = p); faces(); draw();
}
$('#t').oninput = e => { touched = true; t = N.set + e.target.value * MIN; tick(); };
document.querySelector('.face').onclick = e => { const b = e.target.closest('button'); if (!b) return; touched = true; look(b.dataset.az == null ? [az, 80] : [+b.dataset.az, base]); };
$('#list').onclick = e => {
  const b = e.target.closest('.it'); if (!b) return; touched = true; const id = b.dataset.id, i = N.items.find(q => q.id === id);
  if (pick === id) pick = null; else { pick = id; t = i.best.ms; $('#t').value = (t - N.set) / MIN; look(); }
  list(); tick(); $('#it-' + id)?.focus({ preventScroll: true });
  const box = $('#view').getBoundingClientRect(); if (pick && box.bottom < 160) $('#view').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
};
$('#more').onclick = () => { all = !all; list(); };
let drag = null;
cv.onpointerdown = e => { drag = [e.clientX, e.clientY, az, up, 0]; cancelAnimationFrame(anim); };
addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; if (Math.hypot(dx, dy) > 5) drag[4] = 1; if (!drag[4]) return; touched = true; az = S.turn(drag[2] - dx / R / S.RAD / Math.max(.4, S.cos(up))); if (e.pointerType === 'mouse') up = clamp(drag[3] + dy / R / S.RAD, base, 85); faces(); draw(); });
addEventListener('pointerup', e => {
  if (drag && !drag[4]) {
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, P = view();
    const hit = spots.map(([v, n]) => [P(v), n, v]).filter(q => on(q[0])).map(([p, n, v]) => [Math.hypot(p[0] - x, p[1] - y), n, v]).sort((a, b) => a[0] - b[0])[0];
    if (hit && hit[0] < 34) { tapped = `${hit[1]}: ${S.wind(S.azOf(hit[2]))}, ${S.height(S.altOf(hit[2]))}`; draw(); }
  }
  drag = null;
});
addEventListener('pointercancel', () => drag = null);
cv.onkeydown = e => { const k = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] }[e.key]; if (!k) return; e.preventDefault(); touched = true; az = S.turn(az + k[0]); up = clamp(up + k[1], base, 85); faces(); draw(); };

/* ---- nights and places ---- */
const go = d => { if (!(d.y >= 2000 && d.y <= 2049)) return; day = d; touched = false; plan(); soon(); getCloud(); };
$('#city').innerHTML = S.CITIES.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
$('#city').onchange = e => { pref.city = e.target.value; pref.sky = null; save(); if (live) day = thisNight(); touched = false; plan(); soon(); getCloud(); };
$('#sky').onchange = e => { pref.sky = e.target.value; save(); plan(); soon(); getCloud(); };
$('#prev').onclick = () => go(S.addDays(day, -1)); $('#next').onclick = () => go(S.addDays(day, 1));
$('#date').min = '2000-01-01'; $('#date').max = '2049-12-31';
$('#date').onchange = e => { const [y, m, d] = e.target.value.split('-').map(Number); if (d) go({ y, m, d }); else $('#date').value = iso(day); };
let job = 0, nights = [];
function soon() {
  clearTimeout(job);
  job = setTimeout(() => {
    nights = S.ahead(day, spot, sky);
    $('#ahead').innerHTML = nights.map((e, i) => { const past = e.best && !same(S.dayOf(e.best.ms), e.day); return `<button id="n-${i}" data-i="${i}"><strong>${word(e.day, { weekday: 'short', day: 'numeric', month: 'short' })}</strong><b>${esc(e.name)}</b><span>${e.best ? `${past ? 'After midnight, ' : ''}${clock(e.best.ms)}, facing ${S.wind(e.best.az)}. ` : ''}${esc(e.line)}.</span></button>`; }).join('');
  }, 30);
}
$('#ahead').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const n = nights[b.dataset.i]; go(n.day);
  const i = N.items.find(q => q.id === n.id); if (i) { pick = i.id; t = i.best.ms; $('#t').value = (t - N.set) / MIN; look(); list(); tick(); }
  scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
};
$('#copy').onclick = async e => {
  const b = N.best, txt = [`Terrace tonight, ${spot.name}, ${word(day, { weekday: 'long', day: 'numeric', month: 'long' })}`, $('#go').textContent, ...N.items.filter(i => !i.gone).slice(0, 4).map(i => `- ${i.name}: ${clock(i.best.ms)}, ${S.wind(i.best.az)}, ${S.height(i.best.alt)}`)].join('\n'), q = e.currentTarget;
  try { await navigator.clipboard.writeText(txt); q.textContent = 'Copied'; } catch { q.textContent = 'Copying is blocked here'; }
  setTimeout(() => q.textContent = 'Copy plan to send', 1800);
};
const hold = () => ({ day, t, pick, az, up });
self.claude?.hot?.snapshot?.(hold);
plan(); const ro = new ResizeObserver(size); ro.observe(cv); document.fonts?.ready.then(draw); soon(); getCloud();
/* a page left open rolls on with the night */
setInterval(() => { if (live && !touched && !document.hidden) { day = thisNight(); plan(); } }, 5 * MIN);
const start = d => { if (d?.day) { day = d.day; plan(); ({ t, pick, az, up } = { ...hold(), ...d }); $('#t').value = (t - N.set) / MIN; touched = true; list(); tick(); soon(); } };
self.claude?.hot?.ready?.(start);
}
