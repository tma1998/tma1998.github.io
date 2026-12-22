{
const $ = id => document.getElementById(id);
const LEVELS = { easy: ['Easy', 'about 5 minutes'], medium: ['Medium', 'about 15 minutes'], hard: ['Hard', 'bring tea'] };
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

/* ---------- Saved progress (stays on this phone) ----------
   game = { level, given, board, notes (one bit per number), sel, small, clues, past } */
const KEY = 'mako-sudoku';
let S = { solved: 0, game: null };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
let G = S.game, open = false, finished = null;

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

/* ---------- The game ---------- */
function start(level) {
  const p = pick(PUZZLES[level]), digit = [0, ...shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])];
  const lines = () => shuffle([0, 1, 2]).flatMap(b => shuffle([0, 1, 2]).map(l => b * 3 + l));
  const rows = lines(), cols = lines(), turn = Math.random() < .5;
  const given = Array.from({ length: 81 }, (_, i) => { const r = rows[i / 9 | 0], c = cols[i % 9]; return digit[+p[turn ? c * 9 + r : r * 9 + c]]; });
  G = S.game = { level, given, board: [...given], notes: Array(81).fill(0), sel: given.indexOf(0), small: false, clues: 0, past: [] };
  open = true; finished = null;
  show();
}
let hint = null; // { steps, at }: the clue being read, until the board changes
const say = (text = '', shade = []) => { $('clue').textContent = text; G.shade = shade; };

function change(f) {
  G.past.push([[...G.board], [...G.notes]]);
  if (G.past.length > 80) G.past.shift();
  f();
  hint = null; say();
  if (!G.board.includes(0) && !clashes().size) return finish();
  save(); draw();
}
function put(n) {
  const i = G.sel;
  if (i < 0 || G.given[i]) return;
  if (!n || G.board[i] === n && !G.small) { if (G.board[i] || G.notes[i]) change(() => { G.board[i] = 0; G.notes[i] = 0; }); return; }
  if (G.small) { if (!G.board[i]) change(() => { G.notes[i] ^= 1 << n; }); return; }
  change(() => {
    G.board[i] = n; G.notes[i] = 0;
    LOGIC.PEERS[i].forEach(j => { G.notes[j] &= ~(1 << n); });
  });
}
function undo() {
  const last = G.past.pop();
  if (!last) return;
  [G.board, G.notes] = last;
  hint = null; say(); save(); draw();
}
const clashes = () => new Set(G.board.flatMap((v, i) => v && LOGIC.PEERS[i].some(j => G.board[j] === v) ? [i] : []));

function help() {
  if (!hint) {
    const right = LOGIC.solve(G.given).board, wrong = G.board.findIndex((v, i) => v && v !== right[i]);
    if (wrong >= 0) hint = [{ cell: wrong, text: 'The number in the yellow square is wrong. Rub it out and try again.' }];
    else {
      const n = LOGIC.next(G.board);
      const few = G.board.map((v, i) => i).filter(i => !G.board[i])[0];
      hint = n ? [...n.steps, n] : [{ cell: few, text: 'Look at the yellow square and write small notes for its row.' }];
    }
    hint.at = -1;
  }
  if (hint.at < hint.length - 1) { hint.at++; G.clues++; }
  const h = hint[hint.at], more = hint.at < hint.length - 1;
  if (h.cell >= 0) G.sel = h.cell; else G.sel = -1;
  say(h.text, h.shade);
  $('helpText').textContent = more ? 'What next?' : 'Give me a clue';
  save(); draw();
}
function finish() {
  S.solved++;
  finished = { level: G.level, board: G.board, given: G.given, clues: G.clues };
  G = S.game = null;
  show();
}

/* ---------- Pages ---------- */
function show() {
  save();
  const at = finished ? 'done' : G && open ? 'play' : 'menu';
  for (const id of ['menu', 'play', 'done']) $(id).hidden = id !== at;
  if (at === 'play') { $('level').textContent = LEVELS[G.level][0]; hint = null; say(); draw(); }
  if (at === 'menu') {
    $('carry').hidden = !G;
    if (G) $('carry').textContent = `Carry on: ${LEVELS[G.level][0]}, ${G.board.filter(v => !v).length} left`;
    $('count').textContent = S.solved ? `Solved so far: ${S.solved}` : '';
  }
  if (at === 'done') {
    $('dlevel').textContent = LEVELS[finished.level][0];
    cells($('answer')).forEach((b, i) => { b.textContent = finished.board[i]; b.className = finished.given[i] ? '' : 'mine'; });
    const c = finished.clues;
    $('sum').textContent = `That is ${S.solved} solved, ${c ? `with ${c} clue${c > 1 ? 's' : ''}` : 'without a clue'}.`;
  }
}
const cells = g => [...g.querySelectorAll('button')];

const RING = `<svg viewBox="0 0 40 40" aria-hidden="true">${ring(20, 20, 18, 18, RED, 2)}</svg>`;
function draw() {
  const { board, given, notes, sel } = G, bad = clashes(), v = board[sel];
  cells($('grid')).forEach((b, i) => {
    const n = board[i], red = bad.has(i) && !given[i];
    b.innerHTML = n ? n + (red ? RING : '') : notes[i] ? `<small>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<span>${notes[i] >> d & 1 ? d : ''}</span>`).join('')}</small>` : '';
    b.className = [given[i] ? '' : 'mine', red ? 'bad' : '', i === sel ? 'sel' : G.shade?.includes(i) ? 'shade' : v && n === v ? 'same' : sel >= 0 && LOGIC.PEERS[sel].includes(i) ? 'near' : ''].join(' ').trim();
    b.setAttribute('aria-label', `Row ${(i / 9 | 0) + 1}, column ${i % 9 + 1}: ${n || 'empty'}${red ? ', clashes' : ''}`);
    b.setAttribute('aria-pressed', i === sel);
  });
  $('left').textContent = board.filter(n => !n).length;
  for (const b of $('pad').children) b.classList.toggle('full', +b.dataset.n > 0 && board.filter(n => n === +b.dataset.n).length >= 9);
  $('notes').setAttribute('aria-pressed', G.small);
  $('undo').disabled = !G.past.length;
  if (!hint) $('helpText').textContent = 'Give me a clue';
}

/* ---------- Set up the page once ---------- */
const frame = (w, h) => { seed = 31; return `<svg class="pen" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${GRAIN}<g filter="url(#grain)">${line([[1, 1], [w - 1, 1], [w - 1, h - 1], [1, h - 1], [1, 1]], { w: 2 })}</g></svg>`; };
seed = 11;
let lines = '';
for (const thick of [false, true]) for (let i = 0; i <= 9; i++) if ((i % 3 === 0) === thick) {
  const o = thick ? { w: 2.6, n: 3, a: .8, o: .7 } : { w: 1, n: 2, a: .8, o: .45 };
  lines += line([[i * 35, 0], [i * 35, 315]], o) + line([[0, i * 35], [315, i * 35]], o);
}
for (const id of ['grid', 'answer']) $(id).innerHTML = Array.from({ length: 81 }, (_, i) => `<button data-i="${i}"${id === 'answer' ? ' tabindex="-1"' : ''}></button>`).join('') + `<svg class="pen" viewBox="0 0 315 315" aria-hidden="true">${GRAIN}<g filter="url(#grain)">${lines}</g></svg>`;
$('levels').innerHTML = Object.entries(LEVELS).map(([k, [name, time]]) => `<button class="level" data-l="${k}"><b>${name}</b>${time}${frame(320, 62)}</button>`).join('');
for (const id of ['notes', 'help']) $(id).insertAdjacentHTML('beforeend', frame(150, 46));
$('pad').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button data-n="${n}">${n || 'rub out'}</button>`).join('');
seed = 19;
$('verdict').innerHTML = line([[80, 566], [106, 602], [170, 514]], { c: RED, w: 6, a: 1.6, o: .75 }) + `<text x="252" y="576" text-anchor="middle" font-family="Gochi Hand, cursive" font-size="36" fill="${RED}" transform="rotate(-8 252 576)">Correct!</text>`;

/* ---------- Taps and keys ---------- */
const on = (id, f) => { $(id).onclick = e => { const b = e.target.closest('button'); if (b) f(b.dataset); }; };
const select = i => { G.sel = i; save(); draw(); };
on('levels', d => start(d.l));
on('carry', () => { open = true; show(); });
on('grid', d => select(+d.i));
on('pad', d => put(+d.n));
on('notes', () => { G.small = !G.small; save(); draw(); });
on('help', help);
on('undo', undo);
on('next', () => start(finished.level));
on('change', () => { finished = null; open = false; show(); });
for (const id of ['level', 'dlevel']) $(id).parentNode.onclick = () => { finished = null; open = false; show(); };
addEventListener('keydown', e => {
  if ($('play').hidden || e.altKey) return;
  if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); return undo(); }
  if (e.ctrlKey || e.metaKey) return;
  const step = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (step) { e.preventDefault(); select(G.sel < 0 ? 0 : (G.sel + step + 81) % 81); }
  else if (/^[1-9]$/.test(e.key)) put(+e.key);
  else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') put(0);
  else if (e.key === 'n') $('notes').click();
});
show();
}
