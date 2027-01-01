// Dadadu as an app: three tabs at the bottom. Home on the left, the green globe (the courses)
// in the middle, the profile on the right. The globe shows the courses to students, and the
// preview with the payment to everyone else.
(() => {
  const URL_ = 'https://boxblftwprdyddugtsem.supabase.co', KEY = 'sb_publishable_-AsZi--wJYT83OwWEnakHA_n0HAS_lJ';
  const $ = (s) => document.querySelector(s);
  const token = (() => { try { return localStorage.getItem('dadadu'); } catch { return null; } })();
  const VIEWS = { home: $('#v-home'), courses: $('#v-courses'), me: $('#v-me') };
  // old links (#preview, #price, #program) open the courses tab
  const route = () => {
    const h = location.hash.slice(1);
    const tab = VIEWS[h] ? h : ['preview', 'price', 'program', 'free'].includes(h) ? 'courses' : h.startsWith('pay-') ? null : 'home';
    if (!tab) return;
    Object.entries(VIEWS).forEach(([k, v]) => { v.hidden = k !== tab; });
    document.querySelectorAll('.dock a').forEach((a) => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (VIEWS[h] || !h) scrollTo(0, 0); else requestAnimationFrame(() => document.getElementById(h)?.scrollIntoView());
  };
  addEventListener('hashchange', route);
  route();

  // who is here: a student sees his courses, anyone else the preview and the payment
  (async () => {
    if (!token) return;
    let me = null;
    try {
      const r = await fetch(URL_ + '/rest/v1/rpc/dadadu_me', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_token: token }) });
      if (r.ok) me = await r.json();
    } catch {}
    if (!me) return;
    const mail = String(me.email || '');
    $('#me-out').hidden = true; $('#me-in').hidden = false;
    $('#ini').textContent = (mail[0] || 'D').toUpperCase();
    $('#me-mail').textContent = mail || 'Your nest';
    $('#me-plan').textContent = me.plan ? (me.plan === 'mentor' ? 'With Lewis, personally' : 'The full program') : 'Not enrolled yet';
    if (me.plan && Array.isArray(me.chapters)) {
      const done = me.chapters.filter((c) => c.done).length;
      $('#pct').textContent = Math.round((done / Math.max(1, me.chapters.length)) * 100) + '%';
      $('#wall').hidden = true; $('#mine').hidden = false;
    }
  })();
  $('#out')?.addEventListener('click', () => { try { localStorage.removeItem('dadadu'); } catch {} location.hash = '#home'; location.reload(); });
})();
