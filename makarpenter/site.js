// Put the TikTok and Facebook addresses here. While one is empty, its button says "Opening soon".
const LINKS = { tiktok: 'https://www.tiktok.com/@makarpenter', facebook: 'https://www.facebook.com/profile.php?id=61597717754964' };
const TEL = '263774759835', MAIL = 'tinashemako.tm@gmail.com';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

{ const h = $('.head'), b = $('.menu'); b.onclick = () => { const o = h.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.textContent = o ? 'Close' : 'Menu'; };
  h.addEventListener('keydown', (e) => { if (e.key === 'Escape' && h.classList.contains('open')) { b.click(); b.focus(); } }); }

for (const a of $$('[data-social]')) { const u = LINKS[a.dataset.social]; if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; } else if (a.classList.contains('btn')) { a.textContent = 'Opening soon'; a.setAttribute('aria-disabled', 'true'); } }

for (const b of $$('.play')) { const m = $('video', b); b.onclick = () => (m.paused ? m.play() : m.pause()); for (const n of ['play', 'pause']) m.addEventListener(n, () => { b.classList.toggle('on', !m.paused); b.setAttribute('aria-label', m.paused ? 'Play the video of the drinks cabinet opening' : 'Pause the video'); }); }

// the designs page: a wall of pictures, and one large picture that opens over it
{ const view = $('#view');
  if (view) {
    const cards = $$('.grid .card'), tabs = $$('.fl button'), pic = $('.show img', view), ids = cards.map((c) => c.dataset.id), cats = tabs.map((t) => t.dataset.k), nb = $('#v-near');
    let now = '', cat = 'all', close = false;
    const filter = (k) => {
      cat = k;
      for (const t of tabs) { const on = t.dataset.k === k, p = t.parentNode; t.setAttribute('aria-pressed', on); if (on && p.scrollWidth > p.clientWidth) p.scrollTo({ left: t.offsetLeft - 24 }); }
      let n = 0; for (const c of cards) { c.hidden = k !== 'all' && !c.dataset.c.split(' ').includes(k); n += !c.hidden; }
      $('#count').textContent = n + (n === 1 ? ' design' : ' designs');
    };
    const list = () => cards.filter((c) => !c.hidden).map((c) => c.dataset.id), near = (d) => { const l = list(), i = l.indexOf(now); return l[(i + d + l.length) % l.length]; };
    const draw = () => { pic.src = `d/${now}${close ? '-near' : ''}.webp`; pic.alt = INFO[now][0] + ', example design' + (close ? ', closer view' : ''); nb.textContent = close ? 'See it all' : 'Look closer'; };
    const show = (id) => {
      now = id; close = false; const [name, about, more] = INFO[id];
      $('#v-name').textContent = name; $('#v-about').textContent = about; $('#v-want').href = `start.html#like-${id}`; nb.hidden = !more; draw();
      if (!view.open) { view.showModal(); document.documentElement.style.overflow = 'hidden'; }
      new Image().src = `d/${near(1)}.webp`; if (more) new Image().src = `d/${id}-near.webp`;
    };
    const here = (k) => { try { history.replaceState(null, '', k === 'all' ? location.pathname : '#' + k); } catch (e) { /* some previews do not allow it */ } };
    const go = (d) => { const id = near(d); here(id); show(id); };
    const route = () => { const h = location.hash.slice(1); if (ids.includes(h)) { show(h); return; } if (view.open) view.close(); filter(cats.includes(h) ? h : cat); };
    view.addEventListener('close', () => { document.documentElement.style.overflow = ''; if (ids.includes(location.hash.slice(1))) here(cat); const c = cards.find((q) => q.dataset.id === now); if (c && !c.hidden) c.focus({ preventScroll: true }); now = ''; });
    view.addEventListener('click', (e) => { if (e.target === view) view.close(); });
    view.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
    let x0 = null; view.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true }); view.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 60) go(d < 0 ? 1 : -1); });
    $('#v-x').onclick = () => view.close(); $('#v-p').onclick = () => go(-1); $('#v-n').onclick = () => go(1); nb.onclick = () => { close = !close; draw(); };
    for (const c of cards) c.onclick = (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); here(c.dataset.id); show(c.dataset.id); };
    for (const t of tabs) t.onclick = () => { filter(t.dataset.k); here(t.dataset.k); const f = $('.filters'); if (f.getBoundingClientRect().top <= 1) scrollTo({ top: $('.grid').getBoundingClientRect().top + scrollY - f.offsetHeight - 20, behavior: 'instant' }); };
    addEventListener('hashchange', route); filter('all'); route();
  } }

{ const f = $('#project');
  if (f) {
    const say = $('#say'), val = (n) => String(new FormData(f).get(n) || '').trim();
    const need = (id, text) => { const e = $('#' + id), bad = !e.value.trim(); e.closest('div').classList.toggle('bad', bad); e.setAttribute('aria-invalid', bad); $('#' + id + '-err').textContent = bad ? text : ''; return bad ? e : null; };
    const text = () => ["Hello Mak'arpenter, I would like a design.", 'For: ' + val('for'), val('width') && 'Width: ' + val('width'), val('height') && 'Height: ' + val('height'), val('more') && 'Details: ' + val('more'), 'Name: ' + val('name'), val('reply') && 'Reply to: ' + val('reply')].filter(Boolean).join('\n');
    const check = (mail) => { $('#reply-err').textContent = ''; const bad = [need('name', 'Please write your name.'), mail && need('reply', 'Please write a WhatsApp number or an email, so we can answer you.')].filter(Boolean); if (bad[0]) bad[0].focus(); return !bad[0]; };
    $('#by-wa').onclick = (e) => { if (!check(false)) return e.preventDefault(); e.currentTarget.href = `https://wa.me/${TEL}?text=${encodeURIComponent(text())}`; };
    f.onsubmit = async (e) => { e.preventDefault(); if (!check(true)) return; const b = $('#by-mail'); b.disabled = true; say.textContent = 'Sending…';
      try { const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: 'a3eb4270-8989-492d-9fc3-cbc304f82dcc', subject: "Mak'arpenter: new design request", from_name: "Mak'arpenter website", botcheck: val('botcheck'), message: text() }) }), j = await r.json(); if (!r.ok || !j.success) throw 0; const to = val('reply'); f.reset(); say.textContent = `Sent. Thank you. We will answer you at ${to}.`; }
      catch { say.textContent = 'That did not send. '; const a = document.createElement('a'); a.href = `mailto:${MAIL}?subject=${encodeURIComponent('Design request')}&body=${encodeURIComponent(text())}`; a.textContent = 'Send it from your own email instead.'; say.append(a); }
      b.disabled = false; };
    const h = location.hash.slice(1), like = h.startsWith('like-') && window.NAMES && NAMES[h.slice(5)], k = like ? like[1] : h, r = k && $(`[name=for][data-k="${CSS.escape(k)}"]`); if (r) r.checked = true;
    if (like) $('#more').value = `Something like your example "${like[0]}". `;
  } }
