/* The rules of Ball Drop, with no drawing: the tower for each level, and what happens in each moment.
   Layers count from the top. Every layer is a ring of 8 pieces; the ball always comes down at the front. */
const TOWER = (() => {
  const PIECES = 8, SLICE = Math.PI * 2 / PIECES, FRONT = Math.PI / 2;
  const TWIST = -.1;     // each layer sits a little further round than the one above
  const PACE = .1;       // seconds for each layer while smashing
  const EDGE = .07;      // touching only the edge of a black piece is forgiven
  const HOP = .56, HIGH = 46, FALL = 620;

  function lay(level, salt) {
    let seed = level * 7919 + salt * 104729 + 13;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 5; i++) rnd();
    const size = Math.min(36 + level * 4, 100), layers = [];
    while (layers.length < size) {
      const most = Math.min(2 + level / 4, 5), n = layers.length < 4 ? 0 : 1 + Math.floor(rnd() * most);
      const first = Math.floor(rnd() * PIECES), split = n > 1 && rnd() < .35, black = [];
      for (let k = 0; k < n; k++) black.push((first + k + (split && k >= n / 2 ? 2 : 0)) % PIECES);
      const run = n ? 4 + Math.floor(rnd() * 5) : 4;
      for (let k = 0; k < run && layers.length < size; k++) layers.push(black);
    }
    return { level, layers, speed: Math.min(1.05 + level * .06, 2.2) };
  }
  function build(level) { // the same level always gives the same tower, and never one that falls to a thumb held down
    for (let salt = 0; ; salt++) {
      const t = lay(level, salt);
      let easy = 0;
      for (let k = 0; k < 24; k++) if (t.layers.every((black, i) => !under(t, i, k * Math.PI / 12 + t.speed * PACE * i).black)) easy++;
      if (easy <= 1) return t;
    }
  }
  const start = (level, points = 0) => ({ ...build(level), from: points, points, top: 0, angle: 0, combo: 0, h: 0, hop: 0, wait: 0, held: false, over: '' });

  const turn = x => (x % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  function under(g, i, angle = g.angle) { // which piece of layer i is under the ball, and whether it is black
    const at = turn(FRONT - angle - i * TWIST) / SLICE, piece = Math.floor(at) % PIECES, black = g.layers[i], off = (at - Math.floor(at)) * SLICE;
    const near = off < EDGE ? (piece + 7) % PIECES : off > SLICE - EDGE ? (piece + 1) % PIECES : piece;
    return { piece, black: black.includes(piece) && black.includes(near) };
  }
  /* Moves the game on by dt seconds. Returns the layer that broke, if one did. */
  function step(g, dt) {
    g.angle += g.speed * dt;
    if (!g.held) {
      g.combo = 0; g.wait = 0;
      g.hop += dt / HOP;
      g.h = HIGH * Math.abs(Math.sin(Math.PI * g.hop));
      return;
    }
    g.wait -= dt;
    g.h = Math.max(0, g.h - FALL * dt);
    if (g.h || g.wait > 0) return;
    if (g.top === g.layers.length) { g.over = 'won'; return; }
    if (under(g, g.top).black) { g.over = 'lost'; return; }
    g.combo++;
    g.points += Math.min(1 + Math.floor(g.combo / 5), 8);
    g.wait = PACE;
    return g.top++;
  }
  const hold = g => { g.held = true; };
  const release = g => { if (g.held) { g.held = false; g.hop = 0; } };
  return { PIECES, SLICE, TWIST, PACE, start, step, under, hold, release };
})();
