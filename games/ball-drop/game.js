{
const $ = id => document.getElementById(id);
const { PIECES, SLICE, TWIST } = TOWER;

/* ---------- Saved progress (stays on this phone) ---------- */
const KEY = 'mako-ball-drop';
let S = { level: 1, points: 0, best: 0, far: 1 }; // points are the ones brought into this level
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

let G = TOWER.start(S.level, S.points), page = 'menu';
let seen = 0;        // how far down the picture has scrolled, in layers
let bits = [], squash = 0, pop = 0;

/* ---------- Coloured pencils ---------- */
const PENCIL = '#3b3a3d', RED = '#d3261c', PAPER = '#fbf8ef';
const COLOURS = [['#ff6a3d', '#d9481b'], ['#ffc145', '#d99a1c'], ['#4fb3a5', '#2f8b7e'], ['#5b9bd5', '#3a76ad'], ['#a884c9', '#7f5aa3']], BLACK = ['#2f2e31', '#111110'];
const canvas = $('tower'), ctx = canvas.getContext('2d');
let W = 0, H = 0, scale = 1, sharp = 2, inks = {};
function texture(size, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'));
  return ctx.createPattern(c, 'repeat');
}
function shaded(colour, light) { // a flat colour with pencil strokes over it
  return texture(64, c => {
    c.fillStyle = colour; c.fillRect(0, 0, 64, 64);
    c.strokeStyle = light; c.lineWidth = 1.7;
    for (let x = -64; x < 64; x += 5.82) { c.globalAlpha = .25 + (x * x * 7 % 11) / 40; c.beginPath(); c.moveTo(x, 64); c.lineTo(x + 64, 0); c.stroke(); }
  });
}
function grain(colour) { // a line that skips a little, like lead on paper
  return texture(96, c => {
    c.fillStyle = colour; c.fillRect(0, 0, 96, 96);
    c.globalCompositeOperation = 'destination-out';
    let s = 9;
    for (let i = 0; i < 1500; i++) { s = s * 16807 % 2147483647; const x = s % 96; s = s * 16807 % 2147483647; c.fillRect(x, s % 96, 1.3, 1.3); }
  });
}
function mix() {
  inks = { line: grain(PENCIL), red: grain(RED), black: [shaded(BLACK[0], '#ffffff66'), shaded(BLACK[1], '#ffffff22')], colours: COLOURS.map(([a, b]) => [shaded(a, '#ffffffbb'), shaded(b, '#00000055')]) };
}

/* ---------- Drawing ---------- */
const RX = 112, RY = 33, THICK = 15, GAP = 21, BALL = 17;
const wide = 330;  // the drawing is this wide, whatever the screen
let CX = wide / 2, TOP = 120;
function fit() {
  const box = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, sharp);
  if (!box.width || !box.height) return;
  scale = Math.min($('stage').clientWidth / wide, 1.25);
  canvas.width = Math.round(box.width * dpr); canvas.height = Math.round(box.height * dpr);
  W = box.width / scale; H = box.height / scale; CX = W / 2;
  TOP = Math.min(150, Math.max(92, H * .27));
  ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
  ctx.lineJoin = ctx.lineCap = 'round';
  mix();
  draw();
}
function ink(w = 1.7, style = inks.line) { ctx.strokeStyle = style; ctx.lineWidth = w; ctx.stroke(); }
const colour = i => inks.colours[Math.floor(i / 7 + G.level) % COLOURS.length];

function layer(i, y, whole) {
  const spin = G.angle + i * TWIST, inner = whole ? .3 : .72;
  const lines = new Path2D(), sides = [new Path2D(), new Path2D()], faces = [new Path2D(), new Path2D()]; // [coloured, black]
  const add = (paths, draw) => { const p = new Path2D(); draw(p); p.closePath(); paths.addPath(p); lines.addPath(p); };
  for (let n = 0; n < PIECES; n++) {
    const a = ((spin + n * SLICE) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2), b = a + SLICE - .05, k = +G.layers[i].includes(n);
    for (const [from, to] of [[a, Math.min(b, Math.PI)], [Math.PI * 2, b]]) // only the front has a side to see
      if (to - from > .01) add(sides[k], p => { p.ellipse(CX, y, RX, RY, 0, from, to); p.ellipse(CX, y + THICK, RX, RY, 0, to, from, true); });
    if (whole || Math.sin(a) > -.1 || Math.sin(b) > -.1) add(faces[k], p => { p.ellipse(CX, y, RX, RY, 0, a, b); p.ellipse(CX, y, RX * inner, RY * inner, 0, b, a, true); });
  }
  if (whole) { ctx.beginPath(); ctx.ellipse(CX, y + 3, RX * .32, RY * .32, 0, 0, 7); ctx.fillStyle = '#57534c'; ctx.fill(); }
  [colour(i), inks.black].forEach(([face, side], k) => { ctx.fillStyle = side; ctx.fill(sides[k]); ctx.fillStyle = face; ctx.fill(faces[k]); });
  ctx.strokeStyle = inks.line; ctx.lineWidth = whole ? 1.7 : 1.25; ctx.stroke(lines);
}
function floor(y) { // the paper plate under the tower
  ctx.beginPath(); ctx.ellipse(CX, y + 6, RX * 1.2, RY * 1.2, 0, 0, 7); ctx.fillStyle = '#e9e2d0'; ctx.fill(); ink(1.6);
  ctx.beginPath(); ctx.ellipse(CX, y, RX * 1.2, RY * 1.2, 0, 0, 7); ctx.fillStyle = '#f6f1e4'; ctx.fill(); ink(1.8);
}
function pole(y) {
  const top = 14;
  ctx.beginPath(); ctx.moveTo(CX - 17, top); ctx.lineTo(CX - 17, y); ctx.ellipse(CX, y, 17, 6, 0, Math.PI, 0, true); ctx.lineTo(CX + 17, top); ctx.closePath();
  ctx.fillStyle = '#e9e2d0'; ctx.fill(); ink(1.8);
  ctx.beginPath(); ctx.ellipse(CX, top, 17, 6, 0, 0, 7); ctx.fillStyle = '#f6f1e4'; ctx.fill(); ink(1.5);
}
function ball(y) {
  const flat = G.over === 'lost' ? .72 : G.held ? 1.1 : 1 - .22 * squash;
  ctx.save();
  ctx.translate(CX, y + BALL * (1 - flat)); ctx.scale(1 / Math.sqrt(flat), flat);
  ctx.beginPath(); ctx.arc(0, 0, BALL, 0, 7); ctx.fillStyle = RED; ctx.fill(); ink(2);
  ctx.beginPath(); ctx.ellipse(-6, -7, 4.5, 3, -.5, 0, 7); ctx.fillStyle = '#ffffffd9'; ctx.fill();
  ctx.restore();
}
function rays(y, from, to, colours) {
  for (const t of [-2.75, -2.3, -.84, -.39]) {
    ctx.beginPath(); ctx.moveTo(CX + from * Math.cos(t), y + from * .9 * Math.sin(t)); ctx.lineTo(CX + to * Math.cos(t), y + to * .9 * Math.sin(t)); ink(2.6, colours);
  }
}
function draw() {
  if (!W) return;
  ctx.clearRect(0, 0, W, H);
  const n = G.layers.length, rise = i => TOP + (i - seen) * GAP;
  const last = Math.min(n - 1, Math.ceil((H - TOP - RY) / GAP + seen));
  if (last === n - 1) floor(rise(n) - 2);
  for (let i = last; i >= G.top; i--) layer(i, rise(i), i === G.top);
  const y = rise(G.top);
  pole(y);
  for (const b of bits) {
    ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.globalAlpha = Math.min(1, b.life * 2.5);
    ctx.beginPath(); ctx.moveTo(-23, -2); ctx.lineTo(18, -5); ctx.lineTo(24, 9); ctx.lineTo(-15, 15); ctx.closePath(); ctx.fillStyle = b.c[1]; ctx.fill(); ink(1.4);
    ctx.beginPath(); ctx.moveTo(-23, -8); ctx.lineTo(18, -11); ctx.lineTo(24, 3); ctx.lineTo(-15, 9); ctx.closePath(); ctx.fillStyle = b.c[0]; ctx.fill(); ink(1.5);
    ctx.restore();
  }
  const by = y + 24 - BALL - G.h;
  if (G.held && !G.over) for (const [x, up] of [[-11, 58], [-4, 80], [5, 66], [12, 88]]) { ctx.beginPath(); ctx.moveTo(CX + x, by - up); ctx.lineTo(CX + x, by - 24); ink(2, x % 2 ? inks.red : inks.line); }
  if (G.over === 'lost') rays(by, 28, 46, inks.red);
  ball(by);
  if (G.combo > 4 && G.held && !G.over) {
    ctx.save(); ctx.translate(Math.min(CX + RX + 30, W - 26), y + 86); ctx.rotate(-.16); ctx.scale(1 + pop * .25, 1 + pop * .25);
    ctx.font = '30px "Gochi Hand", cursive'; ctx.textAlign = 'center'; ctx.lineWidth = 6; ctx.strokeStyle = PAPER; ctx.strokeText('x' + G.combo, 0, 0); ctx.fillStyle = RED; ctx.fillText('x' + G.combo, 0, 0);
    ctx.restore();
  }
}

/* ---------- Every frame ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function smash(i) {
  pop = 1;
  const y = TOP + (i - seen) * GAP;
  for (let n = 0; n < (calm ? 2 : 5); n++) {
    const t = Math.PI * (n + Math.random()) / (calm ? 2 : 5), side = Math.cos(t);
    bits.push({ x: CX + side * 80, y: y - 4, vx: side * 260 + (Math.random() - .5) * 80, vy: -300 - Math.random() * 180, r: side, spin: side * 7, life: .9, c: G.layers[i].length && n === 0 ? inks.black : colour(i) });
  }
  if (bits.length > 40) bits.splice(0, bits.length - 40);
}
let then = 0, spare = 0, slow = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min((now - then) / 1000, .05);
  then = now;
  slow = dt > .024 ? slow + 1 : Math.max(0, slow - 1);
  if (slow > 40 && sharp > 1) { sharp -= .5; slow = 0; fit(); } // an older phone gets a softer picture and a smoother game
  if (G.over && !bits.length && Math.abs(G.top - seen) < .01) return;
  spare += dt;
  while (spare > 0) {
    spare -= 1 / 120;
    if (G.over) continue;
    const low = G.h, i = TOWER.step(G, 1 / 120);
    if (i !== undefined) smash(i);
    if (!G.held && low < 6 && G.h >= low) squash = 1;
    if (G.over) end();
  }
  seen += (G.top - seen) * (1 - Math.exp(-dt * 16));
  squash = Math.max(0, squash - dt * 9); pop = Math.max(0, pop - dt * 10);
  for (const b of bits) { b.vy += 1300 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.spin * dt; b.life -= dt; }
  bits = bits.filter(b => b.life > 0);
  if (page === 'play') { $('points').textContent = G.points; $('bar').firstChild.style.transform = `scaleX(${G.top / G.layers.length})`; }
  draw();
}

/* ---------- Pages ---------- */
function show(p) {
  page = p;
  const menu = p === 'menu', over = p === 'over';
  $('words').hidden = !menu;
  $('top').hidden = $('bar').hidden = menu;
  $('verdict').hidden = !over;
  $('go').hidden = p === 'play';
  $('first').hidden = p === 'play' || S.level === 1 || G.over === 'won';
  document.querySelector('.page').classList.toggle('playing', p === 'play');
  $('level').textContent = G.level; $('points').textContent = G.points;
  if (menu) { $('line').textContent = S.best ? `Best: level ${S.far}, ${S.best} point${S.best > 1 ? 's' : ''}` : ''; $('go').textContent = S.level > 1 ? `Play level ${S.level}` : 'Play'; }
  if (p === 'play') $('line').textContent = 'Hold anywhere to smash down';
  if (over) {
    const won = G.over === 'won', share = Math.floor(G.top / G.layers.length * 100);
    $('verdict').textContent = won ? pickWord() : 'Ouch! Black.';
    $('line').textContent = won ? `Level ${G.level} is down. ${G.points} points so far.` : `You broke ${share}% of the tower.`;
    $('go').textContent = won ? `Play level ${S.level}` : `Try level ${G.level} again`;
  }
  fit();
}
const pickWord = () => ['Smashed it!', 'Very good!', 'All the way!', 'Well done!'][G.level % 4];
function end() {
  S.best = Math.max(S.best, G.points);
  if (G.over === 'won') { S.level = G.level + 1; S.points = G.points; S.far = Math.max(S.far, S.level); $('bar').firstChild.style.transform = 'none'; }
  save();
  ready = performance.now() + 450; // a thumb still tapping must not press the button that appears under it
  show('over');
}
let ready = 0;
function play() {
  if (performance.now() < ready) return;
  G = TOWER.start(S.level, S.points);
  seen = 0; bits = [];
  $('bar').firstChild.style.transform = 'scaleX(0)';
  show('play');
}

/* ---------- Taps and keys ---------- */
const sheet = document.querySelector('.page');
const press = () => { if (page === 'play' && !G.over) { if (G.top < 1) $('line').textContent = 'Let go before a black piece'; TOWER.hold(G); } };
const lift = () => { if (page === 'play') TOWER.release(G); };
sheet.addEventListener('pointerdown', e => { if (!e.target.closest('button, a')) press(); });
for (const type of ['pointerup', 'pointercancel', 'blur']) addEventListener(type, lift);
sheet.addEventListener('contextmenu', e => { if (page === 'play') e.preventDefault(); });
document.addEventListener('visibilitychange', lift);
addEventListener('keydown', e => {
  if (![' ', 'ArrowDown', 'Enter'].includes(e.key) || page !== 'play' || e.target.closest('button, a')) return;
  e.preventDefault();
  if (!e.repeat) press();
});
addEventListener('keyup', lift);
$('go').onclick = () => { $('go').blur(); play(); };
$('first').onclick = () => { if (performance.now() < ready) return; S.level = 1; S.points = 0; save(); play(); };
$('back').onclick = () => { G = TOWER.start(S.level, S.points); seen = 0; bits = []; show('menu'); };

new ResizeObserver(fit).observe($('stage'));
show('menu');
document.fonts?.ready.then(draw);
requestAnimationFrame(frame);
}
