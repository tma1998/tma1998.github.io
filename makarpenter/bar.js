// Every page: how many designs are waiting in "Your list", and which contact links people tap (counted without cookies).
{ let n = 0; try { n = JSON.parse(localStorage.getItem('makarpenter-list') || '[]').reduce((a, r) => a + (r.q || 1), 0); } catch (e) { /* private window */ }
  const b = document.querySelector('#to-list'); if (b) { b.querySelector('#n').textContent = n; b.setAttribute('aria-label', `Your list, ${n} ${n === 1 ? 'design' : 'designs'}`); }
  const f = document.querySelector('.find[action]'); if (f) f.addEventListener('submit', (e) => { e.preventDefault(); const q = f.q.value.trim(); location.href = f.getAttribute('action') + (q ? '#q-' + encodeURIComponent(q) : '#designs'); });
  const here = document.querySelector('.dep [aria-current]'); if (here) here.parentNode.scrollLeft = here.offsetLeft - 24;
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href]'); if (!a || a.id === 'by-wa') return; const u = a.href, name = u.includes('wa.me') ? 'tap-whatsapp' : u.startsWith('tel:') ? 'tap-call' : u.startsWith('mailto:') ? 'tap-email' : u.includes('tiktok.com') ? 'tap-tiktok' : u.includes('facebook.com') ? 'tap-facebook' : '';
    if (name) try { window.goatcounter.count({ path: name, title: name, event: true }); } catch (x) { /* counter blocked or not loaded */ } }); }
