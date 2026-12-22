{
const $ = id => document.getElementById(id);
const MAX = 7, ANY = 'Anything';

/* ---------- Words ---------- */
const LIST = Object.entries(WORDS).flatMap(([sub, text]) => text.trim().split('\n').map(l => {
  const [lvl, word, clue, fact] = l.split('|');
  return { sub, lvl: +lvl, word, clue, fact };
}));
const BY = Object.fromEntries(LIST.map(w => [w.word, w]));
const inSub = sub => sub === ANY ? LIST : LIST.filter(w => w.sub === sub);

/* ---------- Saved progress (stays on this phone) ---------- */
const KEY = 'mako-hangman';
let S = { sub: '', streak: 0, best: 0, seen: [], solved: [], cur: {} };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
S.cur = Object.fromEntries(Object.entries(S.cur).filter(([, c]) => BY[c.word]));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

/* ---------- Pencil: every line is a few wobbly strokes on top of each other ---------- */
const GREY = '#3b3a3d', RED = '#d3261c', PAPER = '#fbf8ef';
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
function beam(x, y, X, Y, h) { // a piece of timber with grain and shading
  const L = Math.hypot(X - x, Y - y), ux = (X - x) / L, uy = (Y - y) / L, P = (t, v) => [x + ux * t - uy * v, y + uy * t + ux * v], H = Math.abs(h), z = Math.sign(h);
  let s = `<path pathLength="1" d="M${P(0, 0)}L${P(L, 0)}L${P(L, h)}L${P(0, h)}Z" fill="${PAPER}"/>` + line([P(0, 0), P(L, 0), P(L, h), P(0, h), P(0, 0)], { w: 1.9 });
  for (let v = H * .3; v < H * .6; v += 3.4) s += line([P(3 + rnd() * L * .2, v * z), P(L * (.6 + rnd() * .36), v * z)], { w: .8, n: 1, o: .5 });
  for (let t = 3; t < L - 3; t += 3.6) s += line([P(t, h * .55), P(t + 3, h - z)], { w: 1.1, n: 1, a: .5, o: .5 });
  return s + line(arc(...P(L * .45, h * .33), 4, 2.4), { w: .9, n: 1, a: .3 });
}
function head(x, y, mood) {
  let s = `<circle cx="${x}" cy="${y}" r="22" fill="${PAPER}"/>` + line(arc(x, y, 22, 22), { w: 2.2 });
  for (let i = 0; i < 8; i++) { const t = .15 + i * .17, a = x + 21 * Math.cos(t), b = y + 21 * Math.sin(t); s += line([[a, b], [a - 9, b - 7]], { w: 1, n: 1, a: .4, o: .45 }); }
  for (let i = -3; i < 4; i++) s += line([[x + i * 4, y - 21 + Math.abs(i)], [x + i * 5 + 2, y - 29 + Math.abs(i) * 1.5]], { w: 1.4, n: 2, a: .7 });
  const fine = { w: 1.7, a: .3 };
  for (const e of [-8, 8]) s += mood === 'lost' ? line([[x + e - 3.5, y - 6], [x + e + 3.5, y + 1]], fine) + line([[x + e + 3.5, y - 6], [x + e - 3.5, y + 1]], fine) : `<circle cx="${x + e}" cy="${y - 3}" r="2.5" fill="${GREY}"/>`;
  return s + (mood === 'lost' ? line(arc(x, y + 14, 8, 5, 3.4, 6), fine) : mood === 'won' ? line(arc(x, y + 4, 10, 9, .3, 2.85), fine) : line([[x - 7, y + 10], [x - 3, y + 8], [x + 2, y + 11], [x + 7, y + 8]], fine));
}
const limb = (w, ...pts) => line(pts, { w });
const PARTS = [
  () => beam(92, 120, 92, 300, -15) + beam(66, 290, 134, 290, 11),
  () => beam(84, 108, 236, 108, 14) + beam(107, 160, 146, 122, 9),
  () => { let s = limb(2.6, [212, 122], [212, 158]); for (let y = 124; y < 156; y += 5) s += line([[209, y + 3], [215, y]], { w: 1, n: 1, a: .3 }); return s; },
  mood => head(212, 180, mood),
  () => limb(2.8, [212, 202], [212, 254]),
  () => limb(2.5, [212, 215], [190, 240]) + limb(2.5, [212, 215], [234, 240]),
  () => limb(2.6, [212, 254], [194, 288]) + limb(2.6, [212, 254], [230, 288])
];
const free = () => head(282, 196, 'won') + limb(2.8, [282, 218], [280, 262]) + limb(2.5, [281, 230], [308, 214], [318, 186]) + limb(2.5, [281, 230], [256, 214], [248, 190])
  + limb(2.6, [280, 262], [262, 280], [268, 299]) + limb(2.6, [280, 262], [300, 276], [312, 294])
  + [[[328, 176], [336, 168]], [[330, 186], [341, 184]], [[239, 180], [231, 172]], [[236, 190], [226, 189]]].map(p => line(p, { w: 1.6, n: 2 })).join('');
const GRAIN = `<defs><filter id="grain" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3.2 2.55" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter></defs>`;

function drawArt(wrong, state, fresh) {
  seed = 41;
  let g = limb(1.8, [36, 300], [330, 302]);
  for (let x = 44; x < 200; x += 5) g += line([[x, 304], [x - 9, 314 + rnd() * 4]], { w: 1, n: 1, o: .42 });
  const show = state === 'won' ? Math.min(wrong, 3) : wrong;
  for (let i = 0; i < show; i++) {
    seed = 101 + i * 977; // the same seed each time, so finished lines stay still
    g += `<g class="${fresh && state !== 'won' && i === show - 1 ? 'new' : ''}">${PARTS[i](state === 'lost' ? 'lost' : 'worry')}</g>`;
  }
  if (state === 'won') { seed = 5; g += `<g class="${fresh ? 'new' : ''}">${free()}</g>`; }
  $('art').innerHTML = GRAIN + `<g filter="url(#grain)">${g}</g>`;
}

/* ---------- The teacher's red pen ---------- */
const PRAISE = ['Good!', 'Neat work!', 'Well done!', 'Excellent!', 'Keep it up!'], TELLING = ['See me after class!', 'Stop talking!', 'Do it again!', 'Who sat next to you?', 'Pay attention!'];
const note = (x, y, size, text, turn, f) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${f}" font-size="${size}" fill="${RED}" transform="rotate(${turn} ${x} ${y})">${text}</text>`;
function drawMark(won, n) {
  seed = 19;
  const t = (won ? PRAISE : TELLING)[n % 5];
  $('mark').setAttribute('aria-label', t);
  $('mark').innerHTML = won
    ? line([[72, 566], [98, 602], [168, 514]], { c: RED, w: 6, a: 1.6, o: .75 }) + note(252, 578, 34, t, -8, 'Patrick Hand, cursive')
    : note(195, 570, 36, t, -5, 'Patrick Hand, cursive') + line([[80, 600], [306, 580]], { c: RED, w: 2.6, n: 2, o: .75 });
}

/* ---------- Playing ---------- */
let C; // the word being played: { word, tried, hint, given }
const bad = () => [...C.tried].filter(l => !C.word.includes(l));
const got = l => l === ' ' || C.tried.includes(l) || C.given === l;
const wrong = () => bad().length + (C.hint ? 1 : 0);
const state = () => [...C.word].every(got) ? 'won' : wrong() >= MAX ? 'lost' : 'on';

function newWord() {
  const busy = new Set(Object.values(S.cur).map(c => c.word)), pool = inSub(S.sub);
  let left = pool.filter(w => !S.seen.includes(w.word) && !busy.has(w.word)), again = false;
  if (!left.length) { // every word seen: start this subject again, but never with the word just played
    const last = C && C.word, names = new Set(pool.map(w => w.word));
    S.seen = S.seen.filter(w => !names.has(w) || w === last);
    left = pool.filter(w => w.word !== last && !busy.has(w.word));
    again = true;
  }
  const want = S.streak < 3 ? 1 : S.streak < 7 ? 2 : 3, near = Math.min(...left.map(w => Math.abs(w.lvl - want)));
  left = left.filter(w => Math.abs(w.lvl - want) === near);
  S.cur[S.sub] = { word: left[Math.floor(Math.random() * left.length)].word, tried: '', hint: false, given: '' };
  return again;
}

function play(sub) {
  S.sub = sub;
  let again = false;
  if (!S.cur[sub]) again = newWord();
  C = S.cur[sub];
  save();
  $('menu').hidden = true; $('game').hidden = false;
  render();
  $('say').textContent = `Clue: ${BY[C.word].clue}`;
  if (again) $('left').textContent = 'You have seen every word here. Starting again.';
}

function render(fresh) {
  const st = state(), n = wrong(), over = st !== 'on';
  $('sub').textContent = S.sub; $('streak').textContent = S.streak;
  drawArt(n, st, fresh);

  const parts = C.word.split(' '), long = Math.max(...parts.map(p => p.length));
  $('word').style.setProperty('--w', `min(37px, ${(98 / long).toFixed(2)}cqw)`);
  $('word').innerHTML = parts.map((p, k) => `<span>${[...p].map((l, i) => `<i style="--t:${(i * 7 + k) % 5 * .8 - 1.6}deg" class="${got(l) ? '' : 'miss'} ${l === 'G' ? 'g' : ''}">${got(l) || over ? l : ''}</i>`).join('')}</span>`).join('');
  $('word').setAttribute('aria-label', over ? C.word : [...C.word].map(l => l === ' ' ? 'space' : got(l) ? l : 'blank').join(', '));

  $('clue').textContent = BY[C.word].clue;
  $('keys').hidden = over; $('end').hidden = !over;
  if (over) {
    $('fact').textContent = BY[C.word].fact;
    drawMark(st === 'won', S.seen.length);
    return;
  }
  const more = MAX - n;
  $('left').textContent = more === 1 ? 'Last chance!' : `${more} wrong guesses left`;
  $('hint').disabled = C.hint || more === 1;
  $('hint').textContent = C.hint ? 'Letter used' : more === 1 ? 'Too late to show a letter' : 'Show a letter (costs one wrong)';
  document.querySelectorAll('#rows button').forEach((b, i) => {
    const l = b.dataset.l, hit = C.word.includes(l) && got(l), miss = C.tried.includes(l) && !hit;
    b.disabled = hit || miss; b.className = (miss ? 'bad ' : '') + (l === 'G' ? 'g' : '');
    b.setAttribute('aria-label', l + (hit ? ', right' : miss ? ', wrong' : ''));
    seed = 300 + i * 37;
    b.innerHTML = l + (hit ? `<svg viewBox="0 0 34 50" aria-hidden="true">${line(arc(17, 25, 15, 18, -1.2, 5.6), { w: 1.8, n: 2 })}</svg>` : miss ? `<svg viewBox="0 0 34 50" aria-hidden="true">${line([[6, 38], [28, 12]], { c: RED, w: 2.2, n: 2, a: .8, o: .8 })}</svg>` : '');
  });
}

function settle(before) {
  const st = state();
  if (st !== 'on') {
    const w = BY[C.word];
    S.seen.push(C.word);
    if (st === 'won') { S.streak++; S.best = Math.max(S.best, S.streak); if (!S.solved.includes(C.word)) S.solved.push(C.word); }
    else S.streak = 0;
    delete S.cur[S.sub];
    $('say').textContent = `${st === 'won' ? 'You got it' : 'Out of guesses. The word was'}: ${w.word}. ${w.fact}`;
  } else $('say').textContent = `${$('word').getAttribute('aria-label')}`;
  save();
  render(st === 'won' || wrong() > before);
  if (st !== 'on') $('next').focus({ preventScroll: true });
  else $('say').textContent = `${$('word').getAttribute('aria-label')}. ${$('left').textContent}`;
}
function guess(l) {
  if (!C || $('game').hidden || state() !== 'on' || C.tried.includes(l) || C.given === l) return;
  const before = wrong();
  C.tried += l;
  settle(before);
}
function hint() {
  if (state() !== 'on' || C.hint || wrong() >= MAX - 1) return;
  const open = [...new Set(C.word)].filter(l => !got(l)), before = wrong();
  C.given = open[Math.floor(Math.random() * open.length)];
  C.hint = true;
  settle(before);
}

function menu() {
  $('game').hidden = true; $('menu').hidden = false;
  $('subs').innerHTML = [...Object.keys(WORDS), ANY].map(s => {
    const all = inSub(s), done = all.filter(w => S.solved.includes(w.word)).length;
    return `<li><button data-s="${s}"><b>${s}</b><span>${S.cur[s] && (S.cur[s].tried || S.cur[s].hint) ? 'Carry on' : `${done} of ${all.length} solved`}</span></button></li>`;
  }).join('');
  $('best').textContent = S.best ? `Most in a row: ${S.best}` : '';
}

$('rows').innerHTML = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map(r => `<div class="row">${[...r].map(l => `<button data-l="${l}">${l}</button>`).join('')}</div>`).join('');
$('rows').onclick = e => { const b = e.target.closest('button'); if (b) guess(b.dataset.l); };
$('subs').onclick = e => { const b = e.target.closest('button'); if (b) play(b.dataset.s); };
$('hint').onclick = hint;
$('next').onclick = () => play(S.sub);
$('pick').onclick = $('change').onclick = menu;
addEventListener('keydown', e => { if (!e.ctrlKey && !e.metaKey && !e.altKey && /^[a-z]$/i.test(e.key)) guess(e.key.toUpperCase()); });

// Come back to an unfinished word, or choose a subject
if (S.sub && S.cur[S.sub]) play(S.sub); else menu();
}
