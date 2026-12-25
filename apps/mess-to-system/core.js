// Turns a rambling description into steps with owners, times, conditions and open questions.
// Plain rules, no AI and no network. parse(text) -> { steps, left }.
{
const words = s => s.trim().split(/\s+/);

// ---------- Vocabulary ----------
const VERBS = words(`accept add adjust answer allocate allot approve arrange ask assign attach bake book bring build buy calculate call cancel charge check
clean clear close collect compare compile complete confirm contact convert copy correct count create cut decide decorate deduct deliver deposit design discuss dispatch
distribute download draft drive edit email enter escalate estimate explain file fill finalise finalize find finish fix follow forward generate get give
handle hand help hire inform inspect install interview invoice issue join keep label leave list load log look mail maintain make mark match measure meet
message move negotiate note notify open order organise organize pack pass pay phone photograph pick place plan post prepare print process
produce purchase put quote raise read receive reconcile record refund register reject release remind remove repair replace reply report request
return review save scan schedule select sell send separate serve set settle share ship show sign sort stamp start stitch store submit supply take tally tell
test text track train transfer transport type unload update upload validate verify visit wash weigh whatsapp wrap write chase re-enter retype recheck
bill deal do ring drop install greet seat cook plate hang iron complain demand cross-check double-check tick key run hold tag request promise commit wait see export grade choose walk try fetch attend study cover divide mix pour stitch press fold load dictate describe suggest recommend apply enrol enroll hold monitor watch search browse click upload enquire inquire haggle bargain compile total tabulate circulate post rent lend borrow pull push switch turn lock unlock reset renew extend cancel postpone reschedule rate score solve handover trace courier swipe punch weld paint drill polish sweep mop iron pluck harvest sow water feed milk slice chop fry boil garnish refill restock`);
const IRREG = { see: 'saw seen', choose: 'chose chosen', feed: 'fed', lend: 'lent', bring: 'brought', build: 'built', buy: 'bought', cut: 'cut', drive: 'drove driven', find: 'found', get: 'got', give: 'gave given', keep: 'kept', leave: 'left', make: 'made', meet: 'met',
  pay: 'paid', put: 'put', read: 'read', sell: 'sold', send: 'sent', set: 'set', take: 'took taken', tell: 'told', write: 'wrote written', do: 'did done does', ring: 'rang rung', hang: 'hung', run: 'ran', hold: 'held', show: 'showed shown' };
const FORMS = new Map(); // inflected word -> { base, form }
const addForm = (w, base, form) => { if (!FORMS.has(w)) FORMS.set(w, { base, form }); };
const DOUBLES = words('cut get put set run ship stamp plan drop wrap tag quit log scan chat submit transfer cancel label enrol mop chop').filter(w => w !== 'stamp');
for (const v of VERBS) addForm(v, v, 'base');
for (const v of VERBS) {
  const e = v.endsWith('e'), y = /[^aeiou]y$/.test(v), stem = DOUBLES.includes(v) ? v + v.at(-1) : e ? v.slice(0, -1) : v;
  addForm(y ? v.slice(0, -1) + 'ies' : /(s|x|z|ch|sh|o)$/.test(v) ? v + 'es' : v + 's', v, 's');
  if (IRREG[v]) for (const w of IRREG[v].split(' ')) addForm(w, v, w === 'does' ? 's' : 'past');
  else addForm(y ? v.slice(0, -1) + 'ied' : stem + 'ed', v, 'past');
  addForm(stem + 'ing', v, 'ing');
}
const verb = w => FORMS.get(low(w)) || GUESS.get(low(w));
const GUESS = new Map(); // verbs worked out from the text being read
const guess = w => GUESS.set(w, { base: /ies$/.test(w) ? w.slice(0, -3) + 'y' : /(?:x|ch|sh|ss|zz|o)es$/.test(w) ? w.slice(0, -2) : w.slice(0, -1), form: 's' });
const low = w => (w || '').toLowerCase().replace(/[^a-z0-9'&-]/g, '');

const DET = new Set(words('the a an our my his her their one this that these those each every some any your its all'));
const PRON = new Set(words('he she they it we i you someone somebody nobody everyone everybody anyone anybody whoever'));
const ROLE = new Set(words(`accountant accounts admin agent assistant baker boss boy cashier chef cleaner clerk client committee contractor cook coordinator courier customer customers
dealer delivery designer director doctor driver employee employees engineer finance foreman founder girl guard guy head helper hr incharge in-charge intern
labour lady lawyer manager mechanic member members nurse office operator owner packer painter partner patient people person purchaser reception receptionist resident residents rider sales salesman salesperson
secretary security staff store storekeeper student supervisor supplier tailor teacher team technician tenant trainer treasurer uncle vendor waiter warehouse watchman worker workers`));
// "store", "head", "order" and so on can also be verbs or things, so position decides in subject()
const THING = new Set(words(`order orders bill bills invoice invoices stock goods material materials payment payments money form forms document documents paper papers file files sheet register diary
item items product products parcel parcels box boxes list lists report reports complaint complaints request requests quote quotation message messages email emails call calls data details machine part parts cake cakes salary
salaries payslip payslips attendance leave application id card cards uniform work job jobs everything things nothing something stuff process phone whatsapp excel deadline amount total cash cheque address date price prices size photo photos receipt receipts entry entries copy`));
const NOTNAME = new Set(words(`monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december
whatsapp excel tally gmail google word pdf email sms id aadhaar aadhar pan pf esi uan esic gst upi bank i ok otp cv sheet sheets drive zoho sap erp crm diwali hr`));
const FILLER = /^(?:so|basically|actually|and|or|then|now|ok|okay|well|first(?: of all)?|firstly|secondly|next|after (?:that|this|which)|finally|lastly|also|usually|normally|generally|mostly|later|later on|but|anyway|plus|meanwhile|in the end|at the end|like|honestly|typically|afterwards|once that is done|once done|from there|at that point|to start(?: with)?|here|in between|again)\b[\s,]*/i;
const ADV = new Set(words('also then usually normally always just manually often finally simply directly mostly generally later now first only either personally quickly carefully actually basically immediately himself herself themselves together separately both all still even'));
const MODAL = /^(?:(?:will|can|must|should|may|might|would|could)(?: then| also| just)?|(?:has|have|had|needs?|wants?|tries|try|tried|starts?|got) to|(?:is|are|was) (?:supposed|meant|expected) to|(?:is|are) responsible for|(?:ends?|ended) up|goes(?: and)?|go(?: and)?|comes and|come and|does|do|is|are|was|were)\s+/i;
const NOT = /^(?:never|rarely|hardly|doesn'?t|don'?t|didn'?t|won'?t|isn'?t|aren'?t|can'?t|cannot|is not|are not|does not|do not|did not|not|has no|have no)\b/i;

// ---------- Small readers ----------
const TIME = new RegExp(String.raw`\b(?:(?:by|before|on|every|within|at|until|till|in|the|latest by)\s+)+(?:the\s+)?(?:(?:next|same|following|last|first)\s+)?(?:(?:mon|tues|wednes|thurs|fri|satur|sun)days?(?:\s+(?:morning|evening|night))?|\d{1,2}(?:st|nd|rd|th)(?:\s+(?:of\s+)?(?:the|every|each|next)?\s*month)?|(?:\d+|a|one|two|three|four|five|six|seven|ten)\s+(?:minute|hour|day|week|month)s?|end of (?:the )?(?:day|week|month)|month[- ]end|morning|afternoon|evening|night|noon|lunch|tomorrow|day|week|month|\d{1,2}(?:[:.]\d\d)?\s?(?:am|pm|o'?clock))\b|\b(?:the )?(?:same|next) day\b|\b(?:immediately|right away|daily|weekly|monthly)\b`, 'i');
const VAGUE = /\b(?:when(?:ever)?|if|once|as soon as)\s+(?:he|she|they|i|we|someone|somebody|\w+)\s+(?:is|are|am|gets?|has|have|finds?|remembers?|feels?|can)\s*(?:free|(?:some |the |a )?(?:free )?(?:time|chance)|like it|around|available|to it)?(?=$|[\s,])|\b(?:whenever(?: possible)?|when(?:ever)? free|if possible|sometimes|at some point|eventually|sooner or later|some ?day|some time later|now and then|once in a while)\b/i;
const vagueHit = s => { const m = s.match(VAGUE); return m && (/remember|free|time|chance|like it|around|available|possible|to it|sometimes|some ?day|some time|some point|eventually|sooner|now and|once in|^whenever$/i.test(m[0]) ? m : null); };
const TOOLS = [['WhatsApp', /\bwhats ?app(?:s|ed)?\b/i], ['Excel', /\bexcel\b/i], ['Google Sheet', /\bgoogle sheets?\b/i], ['Tally', /\b(?:in|into|to|on) tally\b/], ['Tally', /\bTally\b/], ['Email', /\be-?mails?\b/i], ['Diary', /\bdiary\b/i], ['Notebook', /\bnotebook\b/i],
  ['Register', /\b(?:in|the|a|into) (?:\w+ )?register\b/i], ['Paper', /\b(?:on|loose|a|of) (?:\w+ )?(?:paper|chit|slip|sticky note)\b/i], ['Phone', /\b(?:phones|calls|calling|on call|by phone|on the phone|over phone|over the phone)\b/i], ['Whiteboard', /\bwhiteboard\b/i]];
const toolOf = s => (TOOLS.find(([, re]) => re.test(s)) || [''])[0];
const TROUBLE = [
  ['remember', /\b(?:forgets?|forgot(?:ten)?|remembers?|in (?:his|her|my|their|the owner'?s) head|by memory|from memory|memori[sz]e[sd]?)\b/i],
  ['lost', /\b(?:lost|loses?|losing|misplaced?|goes missing|go missing|missing|disappears?|can'?t find|cannot find|buried)\b/i],
  ['wrong', /\b(?:wrong|mistakes?|errors?|incorrect|mix(?:es|ed)?[- ]up|mismatch(?:es)?|doesn'?t match|don'?t match|does not match|do not match|not match|blurry|incomplete)\b/i],
  ['status', /\b(?:no ?(?:one|body) knows|no idea|not sure|don'?t know|doesn'?t know|confus\w+|unclear|which (?:one|stage))\b/i],
  ['time', /\b(?:late|delay(?:s|ed)?|takes? (?:\w+ ){0,3}(?:days?|weeks?|hours?|forever|long|ages)|stuck|sits?|waits?|waiting|pending|slow|last (?:minute|moment|day))\b/i],
  ['chase', /\b(?:chas(?:e|es|ing)|follow(?:s|ing)?[- ]?up|remind(?:s|ing)?|keeps? (?:calling|asking|messaging)|again and again|multiple times|many times|three times|3 times)\b/i],
  ['wrong', /\b(?:shouts?|angry|complain(?:s|ing)?|fights?|chaos)\b/i],
];
const troubleOf = s => (TROUBLE.find(([, re]) => re.test(s)) || [''])[0];
const RETYPE = /\b(?:re-?enters?|retypes?|again (?:in|into|types?|enters?|writes?)|(?:types?|enters?|writes?|copies|copy|puts?)\b.*\b(?:again|once more|a second time)|cop(?:y|ies) (?:it|them|the \w+|everything|all \w+) (?:in|into|to|from))\b/i;

const cap = s => s && s[0].toUpperCase() + s.slice(1);
const tidy = s => s.replace(/\s+/g, ' ').replace(/\s+([,.])/g, '$1').replace(/^[\s,.:–—-]+|[\s,;:–—-]+$/g, '').replace(/\b(?:and|but|so|or|then|also)$/i, '').trim();
const label = np => {
  const w = words(np).filter(Boolean);
  while (w.length > 1 && DET.has(low(w[0]))) w.shift();
  const s = w.join(' ').replace(/[^\w\s&'().-]/g, '');
  return /^hr$/i.test(s) ? 'HR' : cap(s);
};

// ---------- Who does it: finds "subject + verb" at the start of a clause ----------
function head(text) {
  const t = words(text);
  if (!t[0]) return null;
  const v0 = verb(t[0]), next = verb(t[1]);
  const aux = w => /^(is|are|was|were|gets?|will|has|have|must|should|can|needs?|goes|comes?|go|keeps?|never|sometimes|always|usually|doesn't|forgets?|happens?)$/.test(low(w));
  const thingFirst = THING.has(low(t[0])) && t.slice(1, 6).some((w, i, a) => /^(is|are|was|were|gets?|goes|go)$/.test(low(w)) && !a.slice(0, i).some(x => /,$/.test(x)));
  const roleNext = ROLE.has(low(t[1])) && v0?.form === 'base' && verb(t[2])?.form === 's';
  if (v0 && !thingFirst && !roleNext && !(PRON.has(low(t[0]))) && !(v0.form !== 'ing' && t[1] && ((next && next.form === 's' && (v0.form === 'base' || THING.has(low(t[0])))) || aux(t[1])) ) && v0.form !== 'ing')
    if (!(ROLE.has(low(t[0])) && next)) return { np: '', rest: text, start: true };
  if (/^no$/i.test(t[0]) && /^one$/i.test(t[1] || '')) return { np: 'nobody', rest: t.slice(2).join(' ') };
  if (PRON.has(low(t[0]))) return { np: low(t[0]), rest: t.slice(1).join(' ') };
  for (let i = 1; i < Math.min(t.length, 8); i++) {
    const w = low(t[i]), f = verb(w), prev = low(t[i - 1]);
    if (/,$/.test(t[i - 1])) break;
    if (DET.has(prev)) continue;
    const np = t.slice(0, i), lastNoun = low(np.at(-1));
    const plural = /[^s]s$/.test(lastNoun) || ['hr', 'people', 'staff', 'team', 'accounts', 'sales', 'reception', 'office'].includes(lastNoun) || np.some(x => low(x) === 'and');
    const isVerb = aux(w) || ADV.has(w) && verb(t[i + 1]) || NOT.test(t.slice(i, i + 2).join(' ')) || troubleVerb(w) ||
      f && (f.form === 's' && !(verb(t[i + 1])?.form === 's' && !/,$/.test(t[i])) || f.form === 'past' && !/^(of|for)$/.test(prev) || f.form === 'base' && plural);
    if (isVerb) return { np: np.join(' '), rest: t.slice(i).join(' ') };
  }
  return null;
}
const troubleVerb = w => /^(forgets?|forgot|misses|loses|lost|sits?|waits?|takes|reaches|arrives?|happens?|shouts?|knows?|wants?|says?|thinks?|remembers?|starts?|ends?|disappears?)$/.test(w);

// Would this text stand as a clause of its own? Decides whether "and" or a comma splits.
function opens(text, prevForm) {
  let s = text; for (let i = 0; i < 4; i++) s = s.replace(FILLER, '');
  if (/^(if|when|once|unless|otherwise|else|because|nobody|no one|sometimes)\b/i.test(s)) return true;
  const h = head(s);
  if (!h) return false;
  if (!h.start) return true;
  const f = verb(words(s)[0]), n = words(s)[1];
  if (THING.has(low(words(s)[0])) && !n) return false;
  if (f.form === 'base') return prevForm !== 's' && prevForm !== 'past' && !!n;
  if (f.form === 'past') return prevForm === 'past';
  return !!n;
}
const formOf = text => {
  let s = text; for (let i = 0; i < 4; i++) s = s.replace(FILLER, '');
  const h = head(s); if (!h) return '';
  const r = h.rest.replace(MODAL, ' ').trim();
  if (r !== h.rest.trim()) return 'base';
  const w = words(h.rest).find(x => !ADV.has(low(x)));
  return verb(w)?.form || (/s$/.test(low(w)) ? 's' : '');
};

function clauses(sentence) {
  const out = []; let from = 0, m;
  const re = /\s*(?:[,;]\s*(?:and then|and|then|but|so)?|\s(?:and then|and after that|after that|then|and|but|so|who|because))(?=\s)/gi;
  const guarded = /^\s*(?:(?:and|but|so|then|now|also)\s+)*(?:if|when|once|unless|after|whenever)\b/i;
  while ((m = re.exec(sentence))) {
    const here = sentence.slice(from, m.index), rest = sentence.slice(re.lastIndex).trim();
    if (!here.trim() || !rest) continue;
    const joint = m[0].trim().toLowerCase();
    // Inside "if A and B, C" only a comma or "then" ends the condition
    if (guarded.test(here) && /^(and|so|but)$/.test(joint) && !mainAfter(here.trim())) continue;
    const isWho = joint === 'who';
    if (isWho && /\b(?:check|checks|see|sees|ask|asks|know|knows|decide|decides|of|and|on|out)$/i.test(here)) continue;
    const force = guarded.test(here) || /\b(but|because)$/.test(joint);
    if (force || opens(isWho ? 'he ' + rest : rest, formOf(here))) { out.push(here); from = isWho ? re.lastIndex - 3 : re.lastIndex; if (joint === 'because') { out.push('because ' + rest); return out; } }
  }
  out.push(sentence.slice(from));
  return out.map(s => s.replace(/^\s*who\s/i, 'he ').trim()).filter(Boolean);
}
// "if it is above 5000 the owner approves it": finds where the main clause starts without a comma
function mainAfter(s) {
  const t = words(s);
  for (let i = 3; i < t.length - 1; i++) {
    if (!(DET.has(low(t[i])) || PRON.has(low(t[i])) || /^[A-Z]/.test(t[i]) || ROLE.has(low(t[i])))) continue;
    if (/^(the|a|an|than|of|to|in|on|for|from|by|with|is|are|and|or|more|if|when)$/.test(low(t[i - 1]))) continue;
    const h = head(t.slice(i).join(' '));
    if (h && !h.start && !words(h.np).slice(1).some(w => PRON.has(low(w))) && words(h.np || 'x').length < 5 && (verb(words(h.rest)[0]) || MODAL.test(h.rest + ' '))) return i;
  }
  return 0;
}

// ---------- The main pass ----------
function parse(input) {
  GUESS.clear();
  const steps = [], left = [], actors = new Map(); // lower-case name -> label
  let lastOwner = '', lastSeen = '', lastOther = '', lastThing = '', pending = [], id = 0;
  const known = np => { const l = label(np); for (const [k, v] of actors) if (k === l.toLowerCase()) return v; actors.set(l.toLowerCase(), l); return l; };
  const other = n => { if (n && !/^(Me|Our team)$/.test(n)) lastOther = n; return n; };
  const text = input.replace(/^\s*\(?\d{1,2}[.)]\s*/gm, '').replace(/[’‘]/g, "'").replace(/[“”"]/g, '').replace(/[()]/g, ', ').replace(/(?<=\S)[ \t]+(?:–|—|-)[ \t]+|→|->|=>/g, '. ').replace(/\b(e\.g|i\.e|etc|mr|mrs|ms|dr|rs|no)\./gi, '$1').replace(/&/g, 'and').replace(/\.{2,}/g, '. ').replace(/,?\s+(?=(?:otherwise|or else)\b)/gi, '. ');
  const sentences = text.split(/\n+|(?<=[.!?])\s+|(?<=[a-z]{2})\.(?=[A-Z])/).map(s => s.replace(/^\s*(?:[-*•]|\(?\d{1,2}[.)]|step \d+\s*[:.)-]?)\s*/i, '').replace(/[.!?]+\s*$/, '').trim())
    // "Ramesh: take the order" gives the owner; "Expenses: staff submit bills" is only a heading
    .map(s => { const m = s.match(/^([A-Za-z][^:,]{1,30}):\s+(.+)$/); return m ? (head(m[2])?.start ? `${m[1]} will ${m[2]}` : m[2]) : s; }).filter(Boolean);

  // A person followed by an unknown word in -s is doing something: "Asha exports the list"
  for (const s of sentences) for (const m of s.matchAll(/(?:^|[\s,])(?:([A-Z][a-z]+)|he|she|(?:the|my|our|his|her|a) ([a-z]+))\s+([a-z]{3,}s)\s+(?=[a-z])/gi)) {
    const w = m[3].toLowerCase(), who = low(m[1] || m[2] || '');
    const joined = /^(and|then)$/.test(who) && /^(?:it|them|the|a|an|his|her|their|every|each|all)\b/.test(s.slice(m.index + m[0].length)); // "and zips them"
    if (!joined && (m[2] && !ROLE.has(who) || m[1] && !/^(he|she)$/.test(who) && !ROLE.has(who) && (NOTNAME.has(who) || THING.has(who) || DET.has(who) || verb(who) || /^(then|when|after|before|and|but|if|once|also|there|new|all|two|three|many|most|some|on|in|at|to|for|by|with|from)$/.test(who)))) continue;
    if (verb(w) || THING.has(w) || ROLE.has(w) || ADV.has(w) || troubleVerb(w) || /(ss|us|'s)$|^(is|was|has|does|goes|comes|gets|says|needs|wants|keeps|tries|always|sometimes|perhaps|days|weeks|months|hours|this|his|its|details|marks|notices)$/.test(w)) continue;
    guess(w);
  }

  // Someone named inside a clause, such as "tells Suresh" or "to the accountant"
  const mentioned = s => {
    let found = '';
    const t = words(s);
    t.forEach((w, i) => {
      const l = low(w), v = verb(words(s)[0])?.base, before = low(t[i - 1]);
      if (actors.has(l) && !/^(office|store|delivery|sales|accounts)$/.test(l)) found = actors.get(l);
      else if (/^[A-Z][a-z]+/.test(w) && i && !/^(dr|mr|mrs|ms|miss)$/.test(l) && !NOTNAME.has(l) && !THING.has(l) && !verb(l)) found = known((/^(dr|mr|mrs|ms|miss)$/.test(before) ? t[i - 1] + ' ' : '') + w.replace(/[^\w'-]/g, '').replace(/'s$/, ''));
      else if (ROLE.has(l) && i && (DET.has(low(t[i - 1])) || /^(to|by|tells?|asks?|calls?|informs?)$/.test(low(t[i - 1]))) && !ROLE.has(low(t[i + 1]))) found = known(w.replace(/[^\w'-]/g, ''));
      // A lower-case name: "gives it to suresh", "tells suresh"
      else if (i && l && !PRON.has(l) && !DET.has(l) && !THING.has(l) && !NOTNAME.has(l) && !verb(l) && !/^(them|him|me|us|about|that|to|for|if|in|on|by|back|again)$/.test(l) &&
        (/^(give|send|pass|hand|forward|report|submit)$/.test(v) && before === 'to' && i === t.length - 1 || /^(tell|ask|inform|notify)$/.test(v) && i === 1)) found = known(w.replace(/[^\w'-]/g, ''));
      else if (ROLE.has(l) && ROLE.has(low(t[i - 1])) ) found = known(t[i - 1] + ' ' + w.replace(/[^\w'-]/g, ''));
    });
    return found;
  };
  const flagLast = (kind, why) => { const s = steps.at(-1); if (s) { if (!s.flags[kind]) s.flags[kind] = why; } else pending.push([kind, why]); };
  const remark = raw => {
    const s = tidy(raw), k = troubleOf(s) || (vagueHit(s) ? 'time' : '') || (/^(?:.*\b)?(?:doesn'?t|never|don'?t|does not|do not)\b/i.test(s) ? 'remember' : '');
    if (k) flagLast(k, s);
    if (s && words(s).length > 1) left.push({ text: cap(s), used: !!k });
  };
  const thingIn = rest => {
    const t = words(rest).slice(1), out = [];
    if (/^(us|me|him|her|them|you)$/.test(low(t[0]))) t.shift();
    if (!t.length) return '';
    if (DET.has(low(t[0]))) t.shift();
    for (const w of t) {
      if (/^(to|in|into|on|at|by|with|from|for|and|or|if|when|down|up|out|of|as|about|that|which|again|over|every|per)$/.test(low(w)) || PRON.has(low(w)) || low(w) === 'them' || DET.has(low(w))) break;
      out.push(w.replace(/[.,]$/, '')); if (/,$/.test(w)) break;
    }
    const s = out.join(' ');
    return out.length && out.length < 4 && !ROLE.has(low(out.at(-1))) && !actors.has(s.toLowerCase()) && !/^[A-Z]/.test(out.at(-1)) ? s : '';
  };
  const push = (owner, body, raw, more = {}) => {
    let s = body, by = '';
    const flags = {};
    const vague = vagueHit(s);
    if (vague) { flags.time = raw; s = s.replace(vague[0], ' '); }
    const hit = s.match(TIME), tm = hit && /^\s+(?:meeting|shift|order|market|visit|class|report|list)\b/i.test(s.slice(hit.index + hit[0].length)) ? null : hit;
    if (tm && !/^the (day|week|month|first|last)$/i.test(tm[0]) && !/^(?:in|on) (?:a|the) (?:day|week|month)$/i.test(tm[0])) { by = tidy(tm[0]); s = s.replace(tm[0], ' '); }
    const t = words(tidy(s)), f = verb(t[0]);
    if (f) t[0] = f.base;
    s = t.join(' ').replace(/\bin (?:his|her|my|our|their) head\b/i, 'from memory').replace(/\b(his|her|their|my|our)\b(?= \w)/gi, 'the').replace(/\bmyself|himself|herself|themselves\b/gi, '');
    const whole = f && (thingIn(t.join(' ')));
    if (lastThing && f && !/^(chase|call|tell|ask|remind|message|email|inform|notify|whatsapp|phone|meet|contact|pay|refund|assign|help|visit)$/.test(f.base) && f.base !== lastThing) s = s.replace(/s$/.test(lastThing) ? /^(\S+) them\b/i : /^(\S+) it\b/i, `$1 the ${lastThing}`);
    if (whole && !more.nobody && !(lastThing && /^(ask|confirm|check|count|review|verify|tell|approve|decide|call|message|find|visit|complain)$/.test(f.base))) lastThing = whole;
    if (lastThing && /^(?:approve|check|review|confirm|sign|verify|deliver|pack|dispatch|submit|print)$/i.test(tidy(s))) s = `${tidy(s)} the ${lastThing}`;
    s = cap(tidy(s.replace(/\bwhatsapp\b/gi, (w, i) => i ? 'WhatsApp' : w)));
    if (!s) return remark(raw);
    if (RETYPE.test(raw)) flags.retype = raw;
    const tr = troubleOf(raw);
    if (tr && !flags[tr] && f?.base !== 'complain') flags[tr] = raw;
    if (f && /^(chase|remind)$/.test(f.base) && !flags.chase) flags.chase = raw;
    for (const [k, w] of pending.splice(0)) flags[k] ||= w;
    const same = steps.find(x => x.owner === owner && x.text.toLowerCase() === s.toLowerCase());
    if (same) return same;
    const step = { id: ++id, text: s, owner, by: cap(more.by || by), cond: more.cond || '', tool: toolOf(raw), flags, ans: {}, src: tidy(raw) };
    if (more.nobody) step.flags.nobody = raw;
    steps.push(step);
    return step;
  };

  const readCond = c => { // returns the condition as words, or turns "when the customer calls" into a step
    const m = c.match(/^(if|when|once|unless|after|whenever|only if|in case)\s+(.+)$/i); if (!m) return c;
    if (vagueHit(c)) return { vague: c };
    if (/^(when|once|after|whenever)$/i.test(m[1])) {
      const h = head(m[2]);
      if (h && !h.start && isActor(h) && !NOT.test(h.rest)) {
        const n = steps.length, owner = owns(h.np), base = action(h.rest);
        if (base && owner) { const again = steps.find(x => x.owner === owner && verb(words(base)[0])?.base === low(words(x.text)[0])); if (!again) push(owner, base, c); if (steps.length > n || again) return ''; }
      }
    }
    const h = head(m[2]); if (/^(when|once|after)$/i.test(m[1]) && h && THING.has(low(words(h.np || 'x').at(-1)))) lastThing = label(h.np).toLowerCase();
    return cap(tidy(c));
  };
  const isActor = h => {
    const w = words(h.np), l = low(w.at(-1)), first = w.find(x => !DET.has(low(x))) || '';
    if (PRON.has(low(h.np))) return !/^(it)$/.test(low(h.np));
    if (actors.has(label(h.np).toLowerCase()) || w.some(x => ROLE.has(low(x)) && !THING.has(l))) return true;
    if (THING.has(l) || THING.has(low(first)) && w.length < 3 && !/^[A-Z]/.test(w.at(-1))) return false;
    const a = action(h.rest); // an unknown subject that does something is a person: "ramesh notes it"
    return !!a && !/^(?:is|are|was|were|gets?|goes|comes?|go)\b/i.test(h.rest) && w.length < 6;
  };
  const owns = np => {
    const p = low(np);
    if (p === 'i' || p === 'we') return known(p === 'i' ? 'Me' : 'Our team');
    if (/^(he|she|they)$/.test(p)) { const mine = /^(Me|Our team|)$/, l = lastSeen || lastOwner; return mine.test(l) ? lastOther : l; }
    if (PRON.has(p) || p === '') return p ? '' : lastOwner;
    return known(np.replace(/,$/, ''));
  };
  // "has to then check it" -> "check it"; '' when there is no action in it
  const action = rest => {
    let r = rest.trim(), n = 0;
    r = r.replace(/^keeps?\s+(?:on\s+)?(\w+ing)\b/i, (_, g) => verb(g)?.base || g);
    while (n++ < 6) {
      const before = r;
      if (/^does|^do/i.test(r) && !verb(words(r)[1])) break;
      r = r.replace(MODAL, '');
      const t = words(r);
      if ((ADV.has(low(t[0])) || /^(sometimes|again|somehow|then)$/i.test(low(t[0]))) && t.length > 1) r = t.slice(1).join(' ');
      if (r === before) break;
    }
    return verb(words(r)[0]) ? r : '';
  };

  let cond = '', carry = '';
  const main = (raw0, nobodyCond) => {
    let raw = raw0.trim(), more = { cond };
    for (let i = 0; i < 5; i++) raw = raw.replace(FILLER, '');
    raw = raw.replace(/^(?:there'?s|there is|there are)\s+/i, 'there is ');
    const lead = raw.match(TIME); // "Every Monday the accountant checks"
    if (lead && lead.index === 0 && !/^\s+of\b/i.test(raw.slice(lead[0].length))) { const r = raw.slice(lead[0].length).replace(/^[\s,]+/, ''); if (r) { more.by = tidy(lead[0]); raw = r; } }
    // "On the day of the event the coordinator marks attendance"
    const place = raw.match(/^(?:in|at) (?:our|my|the) \w+ (?=.)/i), after = place && raw.slice(place[0].length);
    if (after && !TIME.test(place[0]) && !/^of\b/i.test(after) && head(after) && !head(after).start) raw = after;
    else if (/^(?:on|at|in|during|before|by)\s/i.test(raw)) { const k = mainAfter(raw), t = words(raw); if (k) { more.by = t.slice(0, k).join(' '); raw = t.slice(k).join(' '); } }
    if (carry) { more.by ||= carry; carry = ''; }
    if (/^(sometimes|whenever possible|eventually)\b/i.test(raw)) { more.vague = raw; raw = raw.replace(/^(sometimes|whenever possible|eventually)[\s,]*/i, ''); }
    // A condition at the end: "asks the owner if it is above 5000"
    const tail = raw.match(/\s(?:only )?((?:if|unless|when|once|in case)\s.+)$/i);
    if (tail && tail.index > 0 && !/^(ask|asks|check|checks|see|sees|know|knows|confirm|confirms|decide|decides)\b/i.test(words(action(head(raw)?.rest || raw) || 'x')[0] === 'x' ? '' : words(action(head(raw)?.rest || raw))[0] + (/(if|when)\s/i.test(tail[0]) ? '' : 'x'))) {
      if (vagueHit(tail[1])) more.vague = raw0; else more.cond = cap(tidy(tail[1]));
      raw = raw.slice(0, tail.index);
    }
    const done = s => { if (s && more.vague && !s.flags.time) s.flags.time = tidy(raw0); if (s && more.cond && /^(if|unless|only|in case)/i.test(more.cond)) s.flags.noElse = more.cond; return s; };
    const h = head(raw);
    if (!h) return remark(raw0);
    const np = low(h.np);
    if (/^(nobody)$/.test(np)) {
      const a = action(h.rest);
      if (!a || /^(knows?|is|has)\b/i.test(h.rest)) return remark(raw0);
      return done(push('', a, raw0, { ...more, nobody: true }));
    }
    if (NOT.test(h.rest) || /^gets? (?:very |so |really )?(?:angry|upset|confused|stuck|late|lost|annoyed|irritated)\b/i.test(h.rest) || /^(?:\w+ )?(?:forgets?|forgot|misses|loses|lost|remembers?|shouts?|knows?|thinks?|says|complains?(?! (?:in|to|on|by|about)\b))\b/i.test(h.rest)) {
      const who = isActor(h) && !PRON.has(np) ? known(h.np) : ''; if (who) lastSeen = who;
      return remark(raw0);
    }
    // Passive and moving things: "the bill is made by Priya", "the order goes to Suresh"
    const pas = h.rest.match(/^(?:(?:is|are|was|were|gets?|got|being|has to be|have to be|needs? to be|must be|should be|will be|can be)\s+)(?:(?:then|also|always|usually|sometimes|again|manually|finally|just|only)\s+)*(\w+)\b(.*)$/i);
    if (pas && verb(pas[1]) && /past|base/.test(verb(pas[1]).form) && !troubleOf(pas[1]) && !h.start) {
      const two = pas[2].match(/^(.*?)\s+and\s+(?:then\s+)?(\w+)\b(.*)$/i);
      const second = two && verb(two[2])?.form === 'past' ? two : null;
      if (second) pas[2] = second[1];
      const by = pas[2].match(/\sby\s+((?:the |our |my |a )?[A-Za-z]+(?: (?:guy|team|boy|girl|person|manager|head|department))?)\b/i);
      const actorBy = by && !TIME.test(by[0]) && !/^(hand|phone|email|courier|post|mistake|whatsapp|cash|car|bus)$/i.test(by[1]) ? (PRON.has(low(by[1])) || low(by[1]) === 'me' ? (low(by[1]) === 'me' ? known('Me') : '') : known(by[1])) : '';
      const thing = np === 'it' || np === 'they' ? 'it' : h.np.replace(/^(?:The|A|An|Our|My|All)\b/, w => w.toLowerCase()).replace(/^([A-Z])(?=[a-z])/, c => c.toLowerCase());
      const body = `${pas[1]} ${thing}${actorBy ? pas[2].replace(by[0], '') : pas[2]}`;
      if (thing !== 'it') lastThing = label(thing).replace(/^./, c => c.toLowerCase());
      if (actorBy) lastOwner = lastSeen = actorBy;
      const s = done(push(actorBy, body, raw0, more));
      if (second) push(actorBy, `${second[2]} ${thing}${second[3]}`, raw0);
      return s;
    }
    const actor = h.start || isActor(h);
    const go = h.rest.match(/^(?:(?:then|also|directly|usually)\s+)*(goes|go|comes?|reaches|reach|arrives?)\s+(?:back\s+)?(to|on|in|from|by|via|through|at)?\s*(.*)$/i);
    if (go && !actor) {
      const noun = np === 'it' || np === 'they' ? lastThing || 'it' : label(h.np).replace(/^([A-Z])(?=[a-z])/, c => c.toLowerCase()), to = go[3] && mentioned('to ' + go[3]);
      const the = noun === 'it' ? 'it' : `the ${noun}`, tail = low(words(noun).at(-1));
      // The last person sends it on only if they were the one handling it
      const from = noun === 'it' || noun === lastThing || steps.some(s => s.owner === lastOwner && s.text.toLowerCase().includes(tail)) ? lastOwner : '';
      if (noun !== 'it') lastThing = noun;
      if (/^from$/i.test(go[2] || '') && to) {
        const [who, via = ''] = go[3].split(/\s(?=(?:on|by|via|in|through|at|every|over)\b)/i), full = words(who).length < 5 ? known(who) : to;
        lastOwner = lastSeen = other(full); return done(push(full, `send ${the} ${via}`, raw0, more));
      }
      if (to && !/^(on|in|via|by|at)$/i.test(go[2] || '')) { const s = push(from, `send ${the} to ${go[3]}`, raw0, more); lastSeen = to; if (s && s.owner !== to) s.to = to; lastOwner = to; return done(s); }
      if (/^(come|comes|arrive|arrives)$/i.test(go[1])) return done(push('', `receive ${the}${go[2] ? ' ' + go[2] : ''} ${go[3]}`, raw0, more));
      return done(push(from, `move ${the} ${go[2] || 'to'} ${go[3]}`, raw0, more));
    }
    if (!actor && /^(?:happens?|takes? place)\b/i.test(h.rest)) return done(push('', `do the ${label(h.np).toLowerCase()} ${h.rest.replace(/^(?:happens?|takes? place)/i, '')}`, raw0, more));
    if (!actor) return remark(raw0);
    let a = action(h.rest);
    if (!a && /^(comes?|arrives?|walks?|goes|go)\b/i.test(h.rest)) a = h.rest.replace(/^\w+/, w => w.replace(/^goes$/i, 'go').replace(/s$/, ''));
    if (!a && cond === 'Otherwise') a = h.rest.replace(/^(\w+?)s\b/, '$1');
    if (!a) { const who = np && h.np ? owns(h.np) : ''; if (who) lastOwner = lastSeen = other(who); return remark(raw0); }
    if (/^(i|we)$/.test(np) && !steps.length && /^(?:run|manage|do) (?:a|an|the|our)\b/i.test(a)) return remark(raw0);
    if (/^waits?\b/i.test(a) && cond !== 'Otherwise') return remark(raw0);
    if (/^takes?\s+(?:\w+ ){0,3}(?:days?|weeks?|hours?|time|long|forever)\b/i.test(a)) return remark(raw0);
    const vague = /^(someone|somebody|anyone|anybody|whoever|you|everyone|everybody)$/.test(np);
    const owner = vague ? '' : owns(h.np);
    const s = push(owner, a, raw0, more);
    if (s && vague) s.vagueOwner = np;
    if (owner) lastOwner = lastSeen = other(owner);
    if (vague) lastOwner = '';
    const v = verb(words(a)[0])?.base;
    if (/^(tell|ask|give|send|pass|hand|forward|inform|notify|call|message|whatsapp|email|phone|share|submit|report|remind|return)$/.test(v || '')) {
      // After "Ramesh tells Suresh", he is Suresh. After "Kavita calls the managers", she is still Kavita.
      const to = mentioned(a);
      if (to && to !== owner) {
        if (s) s.to = to;
        if (/^(Me|Our team|)$/.test(owner)) lastSeen = other(to);
        else if (/^(tell|ask|give|send|pass|hand|forward|inform|notify)$/.test(v) && !/\b(customer|client|member|resident|team|office|accounts|hr|staff|department|vendor|supplier|store|warehouse)s?$/i.test(to)) lastSeen = other(to);
      }
    }
    return done(s);
  };

  for (const sentence of sentences) {
    cond = ''; carry = ''; let held = '';
    for (let part of clauses(sentence)) {
      for (let i = 0; i < 4; i++) if (!/^once\b(?! (?:done|that is done))/i.test(part)) part = part.replace(/^(?:and|but|so|then|now|also|basically|actually)\s+/i, '');
      const other = part.match(/^(?:otherwise|or else|else|if not|if no|if it (?:is|does)(?: not|n'?t))\b[\s,]*(.*)$/i);
      if (other) { const p = [...steps].reverse().find(s => s.flags.noElse); if (p) delete p.flags.noElse; cond = 'Otherwise'; if (!other[1]) continue; part = other[1]; }
      else if (/^(?:if|when|once|unless|after|whenever|only if|in case)\b/i.test(part)) {
        const at = mainAfter(part), c = at ? words(part).slice(0, at).join(' ') : part, r = readCond(c);
        if (r.vague) { pending.push(['time', tidy(r.vague)]); cond = ''; } else cond = r;
        if (!at) continue;
        part = words(part).slice(at).join(' ');
      } else if (/^because\b/i.test(part)) { remark(part.replace(/^because\s*/i, '')); continue; }
      // "At the end of the day, Asha counts the cash": the time belongs to what follows
      const only = part.match(/^(?:on|at|by|before|during|every|in|within)\s[^,]*$/i) && !head(part) && !mainAfter(part) && !opens(part.replace(TIME, ' ').trim() || '-', '') && (TIME.test(part) || /\b(?:day|week|month|event|morning|evening|night|year)\b/i.test(part));
      if (only) { carry = tidy(part); continue; }
      const again = !cond && /^(?:if|unless|only if|in case)\b/i.test(held) && head(part)?.start;
      if (again) cond = held;
      const from = steps.length;
      main(part);
      if (again) steps.slice(from).forEach(s => { delete s.flags.noElse; }); else if (!cond) held = '';
      // "If it is late, he calls and sends a photo": the condition covers both
      if (cond !== 'Otherwise') { held = cond || held; cond = ''; }
    }
    if (cond && cond !== 'Otherwise') left.push({ text: cond, used: false });
    if (carry) { left.push({ text: cap(carry), used: false }); carry = ''; }
  }
  for (const [k, w] of pending.splice(0)) if (steps.length) flagLast(k, w);

  // Questions that come from the whole picture, not from one sentence
  if (steps.length) {
    const last = steps.at(-1); if (!steps.some(s => s.by) && !steps.some(s => s.flags.time)) last.flags.time = 'end';
    const count = {}; steps.forEach(s => { if (s.owner) count[s.owner] = (count[s.owner] || 0) + 1; });
    const [top, n] = Object.entries(count).sort((a, b) => b[1] - a[1])[0] || ['', 0];
    const app = steps.find(s => /^(approve|sign|decide|authori[sz]e|finali[sz]e)\b/i.test(s.text) && s.owner);
    for (const s of steps) if (!s.owner) s.flags.owner = 1;
    if (app) app.flags.backup = 'approve';
    else if (n >= 3 && n / steps.length >= .4 && !/^(customers?|clients?)$/i.test(top)) steps.find(s => s.owner === top).flags.backup = 'busy';
    let told = 0;
    for (const s of steps) if (s.to && told < 2 && /^(tell|inform|give|pass|call|message|whatsapp|send|hand)\b/i.test(s.text) && !/^(customer|client)/i.test(s.to)) { s.flags.confirm = s.to; told++; }
  }
  return { steps, left };
}

// ---------- Questions ----------
const you = n => n === 'Me' ? 'you' : n || 'they';
const KINDS = {
  owner: { ask: s => s.flags.nobody ? 'You wrote that nobody does this. Who should?' : s.vagueOwner ? `“${cap(s.vagueOwner)}” usually means no one. Who does this?` : 'Who does this?', field: 'owner' },
  lost: { ask: () => 'Where should this be kept so that it can’t get lost?', tag: 'Kept in', picks: ['One shared sheet', 'A numbered register', 'One shared folder'] },
  remember: { ask: () => 'What makes sure this still happens on a busy day?', tag: 'So it isn’t forgotten', picks: ['A daily reminder at a fixed time', 'A checklist ticked before going home', 'The next person asks for it'] },
  wrong: { ask: () => 'What should be checked before this moves on?', tag: 'Check before moving on', picks: ['Every field is filled in', 'A second person reads it once', 'It matches the original request'] },
  status: { ask: () => 'Where can anyone look to see how far this has got?', tag: 'Progress shown in', picks: ['A status column in one shared sheet', 'A board on the wall', 'A daily update in the group'] },
  retype: { ask: () => 'This is written down twice. Where is it entered once?', tag: 'Entered once, in', picks: ['One shared sheet that everyone uses', 'A form that fills the sheet', 'The billing software'] },
  chase: { ask: () => 'What happens when there is still no answer?', tag: 'If there’s no answer', picks: ['One reminder after 2 days, then a call', 'It goes to the owner after 3 days', 'Work doesn’t start until it arrives'] },
  noElse: { ask: s => /^unless/i.test(s.cond) ? `What happens then? (“${s.cond}”)` : `And if not? (“${s.cond}”)`, tag: 'If not', picks: ['Skip this and carry on', 'Stop and tell the customer', 'Send it back to be corrected'] },
  time: { ask: s => s.flags.time === 'end' ? 'When must this last step be done?' : 'By when must this be done?', field: 'by', picks: ['The same day', 'Within 2 days', 'By 6 pm every day', 'Every Monday'] },
  backup: { ask: s => s.flags.backup === 'approve' ? `Who can do this when ${you(s.owner)} can’t?` : `A lot depends on ${you(s.owner)}. Who steps in when ${s.owner === 'Me' ? 'you' : 'they'}’re away?`, tag: 'Stands in', people: true },
  confirm: { ask: s => `How does the sender know that ${you(s.flags.confirm)} got it?`, tag: 'Counts as received when', picks: ['They reply “done”', 'They tick it in the shared sheet', 'They sign for it'] },
};
const ORDER = Object.keys(KINDS);
function questions(steps) {
  const out = [];
  for (const kind of ORDER) for (const s of steps) {
    if (kind === 'owner' ? !(s.flags.owner || !s.owner) : !s.flags[kind]) continue;
    const field = KINDS[kind].field, done = field ? !!s[field] : !!s.ans[kind]?.a;
    if (kind === 'time' && s.by && !s.ans.time) continue; // a time was already in the text
    if (kind === 'noElse' && !s.cond) continue;
    out.push({ key: s.id + kind, kind, step: s, done, skipped: !done && !!s.ans[kind]?.skip });
  }
  // One pass through the process, but missing owners come first
  return out.sort((a, b) => (a.kind !== 'owner') - (b.kind !== 'owner') || steps.indexOf(a.step) - steps.indexOf(b.step));
}
const notes = s => ORDER.filter(k => KINDS[k].tag && s.ans[k]?.a).map(k => ({ kind: k, tag: KINDS[k].tag, a: s.ans[k].a }));

// ---------- What people copy ----------
function asText(name, steps, only) {
  const L = [only ? `${name}: what ${only} does` : name, ''];
  steps.forEach((s, i) => {
    if (only && s.owner !== only) return;
    const who = s.owner || 'Not decided';
    L.push(`${i + 1}. ${only ? '' : who + ': '}${s.cond ? s.cond + ', ' + low1(s.text) : s.text}${s.by ? ` (${low1(s.by)})` : ''}`);
    for (const n of notes(s)) L.push(`   - ${n.tag}: ${n.a}`);
  });
  if (!only) {
    const open = questions(steps).filter(q => !q.done);
    if (open.length) { L.push('', 'Still to decide'); for (const q of open) L.push(`- Step ${steps.indexOf(q.step) + 1}: ${KINDS[q.kind].ask(q.step)}`); }
  }
  return L.join('\n');
}
const low1 = s => /^[A-Z][a-z]/.test(s) && !/^(WhatsApp|Monday|Tuesday)/.test(s) ? s[0].toLowerCase() + s.slice(1) : s;
function asMermaid(steps) {
  const q = s => '"' + s.replace(/["#;]/g, "'").replace(/[<>]/g, '') + '"';
  const L = ['flowchart TD'];
  steps.forEach((s, i) => L.push(`  s${i + 1}[${q(`${s.owner || 'Not decided'}: ${s.text}`)}]`));
  for (let i = 1; i < steps.length; i++) L.push(`  s${i} -->${steps[i].cond ? `|${q(steps[i].cond)}|` : ''} s${i + 1}`);
  return L.join('\n');
}

const api = { parse, questions, notes, asText, asMermaid, KINDS };
if (typeof module !== 'undefined') module.exports = api; else globalThis.Mess = api;
}
