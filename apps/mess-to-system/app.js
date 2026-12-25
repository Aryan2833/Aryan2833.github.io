// The page: draws the state, takes edits and answers. The reading of the text is in core.js.
{
const { parse, questions, notes, asText, asMermaid, KINDS } = Mess;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const KEY = 'mess-to-system';
let st = null, past = [], editing = 0, at = '', drawTimer = 0;

// ---------- State ----------
const fresh = (name, mess) => { const { steps, left } = parse(mess); return { name, mess, steps, left, next: steps.length + 1 }; };
const good = s => s && typeof s.mess === 'string' && typeof s.name === 'string' && Array.isArray(s.left) && Array.isArray(s.steps) && s.steps.every(x => x && x.id && typeof x.text === 'string' && x.flags && x.ans);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* private window: the page still works */ } window.claude?.hot?.snapshot?.(() => st); };
const change = fn => { past.push(JSON.stringify(st)); if (past.length > 60) past.shift(); fn(); save(); render(); };
const step = id => st.steps.find(s => s.id === id);
const owners = () => [...new Set(st.steps.map(s => s.owner).filter(Boolean))];
const colour = o => o ? `var(--c${owners().indexOf(o) % 7})` : 'var(--none)';
const say = t => { $('say').textContent = t; };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// ---------- Draw ----------
function render() {
  const qs = questions(st.steps), open = qs.filter(q => !q.done && !q.skipped);
  if (!qs.some(q => q.key === at)) at = (open[0] || qs[0] || {}).key || '';
  const now = qs.find(q => q.key === at), people = owners();
  $('undo').disabled = !past.length;
  if ($('name').value !== st.name) $('name').value = st.name;
  $('people').innerHTML = people.map(p => `<option value="${esc(p)}">`).join('');
  const undecided = st.steps.filter(s => !s.owner).length;
  $('count').textContent = st.steps.length ? `${plural(st.steps.length, 'step')}, ${people.length === 1 ? '1 person or team' : people.length + ' people or teams'}${undecided ? `, ${undecided} with no owner` : ''}` : '';
  $('steps').innerHTML = st.steps.length ? st.steps.map((s, i) => {
    const mine = open.filter(q => q.step === s);
    return `<li data-id="${s.id}" class="${s.owner ? '' : 'none '}${now && now.step === s && open.length ? 'now' : ''}" style="--c:${colour(s.owner)}">` + (editing === s.id ? form(s, i) : `
      ${s.cond ? `<div class="cond">${esc(s.cond)}</div>` : ''}
      <div class="what">${i + 1}. ${esc(s.text)}</div>
      <div class="meta"><span class="who">${esc(s.owner || 'No owner yet')}</span>${s.by ? `<span class="by">${esc(s.by)}</span>` : ''}${s.tool ? `<span>${esc(s.tool)}</span>` : ''}${mine.length ? `<button class="q" data-do="ask" data-key="${mine[0].key}">${plural(mine.length, 'question')}</button>` : ''}</div>
      ${notes(s).length ? `<ul class="notes">${notes(s).map(n => `<li><b>${esc(n.tag)}:</b> ${esc(n.a)}</li>`).join('')}</ul>` : ''}
      <div class="do"><button data-do="edit" aria-label="Edit step ${i + 1}">Edit</button></div>`) + '</li>';
  }).join('') : '<li class="empty" style="--gut:0px">No steps yet. Describe the mess and press “Sort it out”, or add steps yourself.</li>';
  $('left').innerHTML = st.left.length ? `<details ${$('left').querySelector('details')?.open ? 'open' : ''}><summary>${plural(st.left.length, 'sentence')} not drawn as a step</summary><ul>${st.left.map((l, i) =>
    `<li><span>${esc(l.text)}${l.used ? '<br><span class="small">Used for a question</span>' : ''}</span><button class="plain" data-use="${i}">Make it a step</button></li>`).join('')}</ul></details>` : '';
  renderAsk(qs, open, now);
  renderOut();
  lines();
}

const form = (s, i) => `<form class="edit" id="editform">
  <div class="full"><label for="e-text">Step</label><input id="e-text" value="${esc(s.text)}" maxlength="200" required></div>
  <div><label for="e-owner">Who does it</label><input id="e-owner" value="${esc(s.owner)}" list="people" maxlength="40" autocomplete="off"></div>
  <div><label for="e-by">When</label><input id="e-by" value="${esc(s.by)}" maxlength="60" placeholder="By 6 pm"></div>
  <div class="full"><label for="e-cond">Only if (leave empty if always)</label><input id="e-cond" value="${esc(s.cond)}" maxlength="140"></div>
  ${s.owner && st.steps.filter(x => x.owner === s.owner).length > 1 ? `<label class="check full"><input type="checkbox" id="e-all"> If I change the name, change ${esc(s.owner)} on every step</label>` : ''}
  <div class="row full"><button class="go">Save</button><button type="button" class="plain" data-do="up" ${i ? '' : 'disabled'}>Move up</button><button type="button" class="plain" data-do="down" ${i < st.steps.length - 1 ? '' : 'disabled'}>Move down</button><button type="button" class="plain" data-do="after">Add a step below</button><button type="button" class="plain" data-do="delete">Delete</button><button type="button" class="plain" data-do="cancel">Cancel</button></div></form>`;

function renderAsk(qs, open, now) {
  const box = $('ask');
  box.hidden = !qs.length;
  if (!now) return;
  const n = qs.indexOf(now), s = now.step, k = KINDS[now.kind], done = qs.filter(q => q.done).length;
  const why = { nobody: s.flags.nobody }[now.kind === 'owner' ? 'nobody' : ''] || (['backup', 'confirm', 'noElse', 'owner'].includes(now.kind) || s.flags[now.kind] === 'end' ? '' : s.flags[now.kind]);
  const picks = now.kind === 'owner' ? owners().filter(o => !/^(customers?|clients?)$/i.test(o)).slice(0, 6) : k.people ? owners().filter(o => o !== s.owner && !/^(customers?|clients?)$/i.test(o)).slice(0, 5) : k.picks || [];
  const value = k.field ? s[k.field] : s.ans[now.kind]?.a || '';
  box.innerHTML = `<div class="top"><button data-ask="prev" aria-label="Previous question">‹</button><span>${open.length ? `Question ${n + 1} of ${qs.length}, ${done} settled` : done === qs.length ? `All ${qs.length} questions settled` : `${done} settled, ${qs.length - done} skipped`}</span><button data-ask="next" aria-label="Next question">›</button></div>
    <div class="bar"><i style="width:${done / qs.length * 100}%"></i></div>
    <p class="why">Step ${st.steps.indexOf(s) + 1}: ${esc(s.owner ? s.owner + ', ' + s.text[0].toLowerCase() + s.text.slice(1) : s.text)}</p>
    <h3>${esc(k.ask(s))}</h3>
    ${why && typeof why === 'string' ? `<p class="why">You wrote: “${esc(why)}”</p>` : ''}
    ${picks.length ? `<div class="picks">${picks.map(p => `<button data-pick="${esc(p)}" aria-pressed="${p === value}">${esc(p)}</button>`).join('')}</div>` : ''}
    <form id="askform"><input id="answer" aria-label="Your own answer" placeholder="${now.kind === 'owner' ? 'Or type a name' : 'Or write your own'}" value="${esc(value)}" maxlength="140" autocomplete="off"><button class="go">Save</button></form>
    ${now.done || now.skipped ? '' : '<div><button class="plain" data-ask="skip">Skip</button></div>'}`;
}

function renderOut() {
  const w = $('what'), was = w.value;
  w.innerHTML = '<option value="all">The whole process</option>' + owners().map(o => `<option value="p:${esc(o)}">Only ${esc(o)}’s part</option>`).join('') + '<option value="mermaid">Flowchart code (Mermaid)</option>';
  w.value = was; if (w.selectedIndex < 0) w.value = 'all';
  fillOut();
}
function fillOut() {
  const v = $('what').value, name = st.name.trim() || 'My process';
  $('out').value = !st.steps.length ? '' : v === 'mermaid' ? asMermaid(st.steps) : asText(name, st.steps, v.startsWith('p:') ? v.slice(2) : '');
  $('mermaidnote').hidden = v !== 'mermaid'; $('copy').disabled = !st.steps.length; $('copied').textContent = '';
}

// One line per person. The thick line is the work moving from hand to hand.
function lines() {
  const map = $('map'), svg = $('lines'), rows = [...$('steps').querySelectorAll('li[data-id]')], people = owners(), lanes = st.steps.some(s => !s.owner) ? [...people, ''] : people;
  const W = map.clientWidth, gap = Math.max(9, Math.min(30, (W * (W < 520 ? .24 : .3)) / Math.max(lanes.length, 1))), gut = Math.round(gap * lanes.length + 16);
  map.style.setProperty('--gut', gut + 'px'); $('add').style.setProperty('--gut', st.steps.length ? gut + 'px' : '0px');
  if (!rows.length) { svg.innerHTML = ''; return; }
  const x = o => 12 + lanes.indexOf(o) * gap, r = Math.min(9, gap * .42);
  const pts = rows.map((li, i) => ({ x: x(st.steps[i].owner), y: li.offsetTop + 28, o: st.steps[i].owner })), end = pts.at(-1).y;
  let h = lanes.map(o => `<path d="M${x(o)} ${pts[0].y}V${end}" stroke="${colour(o)}" stroke-width="2" opacity=".28"/>`).join('');
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], dash = a.o ? '' : ' stroke-dasharray="2 9"';
    let d = `M${a.x} ${a.y}V${b.y}`;
    if (a.x !== b.x) { const s = Math.sign(b.x - a.x), c = Math.min(10, Math.abs(b.x - a.x) / 2), m = b.y - 28; d = `M${a.x} ${a.y}V${m - c}Q${a.x} ${m} ${a.x + s * c} ${m}H${b.x - s * c}Q${b.x} ${m} ${b.x} ${m + c}V${b.y}`; }
    h += `<path d="${d}" fill="none" stroke="${colour(a.o)}" stroke-width="${Math.min(7, gap * .4)}" stroke-linecap="round"${dash}/>`;
  }
  h += pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="var(--bg)" stroke="${colour(p.o)}" stroke-width="4"/>`).join('');
  svg.innerHTML = h;
}

// ---------- Actions ----------
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';
const show = el => { const b = el.getBoundingClientRect(); if (b.top < 0 || b.bottom > innerHeight) el.scrollIntoView({ block: 'nearest', behavior: calm() }); };
const go = d => { const qs = questions(st.steps), i = qs.findIndex(q => q.key === at); at = qs[(i + d + qs.length) % qs.length].key; };
const onward = () => { const qs = questions(st.steps), i = qs.findIndex(q => q.key === at); const n = [...qs.slice(i + 1), ...qs.slice(0, i + 1)].find(q => !q.done && !q.skipped); if (n) at = n.key; };
function answer(text) {
  const q = questions(st.steps).find(q => q.key === at), a = text.trim();
  if (!q || !a) return $('answer')?.focus();
  change(() => {
    const f = KINDS[q.kind].field;
    if (q.kind === 'owner') q.step.flags.owner = 1; // stays on the list as settled
    if (f) q.step[f] = f === 'owner' ? owners().find(o => o.toLowerCase() === a.toLowerCase()) || a : a;
    q.step.ans[q.kind] = { a };
    onward();
  });
  $('answer')?.focus({ preventScroll: true });
}
function sort(text, name) {
  const next = fresh(name, text);
  if (!next.steps.length) { say(text.trim() ? 'I couldn’t find any steps in that. Try short sentences that say who does what, such as “Ramesh notes the order”.' : 'Write a few sentences first.'); $('mess').focus(); return; }
  editing = 0; at = '';
  change(() => { st = next; });
  $('mess').value = text;
  const q = questions(st.steps).length;
  say(`Found ${plural(st.steps.length, 'step')}${q ? ` and ${plural(q, 'question')}` : ''}.`);
}
function stopEdit(id) { editing = 0; render(); $('steps').querySelector(`[data-id="${id}"] [data-do=edit]`)?.focus({ preventScroll: true }); }
function edit(id) { editing = id; render(); const f = $('editform'); if (f) { show(f); $('e-text').focus({ preventScroll: true }); $('e-text').select(); } }
function addAt(i, text = '') {
  const id = st.next;
  change(() => { st.steps.splice(i, 0, { id, text: text || 'New step', owner: '', by: '', cond: '', tool: '', flags: { owner: 1 }, ans: {}, src: '' }); st.next++; });
  edit(id);
}
// What is typed in an open editor is kept when the step is moved or another is added
function typed(s) {
  const f = $('editform'); if (!f) return;
  const old = s.owner, own = $('e-owner').value.trim(), nu = owners().find(o => o.toLowerCase() === own.toLowerCase() && o !== old) || own;
  s.text = $('e-text').value.trim() || s.text; s.by = $('e-by').value.trim(); s.cond = $('e-cond').value.trim();
  s.owner = nu;
  if ($('e-all')?.checked && nu && nu !== old) for (const x of st.steps) { if (x.owner === old) x.owner = nu; if (x.flags.confirm === old) x.flags.confirm = nu; }
}

$('samples').innerHTML = SAMPLES.map((s, i) => `<button data-i="${i}">${esc(s.name)}</button>`).join('');
$('samples').onclick = e => { const b = e.target.closest('button'); if (b) { const s = SAMPLES[b.dataset.i]; sort(s.text, s.name); } };
$('sort').onclick = () => {
  const text = $('mess').value, sample = SAMPLES.find(s => s.name === st.name);
  const before = st; sort(text, sample && sample.text !== text ? '' : st.name);
  if (st !== before && innerWidth < 960) $('ask').hidden ? $('name').scrollIntoView({ behavior: calm() }) : $('ask').scrollIntoView({ behavior: calm() });
};
$('clear').onclick = () => { editing = 0; change(() => { st = { name: '', mess: '', steps: [], left: [], next: 1 }; }); $('mess').value = ''; say(''); $('mess').focus(); };
$('mess').oninput = () => { st.mess = $('mess').value; save(); };
$('name').oninput = () => { st.name = $('name').value; save(); fillOut(); };
$('undo').onclick = () => { if (!past.length) return; st = JSON.parse(past.pop()); editing = 0; $('mess').value = st.mess; say(''); save(); render(); };
$('add').onclick = () => addAt(st.steps.length);
$('left').onclick = e => {
  const b = e.target.closest('[data-use]'); if (!b) return;
  const l = st.left[b.dataset.use], id = st.next;
  change(() => { st.left = st.left.filter(x => x !== l); st.steps.push({ id, text: l.text, owner: '', by: '', cond: '', tool: '', flags: { owner: 1 }, ans: {}, src: l.text }); st.next++; });
  edit(id);
};
$('steps').onclick = e => {
  const b = e.target.closest('[data-do]'); if (!b) return;
  const id = +b.closest('li').dataset.id, i = st.steps.findIndex(s => s.id === id), d = b.dataset.do;
  if (d === 'edit') edit(id);
  if (d === 'cancel') stopEdit(id);
  if (d === 'ask') { at = b.dataset.key; render(); show($('ask')); $('answer').focus({ preventScroll: true }); }
  if (d === 'delete') { editing = 0; change(() => { st.steps.splice(i, 1); }); $('undo').focus({ preventScroll: true }); }
  if (d === 'up' || d === 'down') { const j = i + (d === 'up' ? -1 : 1); change(() => { typed(st.steps[i]); st.steps.splice(j, 0, st.steps.splice(i, 1)[0]); }); show($('editform')); ($('editform').querySelector(`[data-do=${d}]:enabled`) || $('e-text')).focus({ preventScroll: true }); }
  if (d === 'after') {
    const nu = st.next;
    change(() => { typed(st.steps[i]); st.steps.splice(i + 1, 0, { id: nu, text: 'New step', owner: '', by: '', cond: '', tool: '', flags: { owner: 1 }, ans: {}, src: '' }); st.next++; });
    edit(nu);
  }
};
$('steps').onsubmit = e => { e.preventDefault(); const id = editing; editing = 0; change(() => typed(step(id))); stopEdit(id); };
$('steps').onkeydown = e => { if (e.key === 'Escape' && editing) stopEdit(editing); };
$('ask').onclick = e => {
  const p = e.target.closest('[data-pick]'), a = e.target.closest('[data-ask]')?.dataset.ask;
  if (p) return answer(p.dataset.pick);
  if (a === 'prev' || a === 'next') { go(a === 'next' ? 1 : -1); render(); $('ask').querySelector(`[data-ask=${a}]`).focus({ preventScroll: true }); }
  if (a === 'skip') { change(() => { const q = questions(st.steps).find(q => q.key === at); q.step.ans[q.kind] = { skip: true }; onward(); }); ($('ask').querySelector('[data-ask=skip]') || $('ask').querySelector('[data-ask=next]')).focus({ preventScroll: true }); }
};
$('ask').onsubmit = e => { e.preventDefault(); answer($('answer').value); };
$('what').onchange = fillOut;
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('out').value); $('copied').textContent = 'Copied.'; }
  catch { $('out').focus(); $('out').select(); $('copied').textContent = 'Your browser blocked copying. The text is selected, so copy it from there.'; }
};

// ---------- Header: five threads, tangled on the left, straight on the right ----------
$('threads').innerHTML = ['#d0104c', '#1557d6', '#0d7a3c', '#17161a', '#fff'].map((c, k) => {
  const p = [];
  for (let i = 0; i <= 300; i++) {
    const u = i / 300, x = u * 1500 - 30, t = u * 24 + k * 2.1, e = Math.max(0, Math.min(1, (u - .3) / .32)), m = 1 - e * e * (3 - 2 * e);
    p.push(`${(x + m * 62 * Math.sin(t * 1.7 + k)).toFixed(1)} ${((1 - m) * (55 + k * 30) + m * (115 + 88 * Math.sin(t * 1.13 + k * 1.3) * Math.cos(t * .37 + k))).toFixed(1)}`);
  }
  return `<path d="M${p.join('L')}" stroke="${c}"/>`;
}).join('');

const start = s => {
  let kept = s; if (!good(kept)) { try { kept = JSON.parse(localStorage.getItem(KEY)); } catch { kept = null; } }
  st = good(kept) ? kept : fresh(SAMPLES[0].name, SAMPLES[0].text);
  $('mess').value = st.mess; render();
};
if (window.claude?.hot?.ready) { start(null); window.claude.hot.ready(d => { if (good(d)) start(d); }); } else start(window.claude?.hot?.data);
const ro = new ResizeObserver(() => { cancelAnimationFrame(drawTimer); drawTimer = requestAnimationFrame(lines); });
ro.observe($('steps'));
}
