const $ = (s) => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// first screen: the drawing becomes the room
{ const view = $('#view'), stage = $('#stage'), lines = $('#lines'), cut = $('#cut'), r = $('#wipe'); let at = 42, moved = false;
  const put = (p) => { at = p; const v = view.getBoundingClientRect(), s = stage.getBoundingClientRect(), x = v.left + v.width * p / 100; lines.style.clipPath = `inset(0 ${Math.max(0, s.right - x)}px 0 0)`; cut.style.left = p + '%'; };
  r.oninput = () => { moved = true; put(+r.value); };
  const drag = (e) => { moved = true; const v = view.getBoundingClientRect(), p = Math.min(100, Math.max(0, (e.clientX - v.left) / v.width * 100)); r.value = p; put(p); };
  view.addEventListener('pointermove', (e) => { if (e.buttons) drag(e); }); view.addEventListener('pointerdown', drag);
  addEventListener('resize', () => put(at)); put(at);
  if (!calm) { put(100); const go = () => { let t0; const step = (t) => { if (moved) return; t0 ??= t; const k = Math.min(1, (t - t0 - 700) / 2400), q = k < 0 ? 0 : k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; put(100 - 58 * q); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
    const im = $('#room img'); im.complete ? go() : im.addEventListener('load', go, { once: true }); setTimeout(() => { if (at === 100 && !moved) put(42); }, 9000); } }

// sizes on the example sheet. The front view shows 4.4 m across 2600 units; the wall is 4 200 x 2 550.
{ const u = 2600 / 4400, X = (m) => 1300 + m * u, L = X(-2100), R = X(2100), T = 62, B = 1568, tick = (x, y) => `M${x - 13} ${y + 13}l26 -26`, a = X(-1050), b = X(1050), y = B + 140, c = B - 898 * u;
  $('#sizes').innerHTML = `<path d="M${L} ${T - 70}H${R}M${L} ${T - 90}v40M${R} ${T - 90}v40${tick(L, T - 70)}${tick(R, T - 70)}M${L - 75} ${T}V${B}M${L - 95} ${T}h40M${L - 95} ${B}h40${tick(L - 75, T)}${tick(L - 75, B)}M${L} ${y}H${R}M${L} ${y - 20}v40M${a} ${y - 20}v40M${b} ${y - 20}v40M${R} ${y - 20}v40${tick(L, y)}${tick(a, y)}${tick(b, y)}${tick(R, y)}"/><text x="1300" y="${T - 92}">4 200</text><text transform="translate(${L - 98} ${(T + B) / 2}) rotate(-90)">2 550</text><text x="${(L + a) / 2}" y="${y - 22}">1 050</text><text x="1300" y="${y - 22}">2 100</text><text x="${(b + R) / 2}" y="${y - 22}">1 050</text>`; }

// the shop. t: departments, s: the size shown (width, height in mm), a: about
const P = [
// designs with two pictures, closed and open
['ashop','Clothes and shoe shop with a counter','shop',[5300,2300],'Lit shelves for shoes, rails for clothes, a store cupboard behind sliding mirrors, and a slatted counter with drawers on the staff side.'],
['akit','Dark wood kitchen with cream drawers','kitchen',[5200,2580],'Full-height cupboards on both sides, a lit glass cupboard above the sink, and an island with seats for three.'],
['atv','TV wall with a hidden bar','living',[4200,2660],'A slatted wall behind the TV, a floating unit below it, a lit glass cupboard, and a bar behind plain doors.'],
['award','Wall of lit glass wardrobes','bedroom',[5000,2580],'Five glass-fronted wardrobes in one line, with light inside and drawers along the bottom.'],
['arec','Slatted reception desk with drawers','office',[2650,1085],'A raised ledge for visitors, a lower desk behind it, and drawers on both sides for the person who works there.'],
['adress','Dressing room with a drawer island','bedroom',null,'Open and glass wardrobes on facing walls, two lit shoe walls, a make-up table, and drawers in the middle.'],
['ahome','Home office with bookcases','office living',[4000,2400],'Two lit bookcases, a desk with drawers on both sides, and lift-up cupboards above a padded pin board.'],
['ahall','Storage bench and coat rack','small living',[909,1750],'A bench with a lid that lifts, and a rack with pegs above it. A good use for leftover tongue and groove boards.'],
['redkitchen','Red kitchen','kitchen',[4200,2550],'Framed doors in Mak\'arpenter red, walnut behind the shelf, veined stone, and six wide drawers under the counter.'],
['wardrobe','Walnut wardrobe','bedroom',[2400,2475],'Four full height doors with the grain running across all of them, and long brass handles.'],
['tv','Floating TV unit','living',[2700,635],'Three drawers hung on a slatted walnut wall, with a stone top. The cables go behind the slats.'],
['kitchen','Walnut kitchen with a marble island','kitchen'],['bookshelf','Oak bookcase','living office',[2100,2500],'Fifteen open shelves, and three cupboards below for closed storage.'],
['tconsole','Hall table with curved ends','tables living',[2380,865]],['walkin','Walk-in dressing room','bedroom'],
['tdesk','Writing desk','tables office',[1900,750]],['cabinet','Drinks cabinet','living',[1240,1950]],['restaurant','Restaurant','places'],['tdining','Dining table with brass legs','tables living',[2600,765]],['tcoffee','Pair of coffee tables','tables living',[1100,300]],
['ksage',"Sage green classic kitchen",'kitchen'],
['gazebo',"Garden gazebo",'outdoor'],
['bedroom',"Bedroom with a padded wall",'bedroom'],
['office',"Private office",'office'],
['bar',"Hotel bar",'places'],
['boutique',"Clothes boutique",'shop'],
['koak',"Pale oak kitchen",'kitchen'],
['living',"Living room with a marble TV wall",'living'],
['jewel',"Jewellery kiosk for a mall",'mall'],
['bath',"Bathroom with a floating vanity",'bedroom'],
['dining',"Green dining room",'living'],
['coffee',"Coffee shop",'places'],
['outkitchen',"Outdoor kitchen and bar",'kitchen outdoor'],
['child',"Child's room with an arched bed",'bedroom'],
['reception',"Reception desk",'office'],
['deli',"Food shop",'shop'],
['pergola',"Pergola for outdoor dinners",'outdoor'],
['boardroom',"Boardroom",'office'],
['salon',"Hair and beauty salon",'shop'],
['perfume',"Perfume kiosk for a mall",'mall'],
['canteen',"Canteen",'places'],
// small pieces
['sbench','Shoe bench with a cushion','small living',[980, 565],'Room for eight pairs on two slatted shelves, and a seat to tie them on.'],
['srack','Tall slim shoe rack','small living',[680, 1645],'Ten pairs in the width of a narrow passage. The shelves lean back, so the shoes stay put.'],
['shall','Hall unit with a bench and pegs','small living',[1020, 1720],'Shoes below, a cushion to sit on, pegs for coats and bags, and a shelf for hats.'],
['shouse','Child\'s shoe house','small bedroom',[780, 1050],'Nine small openings under a red roof. A child can put the shoes away without help.'],
['snest','Four nested tables','small tables living',[660, 460],'Four tables on the floor space of one. Pull out what you need, and slide them back.'],
['sstack','Twisted board stool','small',[330, 450],'Twelve boards, each turned a little more than the one below. A good use for offcuts.'],
['sflare','Flared stool','small',[340, 450],'Sixteen shaped pieces, narrow in the middle and wide at both ends, under one round top.'],
['ssaddle','Curved stool with bent legs','small',[430, 450],'Three bent legs in red, and a seat that curves up at the sides.'],
['slaptop','Laptop stand','small office',[305, 150],'Lifts the screen nearer to eye level. Two shaped sides and three brass bars.'],
['sphone','Phone stand and pen block','small office',[92, 100],'The phone stands up while you work, and the pens stay beside it.'],
['shead','Headphone stand','small office',[124, 255],'A round base, one post and a curved top, so the band keeps its shape.'],
['stray','Tray for keys and a watch','small office',[200, 22],'Cut from one short piece, with rounded corners.'],
['skey','Key shelf','small',[500, 165],'Five pegs for keys, and a narrow shelf for post, by the door.']
];
const A = {"kitchen": "Smooth walnut doors from floor to ceiling, two ovens built in, smoked glass cabinets lit from inside, and a marble island with a reeded back.", "ksage": "Framed doors with brass handles, an arched hood in plaster, a deep sink, and a walnut island on turned legs.", "koak": "No cabinets above, only one long lit shelf. A rounded island in reeded oak with a stone top.", "outkitchen": "A black frame with a boarded roof, a built-in grill, and a stone bar with seats for four.", "bedroom": "Padded panels between slatted walnut, floating bedside units with stone tops, and a wardrobe that lights up inside.", "walkin": "Hanging space on three sides, shelves for shoes and bags, light under every shelf, and an island with drawers.", "child": "A bed set into an oak arch with drawers under it, tall cupboards on both sides, and a long desk.", "bath": "A reeded walnut vanity hung on the wall, two basins on a marble top, and lit round mirrors.", "living": "Walnut slats, lit shelves and a long floating unit around a marble centre.", "dining": "An oval walnut table on two reeded legs, and a sideboard with curved ends.", "office": "A walnut desk with a black marble end, a slatted wall, and lit bookcases over closed cupboards.", "boardroom": "A shaped table for eight on black marble legs, walnut wall panels and a hidden store behind the screen.", "reception": "A curved desk in reeded walnut with a marble top and a line of light, in front of a black marble wall.", "boutique": "Three lit arches, long brass rails, a curved pay desk and stone steps for the best pieces.", "deli": "Oak shelves lit from behind, a table for fresh fruit and vegetables, and a rounded counter.", "salon": "Three arched mirrors framed in walnut, each with its own drawer and marble shelf.", "jewel": "A round island with glass cases, a tower of small lit shelves in the middle, and a ring of light above.", "perfume": "Round walnut ends, a reeded front, marble tops, and a lit roof on brass posts.", "restaurant": "A long green bench along a slatted wall that carries on over the ceiling, with round walnut tables.", "bar": "Three arches of lit bottles, a padded front in deep red, a marble top and a brass foot rail.", "coffee": "A reeded walnut counter with a glass case for cakes, oak slats, and a bench along the window.", "canteen": "A serving counter in reeded oak with tray rails, long tables for six, and an oak ceiling.", "gazebo": "A hardwood deck with light under each step, a boarded roof with a lantern on top, curtains, and built-in seats.", "pergola": "A black frame with timber blades, a slatted screen, a stone bench, and a table for eight.", "tdining": "A thick walnut top on two solid brass-coloured frames.", "tcoffee": "One in marble and one in reeded walnut, made to stand together.", "tdesk": "Three slim drawers with brass knobs, on turned walnut legs.", "tconsole": "Reeded oak doors, a stone top, and a soft light underneath.", "cabinet": "Reeded doors that open to brass, glass and light, with racks for bottles inside each door."};
const APP = ['ashop', 'akit', 'atv', 'award', 'arec', 'adress', 'ahome', 'ahall'], PIECE = ['akit', 'award', 'wardrobe', 'tv', 'bookshelf', 'tconsole', 'tdesk', 'cabinet', 'tdining', 'tcoffee', 'sbench', 'srack', 'shall', 'shouse', 'snest', 'sstack', 'sflare', 'ssaddle', 'slaptop', 'sphone', 'shead', 'stray', 'skey'], DEP = [['all', 'All designs'], ['kitchen', 'Kitchens'], ['bedroom', 'Bedrooms and bathrooms'], ['living', 'Living rooms'], ['tables', 'Tables'], ['small', 'Small pieces'], ['office', 'Offices'], ['shop', 'Shops'], ['mall', 'Mall kiosks'], ['places', 'Restaurants and bars'], ['outdoor', 'Gazebos and outdoors']];
const FIN = [['As shown', 'conic-gradient(#5b3622 0 33%,#c9a77c 0 66%,#a3141a 0)'], ['Walnut', '#5b3622'], ['Pale oak', '#c9a77c'], ['Mak\'arpenter red', '#a3141a'], ['Sage green', '#8a9a7f'], ['White', '#f6f4f0'], ['Black', '#1d1f22']];
const by = (id) => P.find((p) => p[0] === id), src = (id) => (APP.includes(id) ? 'a/' : PIECE.includes(id) ? 'p/' : 'r/') + id + '.webp', esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), mm = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
let dep = 'all', word = '', every = false, now = '', qty = 1, list = [];
try { list = JSON.parse(localStorage.getItem('makarpenter-list') || '[]'); } catch (e) { /* private window */ }

const show = () => {
  const q = word.toLowerCase(), hit = P.filter((p) => (dep === 'all' || p[2].split(' ').includes(dep)) && (!q || (p[1] + ' ' + (p[4] || A[p[0]]) + ' ' + p[2]).toLowerCase().includes(q))), cut = dep === 'all' && !q && !every ? hit.slice(0, 12) : hit;
  $('#dname').textContent = q ? `Designs with "${word}"` : DEP.find((d) => d[0] === dep)[1]; $('#count').textContent = hit.length + (hit.length === 1 ? ' design' : ' designs'); $('#all').parentNode.hidden = cut.length === hit.length;
  $('#grid').innerHTML = cut.map(([id, n, , s]) => `<li${PIECE.includes(id) ? '' : ' class="wide"'}><button class="card" type="button" data-open="${id}"><span class="im"><img src="${src(id)}" loading="lazy" decoding="async" alt="${esc(n)}, example design"></span><strong>${esc(n)}</strong><span class="p">${s ? `${mm(s[0])} mm wide` : 'Drawn to your room'}<i>Get a quotation</i></span></button></li>`).join('') || '<li class="none">No matching designs. Try another word, or start a design from your own sizes.</li>';
  for (const a of document.querySelectorAll('#dep a[data-k]')) { const on = a.dataset.k === dep && !q; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (on) { const d = $('#dep'); d.scrollLeft = a.offsetLeft - d.clientWidth / 2 + a.offsetWidth / 2; } } };
const toShop = () => $('#designs').scrollIntoView();
$('#dep').onclick = (e) => { const a = e.target.closest('a[data-k]'); if (!a) return; e.preventDefault(); dep = a.dataset.k; word = $('#q').value = ''; show(); toShop(); try { history.replaceState(null, '', '#' + (dep === 'all' ? 'designs' : dep)); } catch (x) { /* preview */ } };
$('#find').onsubmit = (e) => { e.preventDefault(); word = $('#q').value.trim(); dep = 'all'; show(); toShop(); };
$('#all').onclick = () => { every = true; show(); };
show();

// one design, with its size and finish
const item = $('#item'), drawer = $('#list');
$('#i-fin').innerHTML = FIN.map(([n, c], i) => `<label><input type="radio" name="fin" value="${n}"${i ? '' : ' checked'}><i style="background:${c}"></i>${n}</label>`).join('');
const open = (id) => { const [, n, , s, a] = by(id); now = id; qty = 1; $('#i-q').textContent = 1; $('#i-name').textContent = n; $('#i-about').textContent = a || A[id]; $('#i-start').href = 'start.html#like-' + id; $('#i-pic').src = src(id); { const two = APP.includes(id), b = $('#i-open'); $('#i-pic').alt = n + (two ? ', closed' : '') + ', example design'; b.hidden = !two; if (two) { b.src = `a/${id}-open.webp`; b.alt = n + ', open, example design'; } } $('#i-w').value = s ? s[0] : ''; $('#i-h').value = s ? s[1] : ''; $('#i-as').textContent = s ? 'Dimensions as pictured. Enter your own if different.' : 'Enter your approximate wall dimensions.'; $('#i-fin input').checked = true; item.showModal(); $('#opts').scrollTop = 0; };
document.addEventListener('click', (e) => { const o = e.target.closest('[data-open]'); if (o) open(o.dataset.open); if (e.target.closest('[data-close]') || e.target === item || e.target === drawer) e.target.closest('dialog').close(); });
$('#less').onclick = () => { qty = Math.max(1, qty - 1); $('#i-q').textContent = qty; }; $('#plus').onclick = () => { qty++; $('#i-q').textContent = qty; };
$('#opts').onsubmit = (e) => { e.preventDefault(); item.close(); add({ id: now, name: by(now)[1], w: $('#i-w').value.trim(), h: $('#i-h').value.trim(), fin: $('[name=fin]:checked').value, q: qty }); };

// the list
const size = (r) => [r.w && `${r.w} mm wide`, r.h && `${r.h} mm high`].filter(Boolean).join(', ') || 'Size to be measured';
const rows = () => { const n = list.reduce((a, r) => a + r.q, 0); $('#n').textContent = n; $('#open-list').setAttribute('aria-label', `Your list, ${n} ${n === 1 ? 'design' : 'designs'}`); $('#empty').hidden = !!list.length; $('#ask').hidden = !list.length;
  $('#rows').innerHTML = list.map((r, i) => `<li>${r.id && by(r.id) ? `<img src="${src(r.id)}" alt="">` : '<svg class="own" viewBox="0 0 92 112" fill="none" stroke="#a3141a" stroke-width="1.5"><path d="M14 30h64v58H14zM35 30v58M57 30v58M14 44h64M14 20h64M14 16v8M78 16v8"/></svg>'}<div><strong>${esc(r.name)}</strong><p>${esc(size(r))}${r.fin ? '<br>Finish: ' + esc(r.fin) : ''}${r.q > 1 ? '<br>How many: ' + r.q : ''}</p><button class="link" type="button" data-out="${i}">Remove</button></div></li>`).join('');
  try { localStorage.setItem('makarpenter-list', JSON.stringify(list)); } catch (e) { /* private window */ } send(); };
const picked = (n) => ($(`[name=${n}]:checked`) || {}).value;
const send = () => { const t = ["Hello Mak'arpenter, I would like a quotation for these designs.", ...list.map((r, i) => `${i + 1}. ${r.name}: ${size(r)}${r.fin ? ', ' + r.fin.toLowerCase().replace('mak', 'Mak') : ''}${r.q > 1 ? ', ' + r.q + ' of them' : ''}`), picked('me') && 'Sent by: ' + picked('me'), picked('need') && 'Needs: ' + picked('need'), $('#who').value.trim() && 'Name: ' + $('#who').value.trim()].filter(Boolean).join('\n'); $('#by-wa').href = 'https://wa.me/263774759835?text=' + encodeURIComponent(t); $('#by-mail').href = `mailto:tinashemako.tm@gmail.com?subject=${encodeURIComponent("Mak'arpenter: quotation request")}&body=${encodeURIComponent(t)}`; };
function add(r) { list.push(r); rows(); drawer.showModal(); }
$('#rows').onclick = (e) => { const b = e.target.closest('[data-out]'); if (b) { list.splice(+b.dataset.out, 1); rows(); } };
$('#who').oninput = send; $('#ask').onchange = (e) => { if (e.target.value === 'A carpenter' && !picked('need')) $('[name=need]').checked = true; send(); }; $('#ask').onsubmit = (e) => e.preventDefault(); $('#open-list').onclick = () => drawer.showModal(); rows();
$('#by-wa').addEventListener('click', () => { try { window.goatcounter.count({ path: 'design-request-whatsapp', title: 'design-request-whatsapp', event: true }); } catch (e) { /* counter blocked */ } });

// addresses: #kitchen shows a room, #ksage opens one design, #list opens the list, #q-walnut (or ?q=walnut) searches
const route = () => { const h = location.hash.slice(1), q = h.startsWith('q-') ? decodeURIComponent(h.slice(2)) : h ? '' : new URLSearchParams(location.search).get('q');
  if (DEP.some((d) => d[0] === h) || h === 'designs') { dep = h === 'designs' ? 'all' : h; word = $('#q').value = ''; show(); toShop(); }
  else if (by(h)) { toShop(); open(h); } else if (h === 'list') { if (!drawer.open) drawer.showModal(); }
  else if (q) { word = $('#q').value = q.trim(); dep = 'all'; show(); toShop(); } };
addEventListener('hashchange', route); route();
