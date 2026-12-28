// Put the TikTok and Facebook addresses here. While one is empty, its button says "Opening soon".
const LINKS = { tiktok: 'https://www.tiktok.com/@makarpenter', facebook: 'https://www.facebook.com/profile.php?id=61597717754964' };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// videos and posts people open, counted without cookies (GoatCounter)
const count = (name) => { try { window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) { /* counter blocked or not loaded */ } };
document.addEventListener('click', (e) => { const v = $('video', e.target.closest('.play') || document.createElement('i')); if (v && !v.paused) count('video-' + v.getAttribute('src').replace(/^v\/|\.mp4$/g, '')); });

// the latest posts load only when somebody asks for them
for (const b of $$('[data-feed]')) b.onclick = () => {
  const box = b.parentNode, w = Math.min(500, Math.floor(box.clientWidth)); box.classList.add('on'); count('show-posts-' + b.dataset.feed);
  if (b.dataset.feed === 'facebook') { box.innerHTML = `<iframe title="Mak'arpenter on Facebook" width="${w}" height="640" allow="encrypted-media" src="https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(LINKS.facebook)}&tabs=timeline&width=${w}&height=640&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false"></iframe><p class="open"><a target="_blank" rel="noopener" href="${LINKS.facebook}">Open Mak'arpenter on Facebook</a></p>`;
    // some browsers and previews block Facebook inside other pages: say so instead of leaving an empty box
    document.addEventListener('securitypolicyviolation', (e) => { if (e.blockedURI.includes('facebook.com')) { box.classList.remove('on'); box.innerHTML = `<div class="shut"><p>Facebook does not open inside this page. Our posts are on Facebook itself.</p><a class="btn" target="_blank" rel="noopener" href="${LINKS.facebook}">Open Mak'arpenter on Facebook</a></div>`; } }); }
  else { box.innerHTML = `<blockquote class="tiktok-embed" cite="${LINKS.tiktok}" data-unique-id="makarpenter" data-embed-type="creator" style="max-width:780px;min-width:288px;margin:0"><section><a class="btn" target="_blank" rel="noopener" href="${LINKS.tiktok}">Open @makarpenter on TikTok</a></section></blockquote>`; const t = document.createElement('script'); t.async = true; t.src = 'https://www.tiktok.com/embed.js'; document.body.append(t); }
};


for (const a of $$('[data-social]')) { const u = LINKS[a.dataset.social]; if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; } else if (a.classList.contains('btn')) { a.textContent = 'Opening soon'; a.setAttribute('aria-disabled', 'true'); } }

for (const b of $$('.play')) { const m = $('video', b); b.onclick = () => { if (!m.paused) { m.pause(); return; } for (const o of $$('.play video')) if (o !== m) o.pause(); m.play(); }; for (const n of ['play', 'pause']) m.addEventListener(n, () => { b.classList.toggle('on', !m.paused); b.setAttribute('aria-label', (m.paused ? 'Play the video: ' : 'Pause the video: ') + b.dataset.name); }); }
