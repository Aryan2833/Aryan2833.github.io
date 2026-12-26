// Aryan's room and the car outside. By day the chair is empty; at night they're at the desk.
const CAR = `<ellipse cx="212" cy="126" rx="196" ry="6" fill="#0004"/>
  <path d="M12 92q-4-24 14-32l74-10q34-28 84-32h52q44 2 82 32l66 11q24 5 24 27v14q0 8-10 8H24q-10 0-12-8z" fill="#1f62b5"/><path d="M12 92h396v10q0 8-10 8H24q-10 0-12-8z" fill="#174b8c"/><path d="M26 66q170-18 354-2" fill="none" stroke="#6fa6e8" stroke-width="3" stroke-linecap="round"/>
  <path d="M212 26h26q32 3 58 25h-84zM204 26v25h-74l-10-3q30-20 60-22z" fill="#17202c"/><path d="M212 26h22l-14 25h-8zM182 26h12l-18 25h-14z" fill="#ffffff1f"/><path d="M208 52v52M302 54q8 20 2 46M124 54q-4 12 8 26" fill="none" stroke="#123d75" stroke-width="2"/><path d="M222 64h18M140 64h18" stroke="#123d75" stroke-width="4" stroke-linecap="round"/><path d="M288 46q14-3 14 7h-14z" fill="#174b8c"/>
  <path d="M376 66l22 5q5 5 5 11l-24-5z" fill="#eaf4ff"/><path d="M14 68l22-3-2 11-21 3z" fill="#e2403a"/><path d="M392 88h16v12h-18z" fill="#10141b"/>
  ${[86, 330].map(x => `<path d="M${x - 35} 110a35 35 0 0 1 70 0z" fill="#0d1118"/><circle cx="${x}" cy="102" r="27" fill="#15161a"/><circle cx="${x}" cy="102" r="20" fill="#8f98a6"/><g stroke="#e6ebf2" stroke-width="3.4" stroke-linecap="round">${[0, 72, 144, 216, 288].map(a => `<path d="M${x - 2} 98l-4-14M${x + 2} 98l4-14" transform="rotate(${a} ${x} 102)"/>`).join('')}</g><circle cx="${x}" cy="102" r="4.500" fill="#174b8c"/>`).join('')}
  <g class="dusk"><circle cx="394" cy="76" r="40" fill="url(#lamp)"/><path d="M378 67l20 5q4 4 4 9l-22-4z" fill="#fff6d0"/></g>`;

const MUG = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0-22h22v18q0 4-4 4H4q-4 0-4-4zM22-18h5q5 0 5 5t-5 5h-5" fill="#f4ead2" stroke="#f4ead2"/><path d="M24-15h3q2 0 2 2t-2 2h-3z" fill="#5a4632"/><path d="M2-22h18v3H2z" fill="#4a2a18"/><g class="steam"><path d="M7-28q-5-6 0-11t0-10M15-28q-5-6 0-11t0-10" fill="none" stroke="#fff9" stroke-width="2.500" stroke-linecap="round"/></g></g>`;

// The room: hanging shelf with a light strip, two monitors, a Mac, coffee
const ROOM = (day, glow) => {
  const r = (x, y, w, h, f, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
  const spine = [['#d8a23c', 40], ['#2f6b7a', 46], ['#e8553d', 38], ['#f4ead2', 44], ['#4f8f5c', 41], ['#7a4a6a', 47], ['#e39a2c', 36]];
  const screen = (x, body) => r(x, 188, 176, 108, '#0b0c10', 'rx="6"') + r(x + 5, 193, 166, 96, '#121722') + body + r(x + 80, 296, 16, 24, '#3a3b42') + r(x + 56, 318, 64, 6, '#3a3b42');
  const flow = ['M176 214h34v18h-34z', 'M234 214h34v18h-34z', 'M234 250h34v18h-34z', 'M176 250h34v18h-34z'];
  return `<ellipse cx="330" cy="444" rx="280" ry="18" fill="#0002"/>
    ${r(20, 146, 100, 146, '#5a2c1c')}<path d="M28 154h84v130H28z" fill="${day ? '#9fd6ef' : '#14203a'}"/>${day ? '<circle cx="84" cy="188" r="15" fill="#ffe58a"/><path d="M28 254q30-20 84 0v30H28z" fill="#6fa35a"/>' : '<circle cx="82" cy="186" r="13" fill="#f4ecd4"/><circle cx="88" cy="182" r="12" fill="#14203a"/><path d="M42 176h2v2h-2zM56 206h2v2h-2zM98 224h2v2h-2zM46 232h2v2h-2z" fill="#fff"/><path d="M28 260q30-16 84 0v24H28z" fill="#1d3a34"/>'}
    ${[...Array(5).keys()].map(i => r(28 + i * 7, 154, 4, 130, '#8f4d2c')).join('')}
    <path d="M186 0v118M560 0v118" stroke="#2a1416" stroke-width="3"/>${r(166, 116, 414, 12, '#8a5530')}
    <path d="M172 130h402l26 62H146z" fill="${glow}" opacity="${day ? .16 : .34}"/>${r(172, 128, 402, 4, glow)}
    ${spine.map(([f, h], i) => r(204 + i * 15, 116 - h, 13, h, f) + r(204 + i * 15, 116 - h + 7, 13, 3, '#0003')).join('')}<path d="M314 116l12-40 12 4-11 36z" fill="#b8352a"/>
    ${r(366, 62, 48, 54, '#2a1416')}${r(371, 67, 38, 44, '#a9d8c8')}<g transform="translate(369 70) scale(.2)">${TOBY}</g>
    <circle cx="452" cy="96" r="17" fill="#d99a4e"/><ellipse cx="452" cy="96" rx="28" ry="6" fill="none" stroke="#f1d9a8" stroke-width="4" transform="rotate(-16 452 96)"/>${r(446, 112, 12, 4, '#2a1416')}
    <path d="M506 116l-4-24h32l-4 24z" fill="#c4bdaf"/><path d="M518 92q-22-8-24-34 24 8 24 34 2-32 26-38 2 26-26 38" fill="#4f9450"/>
    ${screen(148, flow.map((d, i) => `<path d="${d}" fill="${['#e8553d', '#f3b43f', '#8fb867', '#3f8f9c'][i]}"/>`).join('') + '<path d="M210 223h22M251 232v16M234 259h-22" stroke="#eceef2" stroke-width="2.500"/><path d="M280 214h30M280 226h22M280 250h30M280 262h18" stroke="#4a5264" stroke-width="4"/>')}
    ${screen(336, [[0, 40, '#5cc3d4'], [12, 60, '#f3b43f'], [12, 34, '#eceef2'], [24, 70, '#8fb867'], [24, 46, '#ff7a5e'], [12, 28, '#5cc3d4'], [0, 18, '#eceef2']].map(([a, w, f], i) => r(352 + a, 204 + i * 11, w, 4.5, f)).join('') + [18, 34, 26, 48, 58].map((h, i) => r(446 + i * 11, 276 - h, 7, h, '#3f8f9c')).join(''))}
    <path d="M530 262h74l-6 56h-74z" fill="#c9ccd4"/><path d="M535 267h64l-5 46h-64z" fill="#1a2030"/><path d="M546 284h34M545 294h24" stroke="#8fb867" stroke-width="3"/><path d="M508 318h88l8 6H500z" fill="#e3e5ea"/>
    ${MUG(108, 324)}${r(250, 318, 104, 6, '#e3e5ea', 'rx="2"')}${r(40, 324, 580, 12, '#8a5530')}${r(40, 324, 580, 3, '#b07a4c')}${r(60, 336, 12, 106, '#2a1416')}${r(588, 336, 12, 106, '#2a1416')}
    ${day ? `<g transform="translate(60 0)">${CHAIR}</g>` : `<g transform="translate(182 146) scale(1.17)">${ME.night.back}</g><g transform="translate(0 6)">${CHAIR}</g>`}`;
};
// Seen from behind, pulled up to the desk
const CHAIR = `<path d="M310 398v26M310 424l-44 14M310 424l44 14M310 424v18" stroke="#17171b" stroke-width="8" stroke-linecap="round"/><path d="M258 384h104q8 0 6 10t-12 10h-92q-10 0-12-10t6-10z" fill="#24242a"/><path d="M260 318q50-14 100 0l-6 70q-44 10-88 0z" fill="#33333b"/><path d="M270 328q40-9 80 0M269 342q41-9 82 0M270 356q40-8 80 0M271 370q39-7 78 0" fill="none" stroke="#4d4d58" stroke-width="3"/>`;
