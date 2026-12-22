/* The thinking part of Sudoku: used to solve a puzzle and to explain the next step as a clue.
   A board is an array of 81 numbers, 0 for empty. Candidates are bits: 1 is bit 1, 9 is bit 9. */
const LOGIC = (() => {
  const nine = [0, 1, 2, 3, 4, 5, 6, 7, 8], order = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'last'];
  const boxes = ['top left', 'top middle', 'top right', 'middle left', 'middle', 'middle right', 'bottom left', 'bottom middle', 'bottom right'];
  const row = i => i / 9 | 0, col = i => i % 9, box = i => (i / 27 | 0) * 3 + (i % 9 / 3 | 0);
  const all = Array.from({ length: 81 }, (_, i) => i);
  const ROWS = nine.map(n => ({ kind: 'row', name: `the ${order[n]} row`, cells: all.filter(i => row(i) === n) }));
  const COLS = nine.map(n => ({ kind: 'column', name: `the ${order[n]} column`, cells: all.filter(i => col(i) === n) }));
  const BOXES = nine.map(n => ({ kind: 'box', name: `the ${boxes[n]} box`, cells: all.filter(i => box(i) === n) }));
  const UNITS = [...BOXES, ...ROWS, ...COLS];
  const PEERS = all.map(i => all.filter(j => j !== i && (row(i) === row(j) || col(i) === col(j) || box(i) === box(j))));
  const count = m => { let n = 0; for (; m; m &= m - 1) n++; return n; };
  const digits = m => nine.map(n => n + 1).filter(d => m >> d & 1);

  const candidates = b => b.map((v, i) => v ? 0 : PEERS[i].reduce((m, j) => m & ~(1 << b[j]), 1022));

  function single(c) { // a square that is settled: { cell, digit, text }
    for (const u of UNITS) for (let d = 1; d <= 9; d++) {
      const at = u.cells.filter(i => c[i] >> d & 1);
      if (at.length === 1 && u.kind === 'box') return { cell: at[0], digit: d, text: `Look at the yellow square. One number can go nowhere else in ${u.name}.` };
    }
    const cell = c.findIndex(m => m && !(m & m - 1));
    if (cell >= 0) return { cell, digit: digits(c[cell])[0], text: 'Look at the yellow square. Only one number can go there.' };
    for (const u of UNITS) for (let d = 1; d <= 9; d++) {
      const at = u.cells.filter(i => c[i] >> d & 1);
      if (at.length === 1) return { cell: at[0], digit: d, text: `Look at the yellow square. One number can go nowhere else in ${u.name}.` };
    }
  }

  const cut = (cells, mask, c) => cells.filter(i => c[i] & mask).map(i => [i, mask]);
  function* narrow(c) { // everything that rules numbers out without settling a square: { shade, text, out }
    for (const b of BOXES) for (const line of [...ROWS, ...COLS]) {
      const both = b.cells.filter(i => line.cells.includes(i));
      if (!both.length) continue;
      const boxRest = b.cells.filter(i => !both.includes(i)), lineRest = line.cells.filter(i => !both.includes(i));
      for (let d = 1; d <= 9; d++) {
        const m = 1 << d;
        if (!both.some(i => c[i] & m)) continue;
        const inBox = boxRest.some(i => c[i] & m), inLine = lineRest.some(i => c[i] & m);
        if (!inBox && inLine) yield { shade: b.cells, text: `In ${b.name}, ${d} must go in ${line.name}, so nowhere else in that ${line.kind}.`, out: cut(lineRest, m, c) };
        if (inBox && !inLine) yield { shade: line.cells, text: `In ${line.name}, ${d} must go in ${b.name}, so nowhere else in that box.`, out: cut(boxRest, m, c) };
      }
    }
    for (const u of UNITS) for (const i of u.cells) for (const j of u.cells) {
      if (j <= i || c[i] !== c[j] || count(c[i]) !== 2) continue;
      const out = cut(u.cells.filter(k => k !== i && k !== j), c[i], c), [a, b] = digits(c[i]);
      if (out.length) yield { shade: [i, j], text: `The shaded squares can only be ${a} and ${b}, so no other square in that ${u.kind} can.`, out };
    }
  }
  const apply = (c, steps) => { const n = [...c]; steps.forEach(s => s.out.forEach(([i, m]) => { n[i] &= ~m; })); return n; };

  /* The next thing to see on this board: any steps that rule numbers out, then the square they settle. */
  function next(board, plain) {
    const c = candidates(board), steps = [];
    let hit = single(c);
    while (!hit && !plain) {
      const step = narrow(apply(c, steps)).next().value;
      if (!step) return null;
      steps.push(step);
      hit = single(apply(c, steps));
    }
    if (!hit) return null;
    for (let i = steps.length - 1; i >= 0; i--) { // keep only the steps this square needs
      const fewer = steps.filter((_, k) => k !== i), n = apply(c, fewer);
      const stays = steps.slice(i + 1).every(s => s.shade.length !== 2 || n[s.shade[0]] === n[s.shade[1]] && count(n[s.shade[0]]) === 2);
      const h = stays && single(n);
      if (h && h.cell === hit.cell) { steps.splice(i, 1); hit = h; }
    }
    return { ...hit, steps };
  }
  function solve(puzzle, plain) { // plain: without ruling numbers out first
    const b = [...puzzle];
    let hard = 0;
    while (b.includes(0)) { const n = next(b, plain); if (!n) return null; if (n.steps.length) hard++; b[n.cell] = n.digit; }
    return { board: b, hard };
  }
  return { PEERS, candidates, next, solve };
})();
