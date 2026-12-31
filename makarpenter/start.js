const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], TEL = '263774759835', MAIL = 'tinashemako.tm@gmail.com';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const count = (n) => { try { window.goatcounter.count({ path: n, title: n, event: true }); } catch (e) { /* counter blocked */ } };
// designs in the shop: name, category, and the mix of colours to begin with
const LIKE = { ashop: ['Clothes and shoe shop with a counter', 'Shop', 1], akit: ['Dark wood kitchen with cream drawers', 'Kitchen', 1], atv: ['TV wall with a hidden bar', 'Living room', 1], award: ['Wall of lit glass wardrobes', 'Wardrobe', 5], arec: ['Slatted reception desk with drawers', 'Office', 1, 'rec'], adress: ['Dressing room with a drawer island', 'Wardrobe', 1, 'walk'], ahome: ['Home office with bookcases', 'Office', 0], ahall: ['Storage bench and coat rack', 'Other', 7], redkitchen: ['Red kitchen', 'Kitchen', 2], kitchen: ['Walnut kitchen with a marble island', 'Kitchen', 5], ksage: ['Sage green classic kitchen', 'Kitchen', 0], koak: ['Pale oak kitchen', 'Kitchen', 7], outkitchen: ['Outdoor kitchen and bar', 'Outdoor', 1, 'okit'], wardrobe: ['Walnut wardrobe', 'Wardrobe', 5], walkin: ['Walk-in dressing room', 'Wardrobe', 1, 'walk'], bookshelf: ['Oak bookcase', 'Bookshelf', 7], tv: ['Floating TV unit', 'Living room', 3], living: ['Living room with a marble TV wall', 'Living room', 1], bath: ['Bathroom with a floating vanity', 'Bathroom', 1], tdesk: ['Writing desk', 'Office', 5, 'wall'], office: ['Private office', 'Office', 5], reception: ['Reception desk', 'Office', 1, 'rec'], deli: ['Food shop', 'Shop', 8], coffee: ['Coffee shop', 'Shop', 3], bedroom: ['Bedroom with a padded wall', 'Bedroom', 1], child: ["Child's room with an arched bed", 'Bedroom', 7, 'child'], dining: ['Green dining room', 'Table', 8], boardroom: ['Boardroom', 'Office', 5, 'board'], boutique: ['Clothes boutique', 'Shop', 1], salon: ['Hair and beauty salon', 'Other', 6], jewel: ['Jewellery kiosk for a mall', 'Shop', 8, 'kiosk'], perfume: ['Perfume kiosk for a mall', 'Shop', 9, 'kiosk'], restaurant: ['Restaurant', 'Restaurant', 8, 'seat'], bar: ['Hotel bar', 'Restaurant', 8], canteen: ['Canteen', 'Restaurant', 7, 'serve'], gazebo: ['Garden gazebo', 'Outdoor', 2, 'gaz'], pergola: ['Pergola for outdoor dinners', 'Outdoor', 1], tdining: ['Dining table with brass legs', 'Table', 1], tcoffee: ['Pair of coffee tables', 'Table', 1, 'round'], tconsole: ['Hall table with curved ends', 'Table', 5], cabinet: ['Drinks cabinet', 'Other', 8], sbench: ['Shoe bench with a cushion', 'Other', 7], srack: ['Tall slim shoe rack', 'Other', 7], shall: ['Hall unit with a bench and pegs', 'Other', 7], shouse: ['Child\'s shoe house', 'Other', 7], snest: ['Four nested tables', 'Table', 7], sstack: ['Twisted board stool', 'Other', 7], sflare: ['Flared stool', 'Other', 7], ssaddle: ['Curved stool with bent legs', 'Other', 7], slaptop: ['Laptop stand', 'Other', 7], sphone: ['Phone stand and pen block', 'Other', 7], shead: ['Headphone stand', 'Other', 7], stray: ['Tray for keys and a watch', 'Other', 7], skey: ['Key shelf', 'Other', 7] };
const OLD = { kitchen: 'Kitchen', wardrobe: 'Wardrobe', bedroom: 'Bedroom', living: 'Living room', tables: 'Table', office: 'Office', shop: 'Shop', mall: 'Shop', places: 'Restaurant', small: 'Other', outdoor: 'Outdoor', other: 'Other' };

const KEY = 'makarpenter-brief';
let S = { cat: '', cats: {}, unit: 1, like: '', ref: '', name: '', phone: '', place: '', by: '', more: '', who: '', need: '' }, sur = 0;
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && (!o.cat || BR.CATS[o.cat])) S = { ...S, ...o }; } catch (e) { /* first visit or private window */ }
{ const h = location.hash.slice(1), l = h.startsWith('like-') && LIKE[h.slice(5)], c = l ? l[1] : OLD[h]; if (c) { const s = cats(c); S.cat = c; if (l && S.like !== l[0]) { S.like = l[0]; s.col = [...mixes(c)[l[2]][1]]; if (l[3]) s.shape = l[3]; } } }
if (!S.ref) { const d = new Date(), p = (n) => String(n).padStart(2, '0'); S.ref = `DB-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${Array.from({ length: 3 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('')}`; }
function cats(c) { return (S.cats[c] = S.cats[c] || BR.blankCat(c)); }
function mixes(c) { return BR.CATS[c].mixes ? BR.OUTMIX : BR.MIXES; }
const cat = () => BR.CATS[S.cat], st = () => cats(S.cat);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private window */ } };

// ------------------------------------------------------------- sizes and units
const put = (mm) => (mm ? String(+(mm / S.unit).toFixed(3)) : ''), U = () => ({ 1: 'mm', 10: 'cm', 1000: 'm' })[S.unit];
const get = (v) => { const n = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return n > 0 ? Math.round(n * S.unit) : 0; };
const inUnit = (t) => (S.unit === 1 ? t : t.replace(/\b\d{1,2} \d{3}\b|\b\d{3,4}\b/g, (n) => +(parseInt(n.replace(' ', ''), 10) / S.unit).toFixed(2)));

// --------------------------------------------------------------------- drawings
function plan(sh, letters, side) {
  const p = sh[2], big = !!letters, flip = side === 'left', X = (x) => (flip ? 200 - x : x), m = big ? st().m : {}; let s = '';
  if (!p.open && !p.q) s += '<path class="r" d="M20 134V18H180V134"/>';
  for (const [x, y, w, h] of p.r || []) s += `<rect class="f" x="${flip ? 200 - x - w : x}" y="${y}" width="${w}" height="${h}"/>`;
  for (const [x, y, a, b] of p.o || []) s += `<ellipse class="f" cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`;
  for (const [x, y] of p.dots || []) s += `<circle class="f" cx="${x}" cy="${y}" r="7"/>`;
  if (p.poly) s += `<polygon class="f" points="${p.poly}"/>`; if (p.slat) { const [x, y, w, h] = p.slat; s += `<rect class="r" x="${x}" y="${y}" width="${w}" height="${h}"/>`; for (let i = 0; i < 9; i++) s += `<rect class="f" x="${x + 4 + (i * (w - 12)) / 8}" y="${y}" width="4" height="${h}"/>`; }
  if (p.q) s += '<path class="r dash" d="M52 34h64v30h34v52H52z"/><text class="q" x="92" y="98" text-anchor="middle">?</text>';
  if (big && !p.open) s += services(m);
  if (big) p.d.forEach(([k, x1, y1, x2, y2], i) => { const a = X(x1), b = X(x2), up = x1 === x2, mx = (a + b) / 2, my = (y1 + y2) / 2, t = up ? `M${a - 3} ${y1}h6M${a - 3} ${y2}h6` : `M${a} ${y1 - 3}v6M${b} ${y1 - 3}v6`; const key = (flip && BR.turned[k]) || k, v = m[key] ? put(m[key]).replace(/\B(?=(\d{3})+$)/, ' ') : '', hw = v ? 5 + v.length * 2.9 : 7.5, tx = Math.min(200 - hw, Math.max(hw, mx)); s += `<g data-dim="${key}"><path class="d" d="M${a} ${y1}L${b} ${y2}${t}"/><rect class="b" x="${tx - hw}" y="${my - 7.5}" width="${hw * 2}" height="15" rx="7.5"/><text x="${tx}" y="${my + 3.6}" text-anchor="middle">${v || 'ABCDEFG'[i]}</text></g>`; });
  return `<svg viewBox="${big ? '-2 -4 204 142' : '10 8 180 134'}" aria-hidden="true">${s}</svg>`;
}
// doors, windows and services on the plan. "From left" is as you stand in the room facing that wall.
function services(m) {
  return st().things.map((t) => {
    const side = t.wall === 'left' || t.wall === 'right', run = side ? 116 : 160, long = (side ? m.L || m.R : m.W) || (side ? 3600 : 4400), k = run / long, w = Math.min(run, Math.max(9, (t.w || 0) * k)), at = Math.min(run - w, (t.x || 0) * k);
    const g = { back: `translate(${20 + at} 18)`, right: `translate(180 ${18 + at}) rotate(90)`, front: `translate(${180 - at} 134) rotate(180)`, left: `translate(20 ${134 - at}) rotate(-90)` }[t.wall];
    const d = { Door: `<path class="gap" d="M0 0H${w}"/><path class="s" d="M0 0V${w}A${w} ${w} 0 0 0 ${w} 0"/>`, Window: `<path class="gap" d="M0 0H${w}"/><path class="s" d="M0 -1.8H${w}V1.8H0z"/>`, 'Water point': '<circle class="w" cx="4.5" cy="5" r="4.5"/>', Socket: '<path class="k" d="M0 1h9v7H0z"/>', Pillar: `<path class="k" d="M0 0h${w}v${Math.max(7, (t.dp || 0) * k)}H0z"/>` }[t.what];
    return `<g class="sv" transform="${g}">${d}</g>`;
  }).join('') + (st().things.some((t) => t.wall === 'front') ? '<path class="fw" d="M20 134H180"/>' : '');
}
const redraw = () => { const e = $('#map'); if (e) { const n = $('.now', e), k = n && n.dataset.dim, c = cat(), s = st(); e.innerHTML = plan(BR.shape(S.cat, s.shape), true, c.side && c.side.includes(s.shape) ? s.side : ''); if (k) $$('[data-dim]', e).forEach((g) => g.classList.toggle('now', g.dataset.dim === k)); } };
const LOOK = {
  Flat: '', Frame: '<path d="M14 14h32v52H14z"/>', Grooved: '<path d="M16 6v68M23 6v68M30 6v68M37 6v68M44 6v68"/>', Fluted: '<path d="M11 6v68M14 6v68M17 6v68M20 6v68M23 6v68M26 6v68M29 6v68M32 6v68M35 6v68M38 6v68M41 6v68M44 6v68M47 6v68M50 6v68"/>', Arched: '<path d="M14 66V28a16 16 0 0 1 32 0v38z"/>', Glass: '<path d="M14 14h32v52H14zM18 40l14-22M22 50l20-30"/>',
  'Long bar': '<path class="t" d="M46 20v40"/>', 'Short bar': '<path class="t" d="M46 34v12"/>', Knob: '<circle class="k" cx="45" cy="40" r="3"/>', 'Cut-out grip': '<path class="k" d="M20 6h20a10 7 0 0 1-20 0z"/>', 'Push to open': '<path d="M38 40h12M46 36l4 4-4 4"/>',
};
const look = (n) => (n in LOOK ? `<svg viewBox="0 0 60 80" aria-hidden="true"><path d="M8 6h44v68H8z"/>${LOOK[n]}</svg>` : '');
const paint = (n) => { if (n === '?') return 'background:repeating-linear-gradient(45deg,#fff 0 5px,#d9dcdf 5px 10px)'; const c = BR.C[n]; if (!c) return `background:${n}`; if (c.w) { const [a, b, d] = c.w; return `background:repeating-linear-gradient(91deg,transparent 0 3px,${a}30 4px 5px,transparent 6px 11px,${d}40 12px 14px,transparent 15px 17px),linear-gradient(92deg,${b},${d}cc 30%,${b} 45%,${a}aa 62%,${b} 75%,${d}bb),${b}`; } if (c.m) { const [a, b] = c.m; return `background:linear-gradient(118deg,transparent 28%,${b} 30%,transparent 33% 61%,${b}99 62.5%,transparent 66%),linear-gradient(152deg,transparent 46%,${b}88 48%,transparent 51%),${a}`; } if (c.g === 'Metal') return `background:linear-gradient(100deg,${c.c},#ffffff99 45%,${c.c} 60%),${c.c}`; return `background:${c.c}`; };
const nameOf = (v) => (v === '?' ? 'Your advice' : v[0] === '#' ? `Own colour, close to ${BR.near(v).toLowerCase()}` : v);

// ------------------------------------------------------------- the one picture
// Each room is stored as light only. The colours are put on here, so any mix can be shown.
const P = { id: '', want: '', d: null, busy: 0 }, cv = $('#pic'), cx = cv.getContext('2d', { willReadFrequently: true });
window.ZD = window.ZD || {}; window.ZS = window.ZS || {};
const LIN = Float32Array.from({ length: 256 }, (_, i) => (i / 255 <= 0.04045 ? i / 255 / 12.92 : ((i / 255 + 0.055) / 1.055) ** 2.4));
const OUT = Uint8ClampedArray.from({ length: 4096 }, (_, i) => { let x = (i / 4095) * 2; if (x > 0.62) x = 0.62 + 0.38 * (1 - Math.exp(-(x - 0.62) / 0.38)); return 255 * (x <= 0.0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - 0.055) + 0.5; });
const tone = (h) => [1, 3, 5].map((i) => LIN[parseInt(h.slice(i, i + 2), 16)]);
function scene() { const c = cat(), s = st(), id = c.scene[s.shape] || c.pic; return { id, flip: !!(c.side && c.side.includes(s.shape) && s.side === 'left' && c.scene[s.shape]), exact: !!c.scene[s.shape] }; }
// A small version of every shape comes first (one light file per category), so the room changes at once. The sharp one follows.
const FILES = {}, file = (n, tries = 2) => (FILES[n] = FILES[n] || new Promise((ok, no) => { const t = (k) => { const s = document.createElement('script'); s.src = `z/${n}.js`; s.onload = ok; s.onerror = () => { s.remove(); if (k > 1) setTimeout(t, 1200, k - 1); else { delete FILES[n]; no(); } }; document.head.append(s); }; t(tries); }));
async function show(id, set, sharp) {
  const im = await Promise.all(set.map((u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; }))); if (P.want !== id || (P.id === id && P.sharp >= sharp)) return;
  const w = sharp ? (innerWidth < 700 ? 900 : 1200) : 400, h = w * 0.8, n = w * h, t = document.createElement('canvas'), q = t.getContext('2d', { willReadFrequently: true }), px = (i, sy, sh) => { t.width = w; t.height = h; q.drawImage(i, 0, sy, i.width, sh, 0, 0, w, h); return q.getImageData(0, 0, w, h).data; };
  const W = px(im[0], 0, im[0].height), K = px(im[1], 0, im[1].height), A = px(im[2], 0, im[2].height), B = px(im[3], 0, im[3].height), g = im[4].height / 2, G = px(im[4], 0, g), V = px(im[4], g, g);
  P.raw = { w, h, n, W, K, A, B, G, V }; P.id = id; P.fr = null; fronts(id); P.sharp = sharp; cv.width = w; cv.height = h; P.out = cx.createImageData(w, h); cv.dataset.room = id; P.look = null; draw(); cv.classList.remove('wait');
}
function load(id) {
  P.want = id; if (P.id === id && P.sharp) { if (!P.fr) fronts(id); return draw(); } if (P.id !== id) cv.classList.add('wait');
  if (ZD[id]) return void show(id, ZD[id], 1).catch(() => {});
  const small = 's-' + S.cat.toLowerCase().replace(/ /g, '-');
  file(small).then(() => ZD[id] || (ZS[id] && show(id, ZS[id], 0))).catch(() => {}).then(() => file(id)).then(() => show(id, ZD[id], 1)).catch(() => {});
}
// door style, handles and surface are worked into the light of the picture, before the colours go on
const ZFILE = () => 'd-' + S.cat.toLowerCase().replace(/ /g, '-');
function fronts(id) { file(ZFILE()).then(() => { const f = window.ZF && ZF[id]; if (!f || P.id !== id) return; const i = new Image(); i.onload = () => { if (P.id !== id) return; const { w, h } = P.raw, t = document.createElement('canvas'), q = t.getContext('2d', { willReadFrequently: true }); t.width = w; t.height = h; q.imageSmoothingEnabled = false; q.drawImage(i, 0, 0, w, h); const a = q.getImageData(0, 0, w, h).data, N = new Uint8Array(w * h); for (let k = 0; k < N.length; k++) N[k] = a[k * 4]; P.fr = { id, d: f.d, N }; P.look = null; draw(); caption(); }; i.src = f.id; }).catch(() => {}); }
function dress() {
  const o = st().opt, sheen = { 'High gloss': 1, 'Clear varnish': 1, Matt: -1, 'Natural oil': -1, Painted: -2 }[o.sheen] || 0, key = [P.id, P.sharp, !!P.fr, o.style, o.grip, sheen].join('|');
  if (P.look === key) return; P.look = key; const R0 = P.raw; P.d = R0; if (!o.style && !o.grip && !sheen) return;
  P.d = FRONTS.apply(R0, P.fr && P.fr.id === P.id ? P.fr : null, o.style, o.grip, sheen, S.cat === 'Table' || S.cat === 'Outdoor');
}
function draw() { if (P.busy) return; P.busy = requestAnimationFrame(() => { P.busy = 0; if (S.cat && P.raw) dress(); if (S.cat && P.d) colour(st().col, scene().flip); }); }
function colour(col, flip) {
  const { w, h, n, W, K, A, B, G, V } = P.d, o = P.out.data, T = col.map((v, i) => { const c = BR.C[v === '?' ? BR.MIXES[1][1][i] : v], t = new Float32Array(768), tame = 0.8 + 0.2 * Math.min(1, BR.light(v === '?' ? BR.MIXES[1][1][i] : v) / 0.5); for (let j = 0; j < 256; j++) { const x = j / 255; let r; if (c && c.w) { const [a, b, d] = c.w.map(tone); r = x < 0.5 ? a.map((p, k) => p + (b[k] - p) * x * 2) : b.map((p, k) => p + (d[k] - p) * (x * 2 - 1)); } else if (c && c.m) { const [a, b] = c.m.map(tone); r = a.map((p, k) => p + (b[k] - p) * x); } else r = tone(c ? c.c : v); t.set(r.map((p) => p * tame), j * 3); } return [t, !!(c && c.m)]; });
  const M = [A, A, A, B, B, B], e = 0.42 / 255;
  for (let i = 0; i < n; i++) {
    const p = i * 4; let r = 0, g = 0, b = 0, sum = 0;
    for (let z = 0; z < 6; z++) { const m = M[z][p + (z % 3)]; if (m < 3) continue; const [t, vein] = T[z], j = (vein ? V[p] : G[p]) * 3; r += m * t[j]; g += m * t[j + 1]; b += m * t[j + 2]; sum += m; }
    const f = sum < 255 ? (255 - sum) * e : 0; r = r / 255 + f; g = g / 255 + f; b = b / 255 + f;
    const q = flip ? p + 4 * (w - 1 - 2 * (i % w)) : p, k0 = LIN[K[p]], k1 = LIN[K[p + 1]], k2 = LIN[K[p + 2]];
    o[q] = OUT[Math.min(4095, (k0 + ((LIN[W[p]] - k0) * r) / 0.8) * 2047.5) | 0]; o[q + 1] = OUT[Math.min(4095, (k1 + ((LIN[W[p + 1]] - k1) * g) / 0.8) * 2047.5) | 0]; o[q + 2] = OUT[Math.min(4095, (k2 + ((LIN[W[p + 2]] - k2) * b) / 0.8) * 2047.5) | 0]; o[q + 3] = 255;
  }
  cx.putImageData(P.out, 0, 0);
}
function under(e) { if (!P.d) return -1; const b = cv.getBoundingClientRect(), { w, h, A, B } = P.d; let x = Math.floor(((e.clientX - b.left) / b.width) * w); const y = Math.floor(((e.clientY - b.top) / b.height) * h); if (scene().flip) x = w - 1 - x; const p = (y * w + x) * 4; let best = -1, v = 90; for (let z = 0; z < 6; z++) { const m = (z < 3 ? A : B)[p + (z % 3)]; if (m > v) { v = m; best = z; } } return best >= 0 && cat().col[best] ? best : -1; }
cv.addEventListener('mousemove', (e) => { const z = S.cat ? under(e) : -1; cv.style.cursor = z < 0 ? 'default' : 'pointer'; cv.title = z < 0 ? '' : `Change: ${cat().col[z].toLowerCase()}`; });
cv.addEventListener('click', (e) => { const z = under(e); if (z < 0) return; sur = z; colours(); const t = $('#surfaces'), r = t.getBoundingClientRect(); if (r.top < 130 || r.bottom > innerHeight) $('#s-colour').scrollIntoView({ block: 'start' }); });

// ------------------------------------------------------------------ the boxes
const chip = (k, v, on, inner = '', cls = '') => `<button type="button" class="chip ${cls}" data-k="${esc(k)}" data-v="${esc(v)}" aria-pressed="${!!on}">${inner}<span>${esc(v)}</span></button>`;
const saybox = (k, q, eg = '') => `<p class="says"><label for="say-${k}">${esc(q)}</label><textarea id="say-${k}" data-say="${k}" rows="3" placeholder="${esc(eg)}">${esc(st().say[k] || '')}</textarea></p>`;
const mmbox = (id, attr, label, v, help, letter) => `<p class="box"><label for="${id}">${letter ? `<b>${letter}</b>` : ''}${esc(label)}</label><span class="unit"><input id="${id}" ${attr} inputmode="decimal" autocomplete="off" value="${put(v)}"${help ? ` aria-describedby="${id}-h"` : ''}><i>${U()}</i></span>${help ? `<small id="${id}-h">${esc(inUnit(help))}</small>` : ''}</p>`;
function shapes() {
  const c = cat(), s = st(), sided = c.side && c.side.includes(s.shape);
  $('#shapes').innerHTML = c.shapes.map((h) => `<button type="button" class="shape" data-shape="${h[0]}" aria-pressed="${h[0] === s.shape}">${plan(h, false, c.side && c.side.includes(h[0]) ? s.side : '')}<span>${h[1]}</span></button>`).join('');
  $('#shape-more').innerHTML = (sided ? `<div class="line"><span>Which side?</span><div class="chips">${['left', 'right'].map((v) => `<button type="button" class="chip" data-side="${v}" aria-pressed="${s.side === v}"><span>${v === 'left' ? 'Left' : 'Right'}</span></button>`).join('')}</div></div>` : '') + (s.shape === 'other' ? `<p class="says"><label for="other">Describe the shape</label><textarea id="other" rows="3" placeholder="For example: a long wall with a short return behind the door">${esc(s.other)}</textarea></p>` : '') + saybox('shape', c.sayShape);
  $('#shape-tip').textContent = c.shapeTip.replace(/(\d) (?=\d{3})/g, '$1\u00a0');
}
function sizes() {
  const c = cat(), s = st(), b = BR.boxes(S.cat, s.shape, s.side), sh = BR.shape(S.cat, s.shape), lab = (k) => (c.hint[k] && /room$/.test(c.hint[k]) ? c.hint[k] : BR.M[k][0]), help = (k) => (c.hint[k] && !/room$/.test(c.hint[k]) ? c.hint[k] : /^r[blr]$/.test(k) ? 'Leave empty for the whole wall' : '');
  $('#boxes').innerHTML = `${sh[0] === 'other' ? '' : `<div class="map" id="map">${plan(sh, true, c.side && c.side.includes(s.shape) ? s.side : '')}</div>`}<div class="boxs">${b.lettered.map((k, i) => mmbox('m-' + k, `data-m="${k}"`, lab(k), s.m[k], help(k), sh[0] === 'other' ? '' : 'ABCDEFG'[i])).join('')}${b.more.map((k) => mmbox('m-' + k, `data-m="${k}"`, lab(k), s.m[k], help(k))).join('')}</div>`;
  things(); $('#size-say').innerHTML = saybox('size', 'Explain anything about the sizes', 'For example: I measured from the skirting board, or the floor is not level'); remarks();
}
function things() {
  const c = cat(), s = st(); $('#things-box').hidden = !c.things; if (!c.things) return;
  $('#things').innerHTML = s.things.map((t, i) => { const q = BR.THINGS[t.what], F = (k, n) => (q[k] ? mmbox(`t${i}-${k}`, `data-t="${i}" data-f="${k}"`, n, t[k]) : ''); return `<li><div class="hd"><strong>${t.what}</strong><button class="link" type="button" data-out="${i}">Remove</button></div><div class="boxs tiny"><p class="box"><label for="t${i}-wall">Wall</label><select id="t${i}-wall" data-t="${i}" data-f="wall">${Object.entries(BR.WALLS).map(([k, n]) => `<option value="${k}"${k === t.wall ? ' selected' : ''}>${n.replace(' wall', '')}</option>`).join('')}</select></p>${F('x', 'From left')}${F('w', 'Width')}${F('dp', 'Depth')}${F('y', 'From floor')}${F('h', 'Height')}</div></li>`; }).join('');
  $('#adds').innerHTML = c.things.map((t) => `<button type="button" class="chip" data-add="${t}"><span>Add ${t.toLowerCase()}</span></button>`).join('');
}
const remarks = () => { const r = BR.remarks(S.cat, st()); $('#remarks').hidden = !r.length; $('#remarks').innerHTML = r.map((t) => `<li>${esc(inUnit(t)).replace(/ mm\b/g, ` ${U()}`)}</li>`).join(''); };
let blend = { a: '#a3141a', b: '#f2f0ea', t: 50 };
const hexin = (v) => { let h = v.trim().replace(/^#?/, '#').toLowerCase(); if (/^#[0-9a-f]{3}$/.test(h)) h = '#' + [...h.slice(1)].map((x) => x + x).join(''); return /^#[0-9a-f]{6}$/.test(h) ? h : ''; };
const mixed = () => { const x = [blend.a, blend.b].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))), t = blend.t / 100; return '#' + x[0].map((v, i) => Math.round(v + (x[1][i] - v) * t).toString(16).padStart(2, '0')).join(''); };
function colours() {
  const c = cat(), s = st(); if (!c.col[sur]) sur = 0; const v = s.col[sur], own = v[0] === '#';
  $('#mixes').innerHTML = mixes(S.cat).map(([n, m, why], i) => `<button type="button" class="mix" data-mix="${i}" title="${esc(why)}" aria-pressed="${m.every((x, j) => !c.col[j] || x === s.col[j])}"><i>${m.map((x, j) => (c.col[j] ? `<b style="${paint(x)}"></b>` : '')).join('')}</i><span>${n}</span></button>`).join('');
  $('#surfaces').innerHTML = c.col.map((n, i) => (n ? `<button type="button" class="sur" data-sur="${i}" aria-pressed="${i === sur}"><i style="${paint(s.col[i])}"></i><span>${n}<small>${esc(nameOf(s.col[i]))}</small></span></button>` : '')).join('');
  const sw = (x) => `<button type="button" class="swatch" data-col="${esc(x)}" aria-pressed="${x === v}"><i style="${paint(x)}"></i><span>${esc(x === '?' ? 'You advise' : x)}</span></button>`;
  const well = BR.suggest(sur, s.col).filter((x) => x !== v), names = Object.keys(BR.C), lead = sur ? `Goes well with your ${c.col[0].toLowerCase()}` : `Goes well with your ${c.col[1].toLowerCase()}`;
  $('#palette').innerHTML = `<div class="grp first"><h4>${lead}</h4><div class="sws">${well.map(sw).join('')}${sw('?')}</div></div>` + BR.OFFER[sur].map((g) => `<div class="grp"><h4>${{ Wall: 'Wall whites', Floor: 'Tiles', Paint: 'Painted colours', Wood: 'Woods', Stone: 'Stone', Metal: 'Metals' }[g]}</h4><div class="sws">${names.filter((x) => BR.C[x].g === g).map(sw).join('')}</div></div>`).join('') +
    `<div class="grp mine"><h4>Your own colour</h4><div class="pickers"><p class="box"><label for="own">Choose any colour</label><input type="color" id="own" value="${own ? v : BR.hexOf(v === '?' ? 'White' : v)}"></p><p class="box"><label for="code">Or type its code</label><input id="code" autocomplete="off" spellcheck="false" maxlength="7" value="${own ? v : ''}"><small>For example #7a8b6f</small></p></div><h4>Mix two colours</h4><div class="blend"><input type="color" id="ba" aria-label="First colour" value="${blend.a}"><input type="range" id="bt" min="0" max="100" step="5" value="${blend.t}" aria-label="More of the first or the second colour"><input type="color" id="bb" aria-label="Second colour" value="${blend.b}"><button type="button" class="swatch use" id="use"><i style="background:${mixed()}"></i><span>Use this mix</span></button></div></div>`;
  $('#balance').textContent = s.col.includes('?') ? 'Where you leave the choice to us, we will show you colours that suit the rest of the room.' : BR.advice(s.col, c.col); $('#s-pal').textContent = c.col[sur];
  chips(); draw();
}
const chips = () => { const c = cat(), s = st(); $('#chosen').innerHTML = c.col.map((n, i) => (n ? `<button type="button" data-sur="${i}" data-jump="1" title="${esc(n)}: ${esc(nameOf(s.col[i]))}"><i style="${paint(s.col[i])}"></i><span>${esc(n)}</span></button>` : '')).join(''); };
const questions = (list) => list.map((q) => { const v = st().opt[q.k], id = 'q-' + q.k, h = q.h ? `<small>${esc(q.h)}</small>` : '';
  if (q.t === 'text') return `<p class="says"><label for="${id}">${q.n}</label><input id="${id}" data-text="${q.k}" value="${esc(v || '')}" placeholder="${esc(q.h || '')}"></p>`;
  if (q.t === 'count') return `<div class="line"><span>${q.n}${h}</span><div class="stepper"><button type="button" data-step="${q.k}" data-by="${-(q.s || 1)}" aria-label="Fewer: ${q.n.toLowerCase()}">&minus;</button><output>${v === undefined ? '–' : v}</output><button type="button" data-step="${q.k}" data-by="${q.s || 1}" aria-label="More: ${q.n.toLowerCase()}">+</button></div></div>`;
  const drawn = q.o.some((o) => o in LOOK); return `<div class="line${drawn ? ' tall' : ''}"><span id="${id}">${q.n}${h}</span><div class="chips" role="group" aria-labelledby="${id}">${q.o.map((o) => chip(q.k, o, q.t === 'many' ? (v || []).includes(o) : v === o, look(o), drawn ? 'draw' : '')).join('')}</div></div>`; }).join('');
function fits() {
  const c = cat(), s = st(); $('#fits').innerHTML = c.fit.map((f, i) => { const v = s.fit[f.k] || {}; return `<li class="${v.on ? 'has' : ''}"><label class="tick"><input type="checkbox" data-fit="${i}"${v.on ? ' checked' : ''}><span>${f.n}</span></label>${v.on ? `<div class="inside"><div class="chips">${f.o.map((o) => `<button type="button" class="chip" data-size="${i}" data-v="${esc(o)}" aria-pressed="${v.size === o}"><span>${esc(o)}</span></button>`).join('')}</div><div class="boxs tiny">${mmbox(`f${i}-w`, `data-fd="${i}" data-f="w"`, 'Width', v.w)}${mmbox(`f${i}-h`, `data-fd="${i}" data-f="h"`, 'Height', v.h)}${mmbox(`f${i}-d`, `data-fd="${i}" data-f="d"`, 'Depth', v.d)}<p class="box full"><label for="f${i}-note">Make, model or where it goes</label><input id="f${i}-note" data-fd="${i}" data-f="note" autocomplete="off" value="${esc(v.note || '')}"></p></div></div>` : ''}</li>`; }).join('');
}
function build() {
  const on = !!S.cat; $('#f').classList.toggle('open', on); $$('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === S.cat)); $('#liked').hidden = !S.like; $('#liked b').textContent = S.like; $('#ref').textContent = S.ref;
  for (const e of $$('.after')) e.hidden = !on; if (!on) return; const c = cat();
  $$('[data-unit]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.unit === S.unit));
  shapes(); sizes(); colours(); $('#colour-say').innerHTML = saybox('colour', 'Explain the colours in your own words', 'For example: like the inside of a coffee shop, or to match my grey sofa');
  $('#style-tip').textContent = BR.styleOf(c).some((q) => q.k === 'grip') ? 'Door style, handles and surface change the picture. Choose a feeling and we fill in the three for you, until you choose your own.' : 'The surface changes the picture.'; $('#style').innerHTML = questions(BR.styleOf(c)) + saybox('style', 'Describe a room or a photograph you like', 'For example: a hotel in Cape Town with dark wood and soft lights');
  $('#h-fit').textContent = c.fitName; $('#fit-tip').textContent = `${c.fitTip} Each one is added to your design and to the list beside the picture. The example picture keeps its own furniture.`; fits(); $('#fit-say').innerHTML = saybox('fit', 'Anything else it must hold?', 'For example: a chest freezer, 1 100 wide');
  $('#h-use').textContent = c.useName; $('#use-list').innerHTML = questions(c.use) + saybox('use', c.sayUse);
  see();
}
function chosen() {
  const c = cat(), s = st(), L = [], add = (k, t) => L.push([k, t]), val = (v) => (Array.isArray(v) ? v.join(', ') : v);
  for (const q of [...BR.styleOf(c), ...c.use]) { const v = s.opt[q.k]; if (v !== undefined && v !== '' && v !== 0 && !(Array.isArray(v) && !v.length)) add('o-' + q.k, `${q.n}: ${String(val(v)).toLowerCase()}`); }
  for (const f of c.fit) { const v = s.fit[f.k]; if (v && v.on) add('f-' + f.k, f.n + (v.size ? ': ' + v.size : '') + (v.w || v.h || v.d ? ` (${[v.w && put(v.w) + ' wide', v.h && put(v.h) + ' high', v.d && put(v.d) + ' deep'].filter(Boolean).join(', ')})` : '')); }
  if (c.things) for (const w of new Set(s.things.map((t) => t.what))) { const n = s.things.filter((t) => t.what === w).length; add('t-' + w, n > 1 ? `${n} ${w.toLowerCase()}s` : w); }
  for (const [k, n] of [['shape', 'shape'], ['size', 'sizes'], ['colour', 'colours'], ['style', 'style'], ['fit', c.fitName.toLowerCase()], ['use', c.useName.toLowerCase()]]) if ((s.say[k] || '').trim()) add('s-' + k, `Your note on ${n}`);
  const now = Object.fromEntries(L), old = s.ord || [], was = s.was || {}, fresh = L.map((x) => x[0]).filter((k) => was[k] !== now[k]); s.ord = [...fresh.filter((k) => !old.includes(k)), ...old.filter((k) => k in now)]; s.was = now;
  const box = $('#sofar'); box.hidden = !L.length; $('.see').classList.toggle('has', !!L.length); $('#sofar h3').textContent = `In your design (${L.length})`; $('#sofar ul').innerHTML = s.ord.map((k) => `<li data-in="${k}"${fresh.includes(k) ? ' class="new"' : ''}>${esc(now[k])}</li>`).join('');
  const li = fresh.length && $(`#sofar li.new`); if (li) { const u = li.parentNode; u.scrollTop = Math.max(0, li.offsetTop - u.offsetTop - 4); u.scrollLeft = Math.max(0, li.offsetLeft - u.offsetLeft - 4); }
}
function caption() {
  const s = st(), z = scene(), n = BR.shape(S.cat, s.shape)[1].replace(/^[A-Z](?!-)/, (x) => x.toLowerCase()), f = window.ZF, v = f && (z.id in f ? FRONTS.seen(f[z.id].d) : FILES[ZFILE()] && P.id === z.id ? { style: false, grip: false } : null), o = s.opt, no = !v ? '' : o.style && !v.style ? ' Door style and handles are not seen on this piece.' : o.grip && !v.grip ? ' Handles are not seen from this side.' : '';
  $('#cap').textContent = z.exact ? `Example in your colours: ${n}. Your own design uses your ${S.cat === 'Outdoor' ? 'space' : 'room'} and your sizes.${no}` : `This picture shows your colours only. Your own ${S.cat === 'Other' ? 'piece' : n === 'another shape' ? 'shape' : n} is drawn in your design.` + no;
}
function see() {
  save(); if (!S.cat) return; const c = cat(), s = st(), z = scene(), n = BR.shape(S.cat, s.shape)[1].replace(/^[A-Z](?!-)/, (x) => x.toLowerCase()); load(z.id);
  cv.setAttribute('aria-label', `${c.tile} in ${s.col.slice(0, 3).map(nameOf).join(', ').toLowerCase()}`);
  caption();
  const t = BR.text(S); $('#msg').textContent = t.replace(/\*/g, ''); $('#by-wa').href = `https://wa.me/${TEL}?text=${encodeURIComponent(t)}`;
  chosen();
  const b = BR.boxes(S.cat, s.shape, s.side), miss = [...b.lettered, 'H'].filter((k) => (b.lettered.includes(k) ? !/^r[blr]$/.test(k) : c.things) && !s.m[k]).map((k) => BR.M[k][0].toLowerCase()); if (c.things && !s.things.some((x) => x.what === 'Door')) miss.push('position of the door'); $('#left').textContent = miss.length ? `Still empty: ${miss.join(', ')}. You can send the brief now and add them later.` : 'All the main sizes are filled in.';
}

// --------------------------------------------------------------------- answers
const f = $('#f');
$('#cats').innerHTML = Object.entries(BR.CATS).map(([k, c]) => `<button type="button" class="cat" data-cat="${k}" aria-pressed="false"><img src="z/${k.toLowerCase().replace(/ /g, '-')}.webp" width="480" height="360" alt="" loading="lazy"><span>${c.tile}</span></button>`).join('');
f.addEventListener('input', (e) => {
  const t = e.target, d = t.dataset, v = t.value, s = S.cat && st();
  if (d.m) { s.m[d.m] = get(v); remarks(); redraw(); } else if (d.t) { s.things[+d.t][d.f] = d.f === 'wall' ? v : get(v); redraw(); } else if (d.say) s.say[d.say] = v; else if (d.text) s.opt[d.text] = v.trim(); else if (t.id === 'other') s.other = v;
  else if (d.fit) { const k = cat().fit[+d.fit].k; s.fit[k] = { ...s.fit[k], on: t.checked }; fits(); remarks(); $(`[data-fit="${d.fit}"]`).focus(); } else if (d.fd) s.fit[cat().fit[+d.fd].k][d.f] = d.f === 'note' ? v : get(v);
  else if (t.id === 'own') { s.col[sur] = v; quick(); $('#code').value = v; } else if (t.id === 'code') { const h = hexin(v); if (!h) return; s.col[sur] = h; quick(); $('#own').value = h; }
  else if (t.id === 'ba' || t.id === 'bb' || t.id === 'bt') { blend[{ ba: 'a', bb: 'b', bt: 't' }[t.id]] = t.id === 'bt' ? +v : v; $('#use i').style.background = mixed(); return; }
  else if (['name', 'phone', 'place', 'by', 'more'].includes(t.id)) { S[t.id] = t.id === 'more' ? v : v.trim(); if (v.trim()) fault(t.id, ''); }
  see();
});
// while a colour is being dragged: change the picture and the labels, leave the boxes alone
function quick() { const c = cat(), s = st(), b = $(`#surfaces [data-sur="${sur}"]`); $('i', b).style = paint(s.col[sur]); $('small', b).textContent = nameOf(s.col[sur]); $$('#palette .swatch[data-col],#mixes .mix').forEach((x) => x.setAttribute('aria-pressed', false)); $('#balance').textContent = BR.advice(s.col, c.col); chips(); draw(); }
const again = (sel) => { const e = $(sel); if (e) e.focus({ preventScroll: true }); };
f.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, s = S.cat && st();
  if (d.cat) { const first = !S.cat; if (S.cat !== d.cat) { S.cat = d.cat; cats(S.cat); sur = 0; if (S.like && !Object.values(LIKE).some((l) => l[0] === S.like && l[1] === d.cat)) S.like = ''; build(); count(`brief-${d.cat.toLowerCase().replace(/ /g, '-')}`); } if (first || innerWidth < 981) $('.brief').scrollIntoView({ block: 'start' }); return; }
  if (b.id === 'unlike') { S.like = ''; $('#liked').hidden = true; } else if (d.shape) { s.shape = d.shape; shapes(); sizes(); again(`[data-shape="${d.shape}"]`); } else if (d.side) { if (s.side !== d.side) for (const [x, y] of Object.entries(BR.turned)) [s.m[x], s.m[y]] = [s.m[y], s.m[x]]; s.side = d.side; shapes(); sizes(); draw(); again(`[data-side="${d.side}"]`); }
  else if (d.unit) { S.unit = +d.unit; $$('[data-unit]').forEach((x) => x.setAttribute('aria-pressed', x === b)); sizes(); fits(); }
  else if (d.add) { const w = { Door: { wall: 'front', w: 900, h: 2050 }, Window: { wall: 'back', w: 1200, y: 1000, h: 1100 } }[d.add] || { wall: 'back' }; s.things.push({ what: d.add, x: 0, ...w }); things(); redraw(); $(`#t${s.things.length - 1}-wall`).focus(); } else if (d.out) { s.things.splice(+d.out, 1); things(); redraw(); $('[data-add]').focus(); }
  else if (d.mix) { s.col = [...mixes(S.cat)[+d.mix][1]]; colours(); again(`[data-mix="${d.mix}"]`); } else if (b.id === 'surprise') surprise(); else if (d.sur) { sur = +d.sur; colours(); if (d.jump) $('#s-colour').scrollIntoView({ block: 'start' }); again(`#surfaces [data-sur="${d.sur}"]`); }
  else if (d.col) { s.col[sur] = d.col; colours(); again(`.swatch[data-col="${d.col}"]`); } else if (b.id === 'use') { s.col[sur] = mixed(); colours(); again('#use'); }
  else if (d.step) { const q = cat().use.find((x) => x.k === d.step), was = s.opt[d.step]; s.opt[d.step] = was === undefined ? (+d.by > 0 ? Math.max(q.a, q.s || 1) : q.a) : Math.min(q.b, Math.max(q.a, was + +d.by)); b.parentNode.querySelector('output').textContent = s.opt[d.step]; remarks(); }
  else if (d.size) { const v = s.fit[cat().fit[+d.size].k]; v.size = v.size === d.v ? '' : d.v; $$('.chip', b.parentNode).forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === v.size)); remarks(); }
  else if (d.k) { const q = [...BR.styleOf(cat()), ...cat().use].find((x) => x.k === d.k); if (q.t === 'many') { const l = s.opt[d.k] || []; s.opt[d.k] = l.includes(d.v) ? l.filter((x) => x !== d.v) : [...l, d.v]; if (d.k === 'feel') { s.opt.feel = s.opt.feel.slice(-2); feeling(); } } else { s.opt[d.k] = s.opt[d.k] === d.v ? undefined : d.v; if (s.auto) delete s.auto[d.k]; draw(); } const v = s.opt[d.k]; $$('.chip', b.parentNode).forEach((x) => x.setAttribute('aria-pressed', Array.isArray(v) ? v.includes(x.dataset.v) : x.dataset.v === v)); }
  else return; see();
});
// clearing takes a second press, so nobody loses a brief by accident
$('#clear').addEventListener('click', (e) => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Press again to clear everything'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'Clear this brief'; }, 5000); return; } try { localStorage.removeItem(KEY); } catch (x) { /* private window */ } history.replaceState(null, '', location.pathname); scrollTo(0, 0); location.reload(); });
const FEELS = { Modern: ['Flat', 'Cut-out grip', 'Matt'], Classic: ['Frame', 'Knob', 'Satin'], 'Warm and natural': ['Grooved', 'Short bar', 'Matt'], Bold: ['Fluted', 'Long bar', 'High gloss'], 'Hotel luxury': ['Fluted', 'Long bar', 'Satin'], 'Simple and quiet': ['Flat', 'Push to open', 'Matt'] };
function feeling() {
  const s = st(), f = (s.opt.feel || []).slice(-1)[0], ks = ['style', 'grip', 'sheen'], has = BR.styleOf(cat()).map((q) => q.k); s.auto = s.auto || {};
  ks.forEach((k, i) => { if (!has.includes(k) || (s.opt[k] && !s.auto[k])) return; const v = f && BR.styleOf(cat()).find((q) => q.k === k).o.includes(FEELS[f][i]) ? FEELS[f][i] : undefined; s.opt[k] = v; if (v) s.auto[k] = 1; else delete s.auto[k]; $$(`.chip[data-k="${k}"]`).forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === v)); }); draw();
}
// a new mix that still follows the pairing table
let turn = 0; function surprise() { const s = st(), base = ['Sage green', 'Navy blue', 'Walnut', 'Terracotta', 'Graphite', 'Pale oak', 'Forest green', 'Cream', 'Petrol blue', 'Black oak', 'Olive green', 'Red', 'Stone', 'Burgundy', 'Teak', 'Mustard'], pickOne = (l) => l[Math.floor(Math.random() * l.length)]; turn = (turn + 1 + Math.floor(Math.random() * 4)) % base.length; for (let i = 0; i < 12; i++) { const c = [base[turn]]; for (let k = 1; k < 6; k++) c[k] = pickOne(BR.suggest(k, c)); s.col = c; if (BR.advice(c, cat().col).startsWith('This balance')) break; } colours(); again('#surprise'); }
f.addEventListener('focusin', (e) => { const k = e.target.dataset.m; $$('#map [data-dim]').forEach((g) => g.classList.toggle('now', g.dataset.dim === k)); });

// ------------------------------------------------------------------------ send
function fault(id, t) { const e = $('#' + id), m = $(`#${id}-e`); if (!m) return null; m.textContent = t; e.setAttribute('aria-invalid', !!t); e.parentNode.classList.toggle('bad', !!t); return t ? e : null; }
const ready = (mail) => { const bad = [!S.name && fault('name', 'Enter your name.'), mail && !S.phone && fault('phone', 'Enter a number or email address.')].filter(Boolean); if (bad[0]) { bad[0].focus(); bad[0].scrollIntoView({ block: 'center' }); } return !bad[0]; };
$('#by-wa').onclick = (e) => { if (!ready(false)) e.preventDefault(); else count('design-request-whatsapp'); };
f.onsubmit = async (e) => {
  e.preventDefault(); if (!S.cat || !ready(true)) return; const b = $('#by-mail'), say = $('#say'), t = BR.text(S); b.disabled = true; say.textContent = 'Sending…';
  try { const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: 'a3eb4270-8989-492d-9fc3-cbc304f82dcc', subject: `Mak'arpenter: new design request ${S.ref}`, from_name: "Mak'arpenter website", botcheck: $('#botcheck').value, message: t }) }), j = await r.json(); if (!r.ok || !j.success) throw 0; count('design-request-sent'); say.textContent = `Received. Your reference is ${S.ref}. We will reply to ${S.phone}.`; }
  catch (x) { say.textContent = 'The brief could not be sent. '; const l = document.createElement('a'); l.href = `mailto:${MAIL}?subject=${encodeURIComponent(`Mak'arpenter: new design request ${S.ref}`)}&body=${encodeURIComponent(t)}`; l.textContent = 'Send it from your own email.'; say.append(l); }
  b.disabled = false;
};
for (const k of ['name', 'phone', 'place', 'by', 'more']) $('#' + k).value = S[k];
// a carpenter usually needs the materials list too, so that is chosen until they say otherwise
const who = () => $$('#who .chip').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.who ? S.who : S.need) === (b.dataset.who || b.dataset.need)));
$('#who').addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; const { who: w, need: n } = b.dataset; if (w) { S.who = S.who === w ? '' : w; if (S.who === 'A carpenter' && !S.need) S.need = 'Design and BOQ'; if (S.who.startsWith('Doing') && !S.need) S.need = 'Design and BOQ'; } else S.need = S.need === n ? '' : n; who(); save(); if (S.cat) see(); });
who();
build();
