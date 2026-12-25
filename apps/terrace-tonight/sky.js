/* The sums behind Terrace tonight. No page code here, so test/ can run it in Node. */
const Sky = (() => {
const RAD = Math.PI / 180, MIN = 6e4, HOUR = 36e5, DAY = 864e5;
const sin = d => Math.sin(d * RAD), cos = d => Math.cos(d * RAD);
const turn = d => ((d % 360) + 360) % 360;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = v => { const n = Math.hypot(...v); return v.map(x => x / n); };
const apart = (a, b) => Math.acos(clamp(dot(a, b), -1, 1)) / RAD;
/* a table of [x, y] pairs, joined by straight lines */
const along = (tab, x) => {
  if (x <= tab[0][0]) return tab[0][1];
  for (let i = 1; i < tab.length; i++) if (x <= tab[i][0]) {
    const [a, b] = tab[i - 1], [c, d] = tab[i];
    return b + (d - b) * (x - a) / (c - a);
  }
  return tab[tab.length - 1][1];
};

/* ---- time. Everything is shown in Indian time, wherever the reader is ---- */
const IST = 5.5 * HOUR;
const cent = ms => (ms / DAY + 2440587.5 - 2451545) / 36525;
const at = (day, hour) => Date.UTC(day.y, day.m - 1, day.d) + hour * HOUR - IST;
const dayOf = ms => { const t = new Date(ms + IST); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; };
const addDays = (day, n) => dayOf(at(day, 12) + n * DAY);
const clock = ms => { const t = new Date(ms + IST), h = t.getUTCHours(); return `${h % 12 || 12}:${String(t.getUTCMinutes()).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };

/* ---- where things are ---- */
const equ = (ra, de) => [cos(de) * cos(ra), cos(de) * sin(ra), sin(de)];
const tilt = ([x, y, z], e) => [x, y * cos(e) - z * sin(e), y * sin(e) + z * cos(e)];
/* Earth's axis drifts: turns J2000 positions into positions for the date */
function drift(t) {
  const a = (2306.2181 * t + .30188 * t * t) / 3600, b = (2306.2181 * t + 1.09468 * t * t) / 3600, c = (2004.3109 * t - .42665 * t * t) / 3600;
  const M = [
    [cos(a) * cos(c) * cos(b) - sin(a) * sin(b), -sin(a) * cos(c) * cos(b) - cos(a) * sin(b), -sin(c) * cos(b)],
    [cos(a) * cos(c) * sin(b) + sin(a) * cos(b), -sin(a) * cos(c) * sin(b) + cos(a) * cos(b), -sin(c) * sin(b)],
    [cos(a) * sin(c), -sin(a) * sin(c), cos(c)]];
  return v => M.map(r => dot(r, v));
}
/* JPL's approximate elements, good from 1800 to 2050 */
const PLANETS = {
  Mercury: [.38709927, .20563593, 252.2503235, 149472.67411175, 77.45779628, .16047689, 7.00498, 48.33077, -.12534],
  Venus: [.72333566, .00677672, 181.9790995, 58517.81538729, 131.60246718, .00268329, 3.39468, 76.67984, -.27769],
  Earth: [1.00000261, .01671123, 100.46457166, 35999.37244981, 102.93768193, .32327364, 0, 0, 0],
  Mars: [1.52371034, .0933941, -4.55343205, 19140.30268499, -23.94362959, .44441088, 1.84969, 49.55954, -.29257],
  Jupiter: [5.202887, .04838624, 34.39644051, 3034.74612775, 14.72847983, .21252668, 1.3044, 100.47391, .20469],
  Saturn: [9.53667594, .05386179, 49.95424423, 1222.49362201, 92.59887831, -.41897216, 2.48599, 113.66242, -.28868]
};
function helio([a, e, L, dL, w, dw, I, O, dO], t) {
  const W = w + dw * t, o = O + dO * t, M = turn(L + dL * t - W) * RAD;
  let E = M;
  for (let i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), r = Math.hypot(x, y), u = Math.atan2(y, x) / RAD + W - o;
  return [r * (cos(o) * cos(u) - sin(o) * sin(u) * cos(I)), r * (sin(o) * cos(u) + cos(o) * sin(u) * cos(I)), r * sin(u) * sin(I)];
}
/* how bright each planet looks, from its distances and phase */
const MAG = {
  Mercury: i => -.42 + .038 * i - .000273 * i * i + .000002 * i * i * i,
  Venus: i => -4.4 + .0009 * i + .000239 * i * i - .00000065 * i * i * i,
  Mars: i => -1.52 + .016 * i, Jupiter: i => -9.4 + .005 * i, Saturn: i => -8.7 + .03 * i
};
/* the Moon's main wobbles: [size, D, M, M', F] */
const MOON_L = [[6.288774, 0, 0, 1, 0], [1.274027, 2, 0, -1, 0], [.658314, 2, 0, 0, 0], [.213618, 0, 0, 2, 0], [-.185116, 0, 1, 0, 0], [-.114332, 0, 0, 0, 2], [.058793, 2, 0, -2, 0], [.057066, 2, -1, -1, 0], [.053322, 2, 0, 1, 0], [.045758, 2, -1, 0, 0], [-.040923, 0, 1, -1, 0], [-.03472, 1, 0, 0, 0], [-.030383, 0, 1, 1, 0], [.015327, 2, 0, 0, -2], [-.012528, 0, 0, 1, 2], [.01098, 0, 0, 1, -2], [.010675, 4, 0, -1, 0], [.010034, 0, 0, 3, 0]];
const MOON_B = [[5.128122, 0, 0, 0, 1], [.280602, 0, 0, 1, 1], [.277693, 0, 0, 1, -1], [.173237, 2, 0, 0, -1], [.055413, 2, 0, -1, 1], [.046271, 2, 0, -1, -1], [.032573, 2, 0, 0, 1], [.017198, 0, 0, 2, 1]];

/* Sun, Moon and planets as directions from Earth's centre, on the date's own axis */
function bodies(ms) {
  const t = cent(ms), turnIn = drift(t), E = helio(PLANETS.Earth, t), R = { mag: {} };
  R.Sun = turnIn(unit(tilt(E.map(x => -x), 23.4393)));
  const re = Math.hypot(...E);
  for (const n of ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn']) {
    const h = helio(PLANETS[n], t), g = h.map((x, i) => x - E[i]), r = Math.hypot(...h), d = Math.hypot(...g);
    R[n] = turnIn(unit(tilt(g, 23.4393)));
    R.mag[n] = MAG[n](Math.acos(clamp((r * r + d * d - re * re) / (2 * r * d), -1, 1)) / RAD) + 5 * Math.log10(r * d);
  }
  const D = 297.8501921 + 445267.1114034 * t, M = 357.5291092 + 35999.0502909 * t, m = 134.9633964 + 477198.8675055 * t, F = 93.272095 + 483202.0175233 * t;
  const sum = tab => tab.reduce((s, [k, a, b, c, d]) => s + k * sin(a * D + b * M + c * m + d * F), 0);
  const lon = 218.3164477 + 481267.88123421 * t + sum(MOON_L), lat = sum(MOON_B);
  R.Moon = tilt([cos(lat) * cos(lon), cos(lat) * sin(lon), sin(lat)], 23.4393 - .013 * t);
  R.elong = apart(R.Moon, R.Sun);
  R.lit = (1 - cos(R.elong)) / 2;
  /* how much of the Moon's width is inside Earth's shadow: above 1 the eclipse is total, below 0 there is none */
  const km = 385000.56 - 20905.355 * cos(m) - 3699.111 * cos(2 * D - m) - 2955.968 * cos(2 * D) - 569.925 * cos(2 * m);
  const deg = x => Math.asin(x / km) / RAD, half = deg(1737.4), dark = 1.02 * (deg(6378.14) + .0024 - .2666 / re);
  R.shade = (dark + half - (180 - R.elong)) / (2 * half);
  /* a full eclipse all but switches the moonlight off */
  R.shine = R.shade >= 1 ? .03 : R.lit;
  /* the Sun's own longitude along the zodiac, in the J2000 frame that shower calendars use */
  R.sunLon = turn(Math.atan2(-E[1], -E[0]) / RAD);
  R.waxing = turn(lon - (R.sunLon + 1.397 * t)) < 180;
  return R;
}
/* turns a direction on the date's axis into [east, north, up] at a place */
function place(ms, lat, lon) {
  const L = turn(280.46061837 + 360.98564736629 * (ms / DAY + 2440587.5 - 2451545) + lon), sl = sin(L), cl = cos(L), sp = sin(lat), cp = cos(lat);
  return ([x, y, z]) => { const h = cl * x + sl * y; return [cl * y - sl * x, z * cp - h * sp, z * sp + h * cp]; };
}
const altOf = v => Math.asin(clamp(v[2], -1, 1)) / RAD;
const azOf = v => turn(Math.atan2(v[0], v[1]) / RAD);
const fromAltAz = (alt, az) => [cos(alt) * sin(az), cos(alt) * cos(az), sin(alt)];
/* the Moon is near enough that standing on the surface shifts it down by up to a degree */
const lowerMoon = v => { const a = altOf(v); return fromAltAz(a - .95 * cos(a), azOf(v)); };

/* ---- places ---- */
const CITIES = [
  ['Ahmedabad', 23.03, 72.58], ['Agra', 27.18, 78.01], ['Amritsar', 31.63, 74.87], ['Bengaluru', 12.97, 77.59], ['Bhavnagar', 21.76, 72.15], ['Bhopal', 23.26, 77.41], ['Bhubaneswar', 20.3, 85.82], ['Bhuj', 23.24, 69.67], ['Chandigarh', 30.73, 76.78], ['Chennai', 13.08, 80.27], ['Coimbatore', 11.02, 76.96], ['Dehradun', 30.32, 78.03], ['Delhi', 28.61, 77.21], ['Dhordo, Rann of Kutch', 23.79, 69.52, 'dark'], ['Gandhinagar', 23.22, 72.65], ['Goa (Panaji)', 15.49, 73.83], ['Guwahati', 26.14, 91.74], ['Hanle, Ladakh', 32.78, 78.96, 'dark'], ['Hyderabad', 17.39, 78.49], ['Indore', 22.72, 75.86], ['Jaipur', 26.91, 75.79], ['Jaisalmer', 26.92, 70.91, 'edge'], ['Jamnagar', 22.47, 70.06], ['Junagadh', 21.52, 70.46], ['Kochi', 9.93, 76.27], ['Kolkata', 22.57, 88.36], ['Lucknow', 26.85, 80.95], ['Mumbai', 19.08, 72.88], ['Mysuru', 12.3, 76.64], ['Nagpur', 21.15, 79.09], ['Nashik', 20, 73.79], ['Patna', 25.59, 85.14], ['Pune', 18.52, 73.86], ['Raipur', 21.25, 81.63], ['Rajkot', 22.3, 70.8], ['Ranchi', 23.34, 85.31], ['Shimla', 31.1, 77.17, 'edge'], ['Srinagar', 34.08, 74.8], ['Surat', 21.17, 72.83], ['Thiruvananthapuram', 8.52, 76.94], ['Udaipur', 24.58, 73.71], ['Vadodara', 22.31, 73.18], ['Varanasi', 25.32, 82.97], ['Visakhapatnam', 17.69, 83.22]
].map(([name, lat, lon, sky]) => ({ id: name.toLowerCase().replace(/[^a-z]+.*/, ''), name, lat, lon, sky: sky || 'city' }));
/* the faintest star you can see overhead on a moonless night */
const DARK = { city: 3.8, edge: 4.8, dark: 6.2 };
/* what twilight leaves visible, by the Sun's height */
const DUSK = [[-18, 7], [-12, 4.3], [-9, 2.5], [-6, .5], [-3, -3], [0, -6]];
function limit(sky, sunAlt, moonAlt, lit) {
  const b = DARK[sky], up = clamp((moonAlt + 1) / 12, 0, 1);
  return Math.min(b - (b - 3) * .45 * lit * up, along(DUSK, sunAlt));
}
/* air near the horizon dims everything */
const dimming = alt => .25 * (1 / Math.max(.09, sin(alt)) - 1);

/* ---- what is worth going up for ---- */
const SHOWERS = [
  // name, sun longitude at peak, how fast it fades, radiant, rate at best, note
  ['Quadrantids', 283.15, 1.8, 230, 49, 80, 'The peak lasts only a few hours.'],
  ['Lyrids', 32.32, .22, 271, 34, 18, 'They leave from near Vega.'],
  ['Eta Aquariids', 45.5, .08, 338, -1, 50, 'Dust from Halley\'s Comet, best just before dawn.'],
  ['Delta Aquariids', 128, .09, 340, -16, 25, 'Faint and steady for a couple of weeks. Better from India than from Europe.'],
  ['Perseids', 140, .2, 48, 58, 100, 'Famous, but they fall in the monsoon here, so grab any gap in the clouds.'],
  ['Orionids', 208, .12, 95, 16, 20, 'More dust from Halley\'s Comet. Very fast.'],
  ['Leonids', 235.27, .39, 152, 22, 15, 'Very fast, and they often leave glowing trails.'],
  ['Geminids', 262.2, .39, 112, 33, 150, 'The best shower of the year. Slow, bright and plenty of them.']
];
const FIXED = [
  // id, name, ra, dec, brightness you need, lowest useful height, value, eyes or binoculars, line, how to find it
  ['orion', 'Orion', 84, 0, 2.3, 18, 4, 'eyes', 'The hunter, with three stars in a row for a belt', 'Find three equal stars in a short straight row. The orange star on one side is Betelgeuse and the blue-white one on the other is Rigel.', 'Ori'],
  ['krittika', 'Krittika (the Pleiades)', 56.87, 24.1, 3.1, 20, 2.6, 'eyes', 'A tiny smudge that is really a family of young stars', 'It looks like a small misty patch. Count how many stars you can split it into. Most people get six.'],
  ['sirius', 'Sirius', 101.29, -16.72, -1.4, 12, 2.2, 'eyes', 'The brightest star in the whole night sky', 'Orion\'s belt points to it, on the side away from Rohini. When it is low it flashes red, blue and green, which is our own air doing that.'],
  ['nebula', 'Orion Nebula', 83.82, -5.39, 3.6, 25, 2, 'binoculars', 'A cloud where stars are being born right now', 'Look below the belt for the sword, a short faint line of stars. The middle one is the nebula.'],
  ['agastya', 'Agastya (Canopus)', 95.99, -52.7, -.7, 7, 2.4, 'eyes', 'The second brightest star, which most of Europe never sees', 'You need a clear view to the south, since it never climbs very high from here.'],
  ['rohini', 'Rohini (Aldebaran)', 68.98, 16.51, .9, 18, 1.2, 'eyes', 'An orange giant, 44 times as wide as the Sun', 'Orion\'s belt points to it, on the side away from Sirius. It is the first bright orange star you reach.'],
  ['leo', 'Leo', 157, 17, 2.6, 25, 2, 'eyes', 'One of the few constellations that looks like its name', 'Look for a backwards question mark. That is the lion\'s head, and Magha (Regulus) is the dot at the bottom.', 'Leo'],
  ['saptarishi', 'Saptarishi (the Big Dipper)', 186, 56, 2.5, 18, 2.6, 'eyes', 'Seven bright stars that point to the north', 'Take the two stars at the front of the bowl and carry that line five times as far. You land on Dhruva, the pole star.', 'UMa'],
  ['swati', 'Swati (Arcturus)', 213.92, 19.18, 0, 18, 1.5, 'eyes', 'The brightest star of the summer evening', 'Follow the curve of Saptarishi\'s handle outwards until you reach a bright orange star.'],
  ['chitra', 'Chitra (Spica)', 201.3, -11.16, 1, 18, 1.2, 'eyes', 'Two hot stars circling each other every four days', 'Follow the curve of Saptarishi\'s handle to Swati, then keep going the same way.'],
  ['beehive', 'The Beehive', 130.1, 19.7, 3.7, 30, 1.6, 'binoculars', 'A swarm of stars in Cancer', 'Sweep slowly between Punarvasu (Pollux) and Magha (Regulus). It looks like spilled salt.'],
  ['crux', 'Southern Cross', 187.5, -60, 1.7, 5, 3, 'eyes', 'Trishanku, a small cross low in the south', 'You need a very clear southern horizon. It shows only for a short while around its highest point.', 'Cru'],
  ['omega', 'Omega Centauri', 201.7, -47.5, 3.9, 9, 2.4, 'binoculars', 'Ten million stars packed in one ball', 'It looks like a fuzzy star, low in the south.'],
  ['scorpius', 'Scorpius', 253, -30, 2.4, 15, 3.6, 'eyes', 'A giant scorpion with a red heart and a curling tail', 'Find Jyeshtha (Antares), clearly red. The tail curls away below it and to the left.', 'Sco'],
  ['milkyway', 'The Milky Way\'s centre', 266.4, -29, 5.3, 15, 6, 'eyes', 'The bright middle of our own galaxy', 'Look for a pale cloud that doesn\'t move, to the left of the scorpion\'s tail.'],
  ['vega', 'Vega', 279.23, 38.78, 0, 18, 1.6, 'eyes', 'A blue-white star that will be the pole star one day', 'With Deneb and Shravana (Altair) it makes a huge triangle.'],
  ['cygnus', 'Cygnus', 305, 40, 2.6, 25, 1.8, 'eyes', 'A swan flying down the Milky Way', 'Look for a big cross with bright Deneb at the tail.', 'Cyg'],
  ['andromeda', 'Andromeda Galaxy', 10.68, 41.27, 4.4, 30, 3, 'eyes', 'The farthest thing you can see without a telescope', 'From Cassiopeia\'s W, use the deeper V as an arrow. It is a long, faint smudge, 2.5 million light years away.'],
  ['cassiopeia', 'Cassiopeia', 15, 60.5, 2.7, 20, 1.6, 'eyes', 'Five stars that make a W, or an M', 'It sits across the pole from Saptarishi, so when one is low the other is high.', 'Cas'],
  ['pegasus', 'Great Square of Pegasus', 356, 22, 2.8, 25, 1.4, 'eyes', 'Four stars around a big empty box', 'Each side is about a fist and a half long. Count the stars inside it: fewer than five means a bright sky.', 'Peg']
].map(([id, name, ra, de, need, low, value, tool, line, how, con]) => ({ id, name, eq: equ(ra, de), need, low, value, tool, line, how, con }));
const PLANET_INFO = {
  Venus: [4.4, 5, 'eyes', 'The brightest thing after the Moon', 'Steady, white and so bright that people report it as a drone.'],
  Jupiter: [5, 10, 'eyes', 'The giant planet', 'Bright, cream-coloured and steady. Hold binoculars very still and you can see up to four moons in a line beside it.'],
  Saturn: [3.8, 10, 'eyes', 'The planet with the rings', 'A steady, slightly yellow light that doesn\'t twinkle. The rings need a small telescope.'],
  Mars: [3, 10, 'eyes', 'The red planet', 'Orange and steady, clearly a different colour from the stars around it.'],
  Mercury: [4.2, 5, 'eyes', 'The hardest planet to catch', 'It only shows low down in twilight. You need a flat, clear view towards the glow.']
};
const NEAR_STARS = [['Rohini (Aldebaran)', 68.98, 16.51], ['Krittika (the Pleiades)', 56.87, 24.1], ['Punarvasu (Pollux)', 116.33, 28.03], ['Magha (Regulus)', 152.09, 11.97], ['Chitra (Spica)', 201.3, -11.16], ['Jyeshtha (Antares)', 247.35, -26.43]].map(([n, ra, de]) => [n, equ(ra, de)]);

const WIND = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
const wind = az => WIND[Math.round(turn(az) / 45) % 8];
const COUNT = ['', 'one fist', 'two fists', 'three fists', 'four fists', 'five fists', 'six fists', 'seven fists'];
const height = alt => alt >= 72 ? 'almost overhead' : alt < 8 ? 'just above the rooftops' : COUNT[clamp(Math.round(alt / 10), 1, 7)] + ' up';
function phaseName(elong, waxing) {
  if (elong < 12) return 'New Moon'; if (elong > 171) return 'Full Moon';
  if (elong > 80 && elong < 100) return 'Half Moon';
  if (elong < 90) return waxing ? 'Crescent Moon' : 'Old crescent Moon';
  return elong > 150 ? 'Nearly full Moon' : 'Gibbous Moon';
}

/* until the Sun is up, "tonight" is still the night that began yesterday */
function tonight(ms, spot) {
  const day = dayOf(ms - 12 * HOUR), rise = crossing(at(day, 24), at(day, 36), -.833, spot);
  return ms < rise ? day : dayOf(ms);
}
/* when the Sun crosses a height between two times */
function crossing(from, to, h, spot) {
  const f = ms => altOf(place(ms, spot.lat, spot.lon)(bodies(ms).Sun)) - h;
  let a = from, b = to; const s = f(a) > 0;
  for (let i = 0; i < 18; i++) { const m = (a + b) / 2; (f(m) > 0) === s ? a = m : b = m; }
  return (a + b) / 2;
}
/* Everything about one night. opt: from (skip times already gone), step in minutes, cloud(ms) → 0..100 or null */
function night(day, spot, sky, opt = {}) {
  const set = crossing(at(day, 12), at(day, 24), -.833, spot), rise = crossing(at(day, 24), at(day, 36), -.833, spot);
  const step = (opt.step || 10) * MIN, t0 = Math.ceil(set / (10 * MIN)) * 10 * MIN, turnIn = drift(cent(set));
  const from = opt.from || 0, late = at(day, 23.5), cloud = opt.cloud || (() => null);
  const fixed = FIXED.map(f => ({ ...f, now: turnIn(f.eq) })), stars = NEAR_STARS.map(([n, v]) => [n, turnIn(v)]);
  const showers = SHOWERS.map(([name, peak, fade, ra, de, rate, note]) => ({ name, peak, fade, v: turnIn(equ(ra, de)), rate, note }));
  const frames = [], found = {};
  const note = (id, base, ms, v, value) => {
    const o = found[id] || (found[id] = { ...base(), id, seen: [] });
    o.seen.push({ ms, alt: altOf(v), az: azOf(v), value });
    return o;
  };
  for (let ms = t0; ms < rise; ms += step) {
    const B = bodies(ms), here = place(ms, spot.lat, spot.lon), sunAlt = altOf(here(B.Sun)), moon = lowerMoon(here(B.Moon)), moonAlt = altOf(moon);
    const lim = limit(sky, sunAlt, moonAlt, B.shine), fr = { shine: B.shine, ms, sunAlt, moonAlt, lim, cloud: cloud(ms), sum: 0, ids: [] };
    const veil = fr.cloud == null ? 1 : along([[20, 1], [60, .6], [90, .1], [100, .05]], fr.cloud);
    frames.push(fr);
    if (sunAlt > -3) continue;
    const add = (id, base, v, value) => { const w = value * along([[5, .45], [20, .8], [40, 1], [90, 1]], altOf(v)); note(id, base, ms, v, w * veil); fr.ids.push([id, w]); };
    const clear = [];
    if (moonAlt > 4 && B.elong > 9) {
      clear.push(['the Moon', moon, 'moon']);
      const flat = B.elong > 150;
      add('moon', () => ({ name: phaseName(B.elong, B.waxing), kind: 'moon', tool: 'eyes', line: `${Math.round(B.lit * 100)}% lit${flat ? ', and bright enough to hide faint stars' : ''}`, how: flat ? 'So bright that craters look washed out. The dark patches are old lava plains, big enough to see with bare eyes.' : 'Look along the line between light and dark. Shadows are longest there, so binoculars show craters.' }), moon, flat ? 2 : 3);
      if (B.shade > 0) add('eclipse', () => ({ name: 'Eclipse of the Moon', kind: 'event', tool: 'eyes', best: 9, line: 'The Moon passes through Earth\'s shadow', how: 'Safe to watch with bare eyes. A full eclipse turns the Moon copper red.' }), moon, 5 + 5 * Math.min(1, B.shade)), found.eclipse.seen[found.eclipse.seen.length - 1].shade = B.shade;
    }
    for (const n in PLANET_INFO) {
      const v = here(B[n]), alt = altOf(v), [value, low, tool, line, how] = PLANET_INFO[n], mag = B.mag[n];
      if (alt < low || mag > lim - dimming(alt)) continue;
      clear.push([n, v, n.toLowerCase()]);
      add(n.toLowerCase(), () => ({ name: n, kind: 'planet', tool, line, how, mag }), v, value * (n === 'Mars' ? clamp(1.35 - .3 * mag, .6, 1.5) : 1));
    }
    for (const [n, e] of stars) { const v = here(e), alt = altOf(v); if (alt > 10 && lim - dimming(alt) > (n[0] === 'K' ? 2.6 : 1.4)) clear.push([n, v]); }
    for (let i = 0; i < clear.length; i++) for (let j = i + 1; j < clear.length; j++) {
      const [a, va, ia] = clear[i], [b, vb, ib] = clear[j], gap = apart(va, vb), isMoon = i === 0 && ia === 'moon';
      if (!ia || gap > (isMoon ? 5 : 3)) continue;
      const mid = unit(va.map((x, k) => x + vb[k])), id = 'pair-' + ia + '-' + (ib || b.split(' ')[0].toLowerCase());
      add(id, () => ({ name: `${a[0].toUpperCase() + a.slice(1)} beside ${b}`, kind: 'event', tool: 'eyes', line: '', how: '', a, b }), mid, isMoon ? 3.4 : 4.6);
      const f = found[id]; f.gap = Math.min(f.gap ?? 99, gap);
    }
    for (const s of showers) {
      const off = Math.abs(((B.sunLon - s.peak + 540) % 360) - 180), v = here(s.v), alt = altOf(v);
      if (alt < 12 || sunAlt > -12 || off > 25) continue;
      const strength = s.rate * 10 ** (-s.fade * off), rate = strength * sin(alt) * 2.4 ** (Math.min(lim, 6.5) - 6.5);
      if (rate < 1.5 || strength < s.rate * .2) continue;
      const id = 'shower-' + s.name.toLowerCase().replace(' ', '-');
      add(id, () => ({ name: s.name + ' meteor shower', kind: 'event', tool: 'eyes', line: '', how: s.note, peak: s.peak }), v, clamp(rate / 3, 1.2, 8));
      const f = found[id]; f.seen[f.seen.length - 1].rate = rate; f.off = Math.min(f.off ?? 99, off);
    }
    for (const f of fixed) {
      const v = here(f.now), alt = altOf(v);
      if (alt < f.low || f.need > lim - dimming(alt) * .6) continue;
      add(f.id, () => ({ name: f.name, kind: 'star', tool: f.tool, line: f.line, how: f.how, con: f.con }), v, f.value);
    }
    /* the best few things count, and the rest add a little */
    fr.sum = fr.ids.map(x => x[1]).sort((a, b) => b - a).reduce((s, w, i) => s + w * .75 ** i, 0);
    fr.sum *= veil;
  }
  const ahead = frames.filter(f => f.ms >= from - step && f.sum > 0);
  /* sitting up past half eleven has to earn it */
  const evening = ahead.filter(f => f.ms <= late), pool = evening.length ? evening : ahead;
  let best = null;
  for (const f of pool) { const s = f.sum * (1 - (f.ms - pool[0].ms) / HOUR * .06); if (!best || s > best.s + .02) best = { ...f, s }; }
  /* most people are asleep at 4 am, so things you can see in the evening come first */
  const rank = i => i.score * (i.best.ms <= Math.max(late, from + 2 * HOUR) ? 1 : .5);
  const items = Object.values(found).map(o => {
    const deep = o.id === 'eclipse' && Math.max(...o.seen.map(x => x.shade)), left = o.seen.filter(x => x.ms >= from - step), eve = left.filter(x => x.ms <= late), use = eve.some(x => x.alt > Math.min(25, .6 * Math.max(...left.map(q => q.alt)))) ? eve : left;
    const wait = x => use.length ? .06 * (x.ms - use[0].ms) / HOUR : 0;
    /* an eclipse is best at its deepest, whatever the hour */
    const top = deep && left.length ? left.reduce((p, x) => x.shade > p.shade ? x : p) : (use.length ? use : o.seen).reduce((p, x) => !p || x.value * (x.rate ? 1 : 1 - .3 * wait(x)) > p.value * (p.rate ? 1 : 1 - .3 * wait(p)) + 1e-6 ? x : p, null);
    const spans = []; for (const x of o.seen) { const s = spans[spans.length - 1]; s && x.ms - s[1] <= step ? s[1] = x.ms : spans.push([x.ms, x.ms]); }
    const it = { ...o, best: top, spans: spans.map(([a, b]) => [a, Math.min(rise, b + step)]), gone: !left.length, score: top.value };
    if (it.gap != null) { it.line = `About ${it.gap < 1 ? 'half a finger' : it.gap < 2.5 ? 'a finger' : it.gap < 4 ? 'two fingers' : 'three fingers'} apart at arm's length`; it.how = it.a === 'the Moon' ? `The Moon moves past ${it.b} in a few hours, so look again later the same night and the gap will have changed.` : `${it.a} and ${it.b} only look close. One is far behind the other.`; }
    if (it.peak) { const r = top.rate; it.line = `About ${r < 10 ? Math.round(r) : Math.round(r / 5) * 5} an hour from here${it.off < .6 ? ', at its peak' : ''}`; it.how += ' They can appear anywhere, so lie back, look at the darkest part of the sky and give it half an hour.'; it.atPeak = it.off < .6; }
    if (it.id === 'eclipse') { it.line = deep >= 1 ? 'Total: the whole Moon goes into Earth\'s shadow' : 'Partial: Earth\'s shadow takes a bite out of the Moon'; }
    return it;
  }).sort((a, b) => a.gone - b.gone || rank(b) - rank(a));
  if (best) best.top = best.ids.sort((a, b) => b[1] - a[1]).map(([id]) => items.find(i => i.id === id));
  const last = frames[frames.length - 1], mid = frames[frames.length >> 1];
  return { day, set, rise, frames, items, best, from, moon: bodies(mid.ms) };
}
/* special nights after `day` */
function ahead(day, spot, sky, n = 60) {
  const out = [], moonGap = [];
  for (let i = 1; i <= n; i++) {
    const d = addDays(day, i), N = night(d, spot, sky, { step: 30 });
    for (const it of N.items) if (it.kind === 'event' && (it.gap == null || it.gap < 4) && (!it.peak || it.off < 1.2)) out.push({ day: d, n: i, id: it.id, name: it.name, line: it.line, best: it.best, rank: it.id === 'eclipse' ? 9 : it.peak ? it.score + 2 : it.score - it.gap * .3 });
    moonGap.push([N.moon.elong, d, i]);
  }
  /* the same meeting or shower can show on several nights: keep its best */
  const keep = {}; for (const e of out) { const k = e.id + (Math.floor(e.n / 15)); const near = Object.keys(keep).find(q => keep[q].id === e.id && Math.abs(keep[q].n - e.n) < 12) || k; if (!keep[near] || keep[near].rank < e.rank) keep[near] = e; }
  for (let i = 1; i < moonGap.length - 1; i++) if (moonGap[i][0] < moonGap[i - 1][0] && moonGap[i][0] <= moonGap[i + 1][0]) out.new = [...(out.new || []), { day: moonGap[i][1], n: moonGap[i][2], id: 'new-moon', name: 'No Moon all night', line: 'The darkest nights of the month, so the best time to get out of the city', rank: 5 }];
  return [...Object.values(keep).sort((a, b) => b.rank - a.rank).slice(0, 6), ...(out.new || [])].sort((a, b) => a.n - b.n);
}
return { RAD, MIN, HOUR, DAY, sin, cos, turn, clamp, along, unit, apart, equ, at, dayOf, addDays, tonight, clock, cent, drift, bodies, place, altOf, azOf, fromAltAz, lowerMoon, limit, dimming, wind, height, phaseName, night, ahead, CITIES, FIXED, NEAR_STARS };
})();
if (typeof module !== 'undefined') module.exports = Sky;
