// The riverfront scene, drawn by code. No image files.
const Scenes = (() => {
  const PX = 3;
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const fit = c => {
    const d = Math.min(2, devicePixelRatio || 1), w = Math.ceil(c.clientWidth / PX), h = Math.ceil(c.clientHeight / PX);
    c.width = w * PX * d; c.height = h * PX * d;
    const g = c.getContext('2d'); g.setTransform(PX * d, 0, 0, PX * d, 0, 0);
    return [g, w, h];
  };
  const R = (g, col, x, y, w, h) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const disc = (g, col, x, y, r) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const sky = (g, w, h, stops) => {
    const grd = g.createLinearGradient(0, 0, 0, h);
    stops.forEach(([p, c]) => grd.addColorStop(p, c));
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
  };
  const river = { trees: [], smoking: 3 };
  function drawRiver(c) {
    const [g, w, h] = fit(c), wide = w > 240, n = 1 - river.smoking / 3, r = rng(11);
    const mix = (a, b, k = n) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - k) + parseInt(b.substr(i, 2), 16) * k).toString(16).padStart(2, '0')).join('');
    sky(g, w, h, [[0, mix('#eab56c', '#7cc6ea')], [.7, mix('#f7d596', '#dff1ee')], [1, mix('#f7d596', '#dff1ee')]]);
    const sx = wide ? w * .78 : w - 20, hy = h * (wide ? .64 : .73);
    const sy = wide ? h * .2 : 15;
    disc(g, '#ffffff30', sx, sy, wide ? 30 : 14); disc(g, mix('#fff0c4', '#fff7d0'), sx, sy, wide ? 21 : 10);
    // old city: low blocks, water tanks, a pair of minarets and a dome
    const block = (col, sh, k, s) => { for (let x = -4; x < w;) { const bw = 10 + r() * 16, bh = (8 + r() * 22) * s; R(g, col, x, hy - bh, bw, bh + 1); R(g, sh, x, hy - bh, 3, bh + 1); if (r() > .6) R(g, col, x + bw * .5, hy - bh - 4, 5, 4); if (k) for (let y = hy - bh + 4; y < hy - 3; y += 6) for (let q = x + 5; q < x + bw - 2; q += 5) R(g, sh, q, y, 2, 3); x += bw + r() * 3; } };
    block(mix('#d9a566', '#a9b8bd'), mix('#cd9858', '#98a9b0'), 0, 1.6);
    // factory chimneys: reported ones stop smoking
    (wide ? [.47, .585, .93] : [.07, .2, .93]).forEach((q, i) => {
      const x = q * w, top = hy - (wide ? 74 : 58) + i * 7;
      if (i >= 3 - river.smoking) for (let k = 0; k < 7; k++) disc(g, `rgba(92,74,66,${.5 - k * .06})`, x + 4 + k * 5 + r() * 3, top - 4 - k * 4, 4 + k * 1.5);
      R(g, mix('#a8693c', '#b9765a'), x, top, 8, hy - top); R(g, mix('#8c5430', '#9c5f48'), x, top, 3, hy - top); R(g, '#f3dcc0', x, top + 5, 8, 3); R(g, '#f3dcc0', x, top + 12, 8, 3);
    });
    const mq = wide ? w * .7 : w * .56, mc = mix('#b8783f', '#c98a54'), md = mix('#9a602f', '#a26a3c');
    R(g, mc, mq - 24, hy - 26, 48, 27); R(g, md, mq - 24, hy - 26, 9, 27);
    for (const d of [-15, 0, 15]) { disc(g, mc, mq + d, hy - 27, d ? 6 : 9); g.fillStyle = md; g.beginPath(); g.arc(mq + d, hy - 8, 4, Math.PI, 0); g.fill(); R(g, md, mq + d - 4, hy - 8, 8, 9); }
    for (const d of [-32, 26]) { R(g, mc, mq + d, hy - 62, 6, 63); R(g, md, mq + d, hy - 62, 2, 63); for (const y of [62, 44, 26]) R(g, md, mq + d - 2, hy - y, 10, 2); g.fillStyle = mc; g.beginPath(); g.moveTo(mq + d - 1, hy - 62); g.lineTo(mq + d + 3, hy - 72); g.lineTo(mq + d + 7, hy - 62); g.fill(); }
    block(mix('#c58a4c', '#d9b48a'), mix('#a97138', '#b38d65'), 1, .75);
    // river
    const by = h * (wide ? .82 : .87);
    R(g, mix('#a98a58', '#3f97b0'), 0, hy, w, by - hy);
    for (let i = 0; i < 60; i++) R(g, mix('#c9a870', '#8accd8'), r() * w, hy + 3 + r() * (by - hy), 6 + r() * 14, 1);
    // Ellis Bridge: steel bowstring arches on piers
    const dk = hy + (by - hy) * .42, sp = wide ? 74 : 52, ar = mix('#5a3d28', '#4b4a52');
    for (let x = -10; x < w; x += sp) {
      g.strokeStyle = ar; g.lineWidth = 2; g.beginPath(); g.moveTo(x, dk); g.quadraticCurveTo(x + sp / 2, dk - 34, x + sp, dk); g.stroke();
      for (let k = 1; k < 7; k++) { const t = k / 7; R(g, ar, x + sp * t, dk - 68 * t * (1 - t), 1, 68 * t * (1 - t)); }
      R(g, mix('#8a6844', '#8f8a86'), x - 3, dk, 6, (by - dk) * .7);
    }
    R(g, ar, 0, dk, w, 4);
    // haze sits over the city until the chimneys stop
    const hz = g.createLinearGradient(0, h * .3, 0, hy); hz.addColorStop(0, 'rgba(236,178,100,0)'); hz.addColorStop(1, `rgba(236,178,100,${.5 * (1 - n)})`);
    g.fillStyle = hz; g.fillRect(0, h * .3, w, by - h * .3);
    const m = Math.min(1, river.trees.length / 24); // the bank greens as trees go in
    R(g, mix('#a36e3a', '#5d9a4c', m), 0, by, w, h - by); R(g, mix('#c48d50', '#8cc06a', m), 0, by, w, 3);
    for (let i = 0; i < w / 5; i++) R(g, mix('#87592c', '#417c3b', m), r() * w, by + 6 + r() * (h - by), 3, 1);
    river.by = by; river.w = w; river.h = h;
    [...river.trees].sort((a, b) => a[1] - b[1]).forEach(([fx, fy, s, k]) => {
      const x = fx * w, y = by + fy * (h - by) * .85 + 4, z = s * 11;
      g.fillStyle = '#00000030'; g.beginPath(); g.ellipse(x + 3, y, z, 2.5, 0, 0, 7); g.fill();
      R(g, '#5b3a20', x - 1, y - z * 1.6, 3, z * 1.6);
      const [a, b, d] = k ? ['#2f7a3c', '#61ad55', '#1c5730'] : ['#3c7d2f', '#86b848', '#265a24'];
      disc(g, d, x - z * .4, y - z * 1.7, z * .75); disc(g, a, x + z * .35, y - z * 1.8, z * .75); disc(g, a, x, y - z * 2.3, z * .75); disc(g, b, x + z * .3, y - z * 2.45, z * .4);
    });
  }

  const c = document.getElementById('river'), paint = () => c.clientWidth && drawRiver(c);
  const sizes = new ResizeObserver(paint);
  sizes.observe(c);
  return { PX, river, paint };
})();
