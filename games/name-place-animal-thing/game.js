{
const $ = id => document.getElementById(id);
const KINDS = ['Name', 'Place', 'Animal', 'Thing'], ROUNDS = 5, SECONDS = 60;
const norm = w => w.normalize('NFD').replace(/[^A-Za-z]/g, '').toLowerCase();
const NICE = {}; // how a word we know is written, such as Victoria Falls
const tidy = w => w && (NICE[norm(w)] || w[0] + w.slice(1).toLowerCase());
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- Words ---------- */
const BOOK = {}; // BOOK.M[2] = the animals for M, each { word, clue }
for (const [letter, text] of Object.entries(WORDS)) {
  BOOK[letter] = text.split('\n').map(l => l.split(/, (?=[A-Z][A-Za-z ]*(?:=|, [A-Z]|$))/).map(e => { const [word, clue] = e.split('='); return { word, clue }; }));
  BOOK[letter].flat().forEach(e => { NICE[norm(e.word)] = e.word; });
}
const KNOWN = PACKED.map(s => {
  const set = new Set(); let prev = '';
  for (const [, n, rest] of s.matchAll(/([0-9A-Z])([a-z]*)/g)) { prev = prev.slice(0, parseInt(n, 36)) + rest; set.add(prev); }
  return set;
});
function knows(kind, w) {
  const K = KNOWN[kind], tries = [w];
  if (/s$/.test(w)) tries.push(w.slice(0, -1), w.replace(/es$/, ''), w.replace(/ies$/, 'y'), w.replace(/ves$/, 'f'), w.replace(/ves$/, 'fe'));
  if (tries.some(t => K.has(t))) return true;
  if (w.length < 6 || KNOWN.some(o => o.has(w))) return false;
  // a long word may have one letter missing, extra, wrong or swapped, but not the first one
  for (let i = 1; i <= w.length; i++) {
    const a = w.slice(0, i), b = w.slice(i);
    if (b && K.has(a + b.slice(1)) || b.length > 1 && K.has(a + b[1] + b[0] + b.slice(2))) return true;
    for (const c of 'abcdefghijklmnopqrstuvwxyz') if (K.has(a + c + b) || b && K.has(a + c + b.slice(1))) return true;
  }
  return false;
}

/* ---------- Online dictionary, for words the lists do not have ----------
   Things: FreeDictionaryAPI.com, which serves Wiktionary. Names and places: Wikidata. Animals: both.
   Only the word itself is sent. */
const LANGS = ['en', 'sn', 'nd', 'zu', 'xh']; // English, Shona, Ndebele, Zulu, Xhosa
const BEAST = /^(?:[\w'-]+,? ){0,6}(?:mammal|marsupial|primate|monkey|ape|rodent|antelope|deer|dog|cat|horse|cattle|cow|goat|sheep|pig|bird|fowl|fish|shark|reptile|snake|lizard|tortoise|turtle|frog|toad|amphibian|insect|beetle|moth|butterfly|ant|bee|wasp|fly|spider|scorpion|worm|snail|mollus[ck]|crustacean|crab|dinosaur|animal)s?\b/i;
const TAXON = /^(?:[\w'-]+,? ){0,3}(?:species|genus|family|breed|subspecies|order) of (?:[\w'-]+,? ){0,4}(?:mammal|marsupial|primate|monkey|rodent|antelope|bird|fish|shark|reptile|snake|lizard|turtle|frog|amphibian|insect|beetle|moth|butterfly|ant|bee|fly|arachnid|spider|worm|mollus[ck]|gastropod|crustacean|animal|dog|cat|horse|cattle|goat|sheep|pig)s?\b/i;
const SPOT = /^(?:[\w'-]+,? ){0,5}(?:town|city|village|hamlet|suburb|township|neighbou?rhood|settlement|municipality|commune|locality|community|ward|parish|district|province|state|county|region|country|nation|territory|continent|capital|island|islands|archipelago|river|stream|lake|dam|reservoir|waterfall|sea|bay|ocean|mountain|mountains|hill|volcano|valley|desert|peninsula|national park|airport)\b/i;
const WORK = /\b(?:film|album|song|single|episode|novel|book|painting|game|series|band|magazine|newspaper|character|company|ship|club|team|racehorse|gene|journal|article)\b/i;
const CALLED = /\b(?:given|first|family|last|male|female|unisex) name\b|\bsurname\b/i;
const PERSON = /\((?:born |died |\d{4})|\b(?:footballer|player|cricketer|athlete|runner|swimmer|boxer|politician|actor|actress|singer|musician|rapper|writer|author|poet|journalist|artist|researcher|scientist|lawyer|model|coach|minister|activist)\b/i;

async function ask(url, again = true) {
  const r = await fetch(url, { signal: AbortSignal.timeout(7000) });
  if (r.status === 429 && again) { // asked too quickly, so wait as long as they say
    const wait = Math.min(+r.headers.get('Retry-After') || 5, 15);
    await new Promise(f => setTimeout(f, wait * 1000));
    return ask(url, false);
  }
  if (!r.ok) throw r.status;
  return r.json();
}
const wiktionary = async w => (await ask(`https://freedictionaryapi.com/api/v1/entries/all/${w}`)).entries
  .filter(e => e.partOfSpeech === 'noun' && LANGS.includes(e.language.code) && e.senses.length)
  .map(e => ({ en: e.language.code === 'en', text: e.senses[0].definition.replace(/^(?:\([^)]*\) *)+/, '') }));
const wikidata = async w => (await ask(`https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&origin=*&language=en&type=item&limit=30&search=${w}`)).search
  .map(e => ({ exact: norm(e.match.text) === w, first: norm(e.match.text.split(' ')[0]) === w, text: e.description || '' }));
const beast = d => {
  const [, one] = d.text.match(/^plural of (\w+)/) || [];
  return one ? KNOWN[2].has(norm(one)) : BEAST.test(d.text) || !d.en && KNOWN[2].has(norm(d.text.split(/[,;(]/)[0]));
};
async function lookUp(kind, w) {
  if (kind === 3) return !KNOWN[2].has(w) && (await wiktionary(w)).some(d => !beast(d));
  if (kind === 2 && (await wiktionary(w)).some(beast)) return true;
  const found = (await wikidata(w)).filter(e => !WORK.test(e.text));
  if (kind === 0) return found.some(e => e.exact && CALLED.test(e.text) || e.first && !e.exact && PERSON.test(e.text));
  return found.some(e => e.exact && (kind === 1 ? SPOT : TAXON).test(e.text) || kind === 2 && e.exact && BEAST.test(e.text));
}
let looking = false;
async function check() { // settles every 'look' into 'yes', 'no', or 'off' when the dictionary cannot be reached
  if (looking || !G) return;
  looking = true;
  const game = G;
  for (const r of game.rows) for (const p of [0, 1]) for (const k of [0, 1, 2, 3]) {
    if (r.ok[p][k] !== 'look') continue;
    const twin = p && same(r, k) && r.ok[0][k];
    r.ok[p][k] = twin || await lookUp(k, norm(r.words[p][k])).then(y => y ? 'yes' : 'no', () => 'off');
    if (G === game && G.open !== false && G.step === 'marks') show();
    else save();
  }
  looking = false;
  if (G !== game) check();
}

/* ---------- Saved progress (stays on this phone) ---------- */
const KEY = 'mako-npat';
let S = { duo: false, clock: false, bag: [], game: null };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

/* ---------- Pencil: every line is a few wobbly strokes on top of each other ---------- */
const GREY = '#3b3a3d', RED = '#d3261c';
let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, jit = a => (rnd() - .5) * 2 * a;
function line(pts, { w = 2, c = GREY, n = 3, a = 1.1, o = .62 } = {}) {
  const q = [];
  pts.slice(1).forEach(([X, Y], i) => {
    const [x, y] = pts[i], k = Math.max(1, Math.round(Math.hypot(X - x, Y - y) / 16));
    for (let t = 0; t < k; t++) q.push([x + (X - x) * t / k, y + (Y - y) * t / k]);
  });
  q.push(pts.at(-1));
  let s = '';
  for (let m = 0; m < n; m++) {
    const p = q.map(([x, y]) => [+(x + jit(a)).toFixed(1), +(y + jit(a)).toFixed(1)]);
    let d = 'M' + p[0];
    for (let i = 1; i < p.length - 1; i++) d += `Q${p[i]} ${(p[i][0] + p[i + 1][0]) / 2},${(p[i][1] + p[i + 1][1]) / 2}`;
    s += `<path pathLength="1" d="${d}L${p.at(-1)}" fill="none" stroke="${c}" stroke-width="${(w * (.7 + rnd() * .5)).toFixed(2)}" stroke-linecap="round" opacity="${o}"/>`;
  }
  return s;
}
const arc = (x, y, rx, ry, a = 0, b = 6.6) => Array.from({ length: 25 }, (_, i) => { const t = a + (b - a) * i / 24; return [x + rx * Math.cos(t), y + ry * Math.sin(t)]; });
const GRAIN = `<defs><filter id="grain" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3.2 2.55" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter></defs>`;
const ring = (cx, cy, rx, ry, c = GREY, n = 3) => { seed = 23; return line(arc(cx, cy, rx, ry, -1.3, 5.65), { c, w: 2.6, n }); };

/* ---------- The game ----------
   game = { duo, round, rows, turn, line, left, step }
   row  = { letter, words: [player 1's four, player 2's or the computer's four], ok: [[], []], given } */
let G = S.game;
const row = () => G.rows[G.round];
const other = () => G.duo ? 'Player 2' : 'Computer', me = () => G.duo ? 'Player 1' : 'You';

function start(duo) {
  S.duo = duo;
  G = S.game = { duo, round: -1, rows: [], turn: 0, line: 0, left: SECONDS, step: 'play', open: true };
  nextRound();
}
function nextRound() {
  if (!S.bag.length) S.bag = Object.keys(BOOK).filter(l => !G.rows.some(r => r.letter === l)).sort(() => Math.random() - .5);
  G.round++;
  G.rows.push({ letter: S.bag.pop(), words: [['', '', '', ''], ['', '', '', '']], ok: [[], []], given: ['', '', '', ''] });
  Object.assign(G, { turn: 0, line: 0, left: SECONDS, step: 'play' });
  show();
}
function done() { // "Stop!"
  if (G.duo && !G.turn) { Object.assign(G, { turn: 1, line: 0, left: SECONDS, step: 'pass' }); return show(); }
  const r = row();
  if (!G.duo) r.words[1] = KINDS.map((_, k) => { // the computer sometimes draws a blank, and never copies your clue
    const list = BOOK[r.letter][k].filter(e => e.word !== r.given[k]);
    return Math.random() < .14 || !list.length ? '' : pick(list).word;
  });
  r.words.forEach((ws, p) => ws.forEach((w, k) => {
    const n = norm(w);
    r.ok[p][k] = !n ? 'blank' : n[0].toUpperCase() !== r.letter ? 'wrong' : knows(k, n) ? 'yes' : n.length < 2 ? 'no' : 'look';
  }));
  G.step = 'marks';
  show();
  check();
}
const same = (r, k) => norm(r.words[0][k]) === norm(r.words[1][k]);
const mark = (r, p, k) => r.ok[p][k] !== 'yes' ? 0 : same(r, k) && r.ok[1 - p][k] === 'yes' ? 5 : 10;
const sum = (r, p) => KINDS.reduce((t, _, k) => t + mark(r, p, k), 0);
const total = p => G.rows.filter((_, i) => i < G.round || G.step === 'marks' || G.step === 'final').reduce((t, r) => t + sum(r, p), 0);

const longest = w => Math.max(1, ...w.split(' ').map(x => x.length));

/* ---------- Pages ---------- */
function show() {
  save();
  for (const id of ['menu', 'play', 'pass', 'marks', 'final']) $(id).hidden = id !== (G && G.open !== false ? G.step : 'menu');
  if (!G || G.open === false) return menu();
  ({ play: drawPlay, pass: drawPass, marks: drawMarks, final: drawFinal })[G.step]();
}
function menu() {
  const going = G && G.step !== 'final';
  $('carry').hidden = !going;
  if (going) $('carry').textContent = `Carry on with round ${G.round + 1}`;
  $('clock').innerHTML = `Clock: <b>${S.clock ? 'one minute' : 'off'}</b>`;
  $('clock').setAttribute('aria-pressed', S.clock);
}

function drawPlay() {
  const r = row();
  $('round').textContent = `${G.round + 1} of ${ROUNDS}`;
  $('letter').textContent = r.letter;
  $('letter').style.fontFamily = r.letter === 'G' ? 'var(--text)' : '';
  $('turn').textContent = G.duo ? `Player ${G.turn + 1}, your letter is` : 'Your letter is';
  $('ring').innerHTML = GRAIN + `<g filter="url(#grain)">${ring(60, 53, 55, 48)}</g>`;
  $('clue').textContent = '';
  tick();
  drawLines();
}
function drawLines() {
  const ws = row().words[G.turn];
  $('lines').innerHTML = KINDS.map((k, i) => `<button data-i="${i}" aria-pressed="${i === G.line}" aria-label="${k}: ${ws[i] || 'empty'}"><span>${k}</span><b${ws[i].length > 11 ? ` style="font-size:${Math.round(340 / ws[i].length)}px"` : ''}>${tidy(ws[i])}</b></button>`).join('');
}
function type(l) {
  if (!G || G.open === false || G.step !== 'play') return;
  const ws = row().words[G.turn], w = ws[G.line];
  ws[G.line] = l === 'del' ? w.slice(0, -1) : w.length < 16 ? w + l : w;
  save(); drawLines();
}
function select(i) { G.line = i; $('clue').textContent = ''; save(); drawLines(); }
function help() {
  const r = row(), all = BOOK[r.letter][G.line].filter(e => e.clue);
  const e = all[(all.findIndex(x => x.word === r.given[G.line]) + 1) % all.length];
  r.given[G.line] = e.word;
  $('clue').textContent = `${KINDS[G.line]}: ${e.clue}`;
  save();
}

function tick() {
  $('side').textContent = S.clock ? 'Seconds' : 'Points';
  $('points').textContent = S.clock ? G.left : total(G.turn);
}
setInterval(() => {
  if (!S.clock || !G || G.open === false || G.step !== 'play' || document.hidden) return;
  G.left--; save(); tick();
  if (G.left <= 0) done();
}, 1000);

function drawPass() { $('passTo').textContent = 'Pass the phone to Player 2'; }

function drawMarks() {
  const r = row(), last = G.round === ROUNDS - 1;
  $('mround').textContent = `${G.round + 1} of ${ROUNDS}`;
  $('mside').textContent = G.duo ? 'Points so far' : 'Points';
  $('mpoints').textContent = G.duo ? `${total(0)} – ${total(1)}` : total(0);
  const score = (p, k) => `<em>${r.ok[p][k] === 'look' ? '…' : mark(r, p, k)}</em>`;
  const word = (p, k) => { const w = tidy(r.words[p][k]); return `<i class="${p ? 'them' : ''} ${['wrong', 'no', 'off'].includes(r.ok[p][k]) ? 'no' : ''}" style="--n:${longest(w)}">${w || '–'}</i>`; };
  $('marking').className = G.duo ? 'duo' : 'solo';
  $('marking').innerHTML = `<div class="who"><b${r.letter === 'G' ? ' style="font-family:var(--text)"' : ''}>${r.letter}</b><span>${me()}</span><span>${other()}</span></div>`
    + KINDS.map((k, i) => `<div class="mark"><span>${k}</span>${word(0, i)}${score(0, i)}${word(1, i)}${G.duo ? score(1, i) : '<span></span>'}</div>`).join('');

  const notes = [], those = ok => [...new Set(r.ok.flatMap((o, p) => KINDS.map((_, k) => o[k] === ok && tidy(r.words[p][k])).filter(Boolean)))];
  const look = those('look'), odd = those('no'), off = those('off');
  if (look.length) notes.push(`Looking up ${look.join(', ')}…`);
  if (odd.length) notes.push(odd.length > 1 ? `Not in the dictionary: ${odd.join(', ')}.` : `We could not find ${odd[0]} in the dictionary.`);
  if (off.length) notes.push(`We need the internet to look up ${off.join(', ')}.`);
  const twin = KINDS.findIndex((_, k) => same(r, k) && r.ok[0][k] === 'yes');
  if (twin >= 0) notes.push(`You both said ${tidy(r.words[0][twin])}, so 5 points each.`);
  const gap = KINDS.findIndex((_, k) => r.ok.some((o, p) => (G.duo || !p) && ['blank', 'wrong', 'no', 'off'].includes(o[k])));
  if (gap >= 0 && notes.length < 2) {
    const used = r.words.map(ws => norm(ws[gap])), ideas = BOOK[r.letter][gap].map(e => e.word).filter(w => !used.includes(norm(w))).slice(0, 3).map(w => gap > 1 ? w.toLowerCase() : w);
    if (ideas.length) notes.push(`For ${KINDS[gap]}, try ${ideas.length > 1 ? ideas.slice(0, -1).join(', ') + ' or ' + ideas.at(-1) : ideas[0]}.`);
  }
  $('notes').innerHTML = notes.map(n => `<span>${n}</span>`).join('<br>');
  $('total').innerHTML = (G.duo ? [0, 1] : [0]).map(p => `<div>${G.duo ? `<small>Player ${p + 1}</small>` : ''}<b>${sum(r, p)}<svg class="pen" viewBox="0 0 88 70" aria-hidden="true">${ring(44, 35, 41, 32, RED, 2)}</svg></b>${G.duo ? '' : '<small>out of 40</small>'}</div>`).join('');
  $('next').textContent = last ? 'See the final score' : 'Next letter';
}

let page = 0; // whose page is open on the final score
function drawFinal() {
  const a = total(0), b = total(1);
  $('sheet').innerHTML = `<table><tr><th></th>${KINDS.map(k => `<th>${k}</th>`).join('')}<th></th></tr>` + G.rows.map(r =>
    `<tr><td${r.letter === 'G' ? ' style="font-family:var(--text)"' : ''}>${r.letter}</td>${KINDS.map((_, k) => { const w = tidy(r.words[page][k]); return `<td class="${w && r.ok[page][k] !== 'yes' ? 'no' : ''}" style="font-size:${Math.min(17, 128 / longest(w)).toFixed(1)}px">${w || '–'}</td>`; }).join('')}<td>${sum(r, page)}</td></tr>`).join('') + '</table>';
  const box = $('sheet').getBoundingClientRect(), W = box.width, H = box.height, top = 32, h = (H - top) / ROUNDS;
  seed = 77;
  let grid = '';
  for (let i = -1; i <= ROUNDS; i++) { const y = i < 0 ? 0 : top + i * h; grid += line([[0, y], [W, y]], { w: 1.5, n: 2, a: .8 }); }
  for (const x of [0, .1, .295, .49, .685, .88, 1]) grid += line([[x * W, 0], [x * W, H]], { w: 1.5, n: 2, a: .8 });
  $('sheet').insertAdjacentHTML('beforeend', `<svg class="pen" viewBox="0 0 ${W} ${H}" aria-hidden="true">${GRAIN}<g filter="url(#grain)">${grid}</g></svg>`);
  $('sums').innerHTML = [[me(), a], [other(), b]].map(([n, t], p) => `<button data-p="${p}" aria-pressed="${p === page}" aria-label="${n}, ${t} points. Show this page"><span>${n}</span><b>${t}</b></button>`).join('');
  const text = a === b ? 'A draw!' : G.duo ? `Player ${a > b ? 1 : 2} wins!` : a > b ? 'You win!' : 'Computer wins!', good = a > b || G.duo && b > a;
  seed = 19;
  $('verdict').setAttribute('aria-label', text);
  const note = (x, size, turn) => `<text x="${x}" y="576" text-anchor="middle" font-family="Gochi Hand, cursive" font-size="${size}" fill="${RED}" transform="rotate(${turn} ${x} 576)">${text}</text>`;
  $('verdict').innerHTML = good ? line([[66, 566], [92, 602], [156, 514]], { c: RED, w: 6, a: 1.6, o: .75 }) + note(248, G.duo ? 27 : 34, -8) : note(195, 36, -5) + line([[90, 604], [300, 584]], { c: RED, w: 2.6, n: 2, o: .75 });
}

/* ---------- Taps and keys ---------- */
$('rows').innerHTML = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((r, i) => `<div class="row">${[...r].map(l => `<button data-l="${l}"${l === 'G' ? ' class="g"' : ''}>${l}</button>`).join('')}${i === 2 ? '<button class="del" data-l="del">delete</button>' : ''}</div>`).join('');
const on = (id, f) => { $(id).onclick = e => { const b = e.target.closest('button'); if (b) f(b.dataset); }; };
on('rows', d => type(d.l));
on('lines', d => select(+d.i));
on('help', help);
on('stop', done);
on('ready', () => { G.step = 'play'; show(); });
on('next', () => { if (G.round < ROUNDS - 1) return nextRound(); G.step = 'final'; page = 0; show(); });
on('sums', d => { page = +d.p; drawFinal(); });
on('again', () => start(G.duo));
for (const id of ['round', 'mround']) $(id).parentNode.onclick = () => { G.open = false; show(); };
on('home', () => { G = S.game = null; show(); });
on('carry', () => { G.open = true; show(); });
on('solo', () => start(false));
on('duo', () => start(true));
on('clock', () => { S.clock = !S.clock; save(); menu(); });
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || $('play').hidden) return;
  if (/^[a-z]$/i.test(e.key)) type(e.key.toUpperCase());
  else if (e.key === 'Backspace') type('del');
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' && !e.target.closest('button')) { e.preventDefault(); select((G.line + (e.key === 'ArrowUp' ? 3 : 1)) % 4); }
});
addEventListener('resize', () => { if (!$('final').hidden) drawFinal(); });

if (G && G.step === 'final') G = S.game = null;
if (G) G.open = false; // an unfinished game waits behind "Carry on"
show();
check();
document.fonts?.ready.then(() => { if (!$('final').hidden) drawFinal(); });
}
