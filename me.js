// Aryan, drawn from their photos: hair swept up with one loose strand, tortoiseshell glasses, an easy smile.
// Shirt, trousers and formal shoes by day. Hoodie, headphones and joggers by night.
const ME = (() => {
  const skin = '#c08259', shade = '#a2683f', hair = '#1d1518', shine = '#54413f', frame = '#38200f';
  const limb = (d, color, w) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const f = (d, color) => `<path d="${d}" fill="${color}"/>`;
  const dot = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const oval = (x, y, rx, ry, color) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>`;
  const lens = d => `<path d="${d}" fill="#fff" fill-opacity=".14" stroke="${frame}" stroke-width="4"/><path d="${d}" fill="none" stroke="#a0662c" stroke-width="2" stroke-dasharray="3 8 5 11"/>`;

  const face = f('M66 88h28v36q-14 12-28 0z', shade) + oval(46, 69, 7, 10, shade) + oval(114, 69, 7, 10, shade)
    + f('M48 48q0-28 32-28t32 28v23q0 17-12 27-9 8-20 8t-20-8q-12-10-12-27z', skin)
    + f('M46 66q-7-13-3-27-4-17 11-27 9-15 34-14 25 1 31 21 5 20-5 47l-4-2q2-13-6-23-13 0-22-10-8 9-22 9-8 8-9 26z', hair)
    + limb('M53 28q9-17 31-19M62 31q8-12 25-13 17 0 24 12M92 27q8 7 17 8', shine, 2.4) + limb('M84 30q5 9 1 20', hair, 2.8)
    + limb('M56 53q8-5 16-1M88 52q8-4 16 1', hair, 4.4)
    + dot(65, 66, 3.6, hair) + dot(95, 66, 3.6, hair) + dot(66.3, 64.6, 1.2, '#fff') + dot(96.3, 64.6, 1.2, '#fff')
    + lens('M51 61q0-4 5-4h16q6 0 6 6 0 14-13 14T51 61z') + lens('M109 61q0-4-5-4H88q-6 0-6 6 0 14 13 14t14-16z') + limb('M78 62q2-2 4 0M51 60l-5-1M109 60l5-1', frame, 3.8) + limb('M48 59.500h3M109 59.500h3', '#e0b260', 2)
    + limb('M79 70q-5 8 2 9', shade, 2.6) + f('M69 90q11 5 22 0-4 6-11 6t-11-6z', '#a9604e') + limb('M66 88q14 7 28 0', '#7f3d30', 2.4);

  const side = f('M72 88h26l2 36q-14 10-28 0z', shade)
    + f('M56 50q2-30 38-30 28 2 28 30l1 12 8 12q2 5-7 5v8q0 13-14 18-24 5-40-11-14-18-14-44z', skin) + oval(67, 71, 7, 10, shade)
    + f('M53 74q-9-15-5-32-4-20 11-30 11-14 36-12 26 3 29 24 0 11-7 16-14 1-25-9-8 9-20 11-1 10-4 18-8-1-9 14z', hair)
    + limb('M57 30q9-19 33-20M66 32q9-13 26-13 16 1 23 12M96 28q9 7 18 7', shine, 2.4) + limb('M100 30q8 8 5 19', hair, 2.8)
    + limb('M84 53q7-5 15-1M110 52q5-3 9 0', hair, 4.400) + dot(95, 66, 3.6, hair) + dot(114, 66, 3.4, hair)
    + lens('M80 61q0-4 5-4h14q6 0 6 6 0 14-12 14T80 61z') + lens('M110 62q0-5 4-5h4q5 0 5 5 0 14-6 14t-7-14z') + limb('M105 63h5M80 61l-13 2', frame, 3.6)
    + f('M95 91q11 4 20-2-2 7-10 7-7 0-10-5z', '#a9604e') + limb('M93 88q12 6 25-1', '#7f3d30', 2.4);

  const DAY = {
    top: '#bfd6ee', arm: '#a5c1e0', far: '#8dadd0', legs: '#39405a', back: '#2b3147', bare: true,
    shoe: d => f(d, '#5b2d18'),
    body: f('M44 138q2-17 21-21l15-5 15 5q19 4 21 21l-4 86H48z', '#bfd6ee') + limb('M80 130v90', '#8dadd0', 2) + [146, 166, 186, 206].map(y => dot(84, y, 1.8, '#fff')).join('') + limb('M93 156h12v11q-6 5-12 0z', '#8dadd0', 2)
      + f('M70 114l10 18 10-18z', shade) + f('M64 111l16 20-12 10-9-21zM96 111L80 131l12 10 9-21z', '#dfeaf7') + f('M48 217h64v10H48z', '#5b2d18') + f('M75 217h10v10H75z', '#e0b260'),
    flank: f('M54 140q2-20 26-24h14q20 4 21 24l-6 82H58z', '#bfd6ee') + limb('M106 134l-2 84', '#8dadd0', 2) + f('M98 114l8 14 3-12z', shade) + f('M82 112l22 17-10 11-16-17z', '#dfeaf7') + f('M58 216h52v10H57z', '#5b2d18'),
    behind: '', phones: '', sidephones: '', cuffs: '', sidecuffs: '',
  };
  const NIGHT = {
    top: '#e6d7ba', arm: '#d3c2a0', far: '#bba985', legs: '#585a70', back: '#46485c',
    shoe: d => f(d, '#f4f1ea'),
    behind: oval(80, 116, 35, 17, '#bba985'),
    body: f('M41 140q2-19 23-23 16 11 32 0 21 4 23 23l-3 84q-36 8-72 0z', '#e6d7ba') + f('M58 118q22 26 44 0l5 6q-26 32-54 0z', '#d3c2a0') + limb('M70 136v24M90 136v20', '#fff8e8', 3) + f('M58 184h44l8 30H50z', '#d3c2a0') + f('M44 218q36 7 72 0v11q-36 8-72 0z', '#bba985'),
    flank: f('M52 142q2-22 26-26h16q21 5 22 26l-2 82H54z', '#e6d7ba') + oval(66, 123, 20, 14, '#bba985') + limb('M104 132l2 24', '#fff8e8', 3) + f('M84 186h26l5 28H80z', '#d3c2a0') + f('M53 216h63v11H53z', '#bba985'),
    phones: limb('M57 118Q50 98 64 95M103 118q7-20-7-23', '#2a1d24', 5) + '<g fill="#e8553d"><rect x="47" y="107" width="17" height="26" rx="8" transform="rotate(-14 55 120)"/><rect x="96" y="107" width="17" height="26" rx="8" transform="rotate(14 105 120)"/></g><g fill="#2a1d24"><rect x="61" y="110" width="6" height="20" rx="3" transform="rotate(-14 64 120)"/><rect x="93" y="110" width="6" height="20" rx="3" transform="rotate(14 96 120)"/></g>',
    sidephones: limb('M66 100Q72 112 82 118', '#2a1d24', 5) + '<rect x="78" y="106" width="20" height="26" rx="9" fill="#e8553d" transform="rotate(-24 88 119)"/><circle cx="88" cy="119" r="5" fill="#2a1d24"/>',
    cuffs: limb('M57 317h15M88 317h15', '#38394b', 11), sidecuffs: limb('M46 311l12 5M113 266l14 2', '#38394b', 10),
  };

  const look = w => {
    const lower = d => w.bare ? limb(d, skin, 14) : limb(d, w.arm, 21);
    const legs = limb('M67 218L65 318', w.legs, 26) + limb('M93 218L95 318', w.legs, 26) + limb('M80 236v76', w.back, 3) + w.cuffs + w.shoe('M44 340q0-15 15-15h19v15zM116 340q0-15-15-15H82v15z') + limb('M44 340h34M82 340h34', '#1a1014', 3);
    const pocket = limb('M108 142L121 186L107 214', w.arm, 23);
    const climb = (extra = '') => limb('M98 140L114 176', w.far, 22) + (w.bare ? limb('M116 177L144 164', skin, 14) : limb('M114 176L138 166', w.far, 21)) + dot(150, 161, 10, skin) + extra
      + limb('M80 216L74 268L50 314', w.back, 27) + limb('M88 214L128 236L120 268', w.legs, 27) + w.sidecuffs + w.shoe('M28 340q-1-17 14-17l20 2q11 3 13 15zM106 291v-15h28q17 3 18 15z') + limb('M28 340h47M106 291h46', '#1a1014', 3)
      + w.flank + lower('M58 184L66 206') + limb('M73 142L57 182', w.arm, 23) + dot(69, 217, 10, skin) + side + w.sidephones;
    return {
      hello: `<g class="wave">${limb('M52 142L24 176', w.arm, 23)}${w.bare ? limb('M23 174L13 126', skin, 14) + limb('M25 176L23 168', w.arm, 23) : limb('M24 176L13 130', w.arm, 22)}<path d="M2 108l-6-15M8 104l-3-19M15 104l3-19M21 110l9-13" stroke="${skin}" stroke-width="6.5" stroke-linecap="round"/>${dot(12, 109, 12, skin)}</g>${legs}${w.behind}${w.body}${pocket}${face}${w.phones}`,
      climb: climb(),
      coffee: climb('<g transform="translate(142 170)"><path d="M0-34h28v26q0 6-6 6H6q-6 0-6-6zM28-28h5q8 0 8 8t-8 8h-5" fill="#f4ead2"/><path d="M28-23h4q3 0 3 3t-3 3h-4z" fill="#4a1d14"/><path d="M3-34h22v4H3z" fill="#4a2a18"/><path class="steam" d="M9-42q-6-7 0-13t0-12M19-42q-6-7 0-13t0-12" fill="none" stroke="#fff9" stroke-width="3" stroke-linecap="round"/></g>' + limb('M146 164l12 2', skin, 12)),
      // At the desk, from behind, headphones on
      back: limb('M50 142L22 176L46 200', w.arm, 23) + limb('M110 142L138 176L114 200', w.arm, 23) + f('M66 84h28v36H66z', shade) + oval(46, 69, 6, 10, skin) + oval(114, 69, 6, 10, skin)
        + f('M46 72q-7-19-3-33-4-17 11-27 9-15 34-14 25 1 31 21 5 20-5 53-2 15-16 21-18 6-36 0-14-7-16-21z', hair) + limb('M54 30q9-17 30-20M58 44q14-20 40-18M62 60q16-12 40-10M70 82q12 5 26 0', shine, 2.4)
        + f('M41 140q2-19 23-23h32q21 4 23 23l-3 92q-36 8-72 0z', w.top) + f('M52 122q28-18 56 0 4 30-28 36-32-6-28-36z', w.far) + f('M62 124q18-10 36 0 0 18-18 22-18-4-18-22z', w.arm)
        + limb('M42 62Q42-10 80-10T118 62', '#2a1d24', 6) + '<rect x="33" y="54" width="15" height="32" rx="7" fill="#e8553d"/><rect x="112" y="54" width="15" height="32" rx="7" fill="#e8553d"/>',
      // The throwing arm turns at the shoulder
      yard: `${legs}${lower('M39 186L45 212')}${limb('M52 142L38 184', w.arm, 23)}${dot(46, 221, 10, skin)}${w.behind}${w.body}${face}${w.phones}<g class="arm">${lower('M121 186L117 212')}${dot(117, 221, 10, skin)}${limb('M108 142L122 184', w.arm, 23)}</g>`,
      // Beside Toby in the Community garden
      small: legs + limb('M52 142L37 184', w.arm, 23) + lower('M37 184L42 212') + dot(43, 221, 10, skin) + w.behind + w.body + pocket + face + w.phones,
    };
  };
  return { day: look(DAY), night: look(NIGHT) };
})();
