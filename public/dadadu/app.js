const URL_ = 'https://boxblftwprdyddugtsem.supabase.co', KEY = 'sb_publishable_-AsZi--wJYT83OwWEnakHA_n0HAS_lJ';
async function post(path, body) { const r = await fetch(URL_ + path, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const t = await r.text(), d = t ? JSON.parse(t) : null; if (!r.ok) throw Object.assign(new Error((d && (d.message || d.error)) || 'network'), {}); return d; }
const rpc = (n, b) => post('/rest/v1/rpc/' + n, b || {}), pay = (b) => post('/functions/v1/dadadu-pay', b);
let mem = null; const get = () => { try { return localStorage.getItem('dadadu') || mem; } catch { return mem; } }, set = (t) => { mem = t; try { localStorage.setItem('dadadu', t); } catch {} }, drop = () => { mem = null; try { localStorage.removeItem('dadadu'); } catch {} };

// page
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let wanted = null;
const say = (t) => $$('[data-msg]').forEach((m) => { m.textContent = t; });
function toForm(text) { const s = $('#free'); s.scrollIntoView({ block: 'center' }); say(text); s.querySelector('input').focus({ preventScroll: true }); }
async function join(e) {
  e.preventDefault(); const f = e.target, b = f.querySelector('button'); b.disabled = true;
  try { set(await rpc('dadadu_join', { p_email: f.email.value, p_source: new URLSearchParams(location.search).get('utm_source') || document.referrer.split('/')[2] || 'direct' }));
    if (wanted) { const w = wanted; wanted = null; if (!await buy(w)) setTimeout(() => { location.href = '/dadadu/student.html'; }, 2600); } else location.href = '/dadadu/student.html'; }
  catch (x) { say(x.message === 'bad_email' ? 'Check your email address, something is missing.' : x.message === 'slow_down' ? 'Too many tries from here. Wait an hour and start again.' : 'That did not go through. Try again.'); }
  b.disabled = false;
}
async function buy(plan) {
  rpc('dadadu_track', { p_step: 'checkout' }).catch(() => {});
  if (!get()) { wanted = plan; toForm('Leave your email first: it opens your student access. Payment comes right after.'); return; }
  try { const r = await pay({ action: 'create', plan, token: get() }); location.href = r.url; return true; }
  catch (x) { if (x.message === 'bad_request') drop(); note(x.message === 'payments_off' ? 'Enrollment opens very soon. The first chapter is free meanwhile.' : x.message === 'sold_out' ? 'All the seats with Lewis are taken. The full program is still open.' : 'The payment page did not open. Nothing was charged. Try again.'); }
}
function note(t) { $('#note')?.remove(); const n = document.createElement('div'); n.id = 'note'; n.setAttribute('role', 'status'); n.textContent = t; n.style.cssText = 'position:fixed;left:16px;right:16px;bottom:90px;z-index:20;margin:0 auto;max-width:460px;padding:18px 22px;border-radius:16px;background:#fff;color:#0a1a44;box-shadow:0 12px 40px rgba(5,10,28,.35);font-weight:700'; document.body.append(n); setTimeout(() => n.remove(), 9000); }
$$('form[data-join]').forEach((f) => f.addEventListener('submit', join));
$$('a[href^="#pay-"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); buy(a.getAttribute('href').slice(5)); }));
// one-minute preview: plays the first 60 seconds, then offers the choice
const LIMIT = 60; let player, timer;
const ended = () => { clearInterval(timer); try { player.pauseVideo(); } catch {} $('#after').hidden = false; };
function watchPreview() {
  $('#play').hidden = true; rpc('dadadu_track', { p_step: 'offer' }).catch(() => {});
  const make = () => { player = new YT.Player('yt', { videoId: 'TMp0V_8rvu4', host: 'https://www.youtube-nocookie.com', playerVars: { autoplay: 1, playsinline: 1, rel: 0, end: LIMIT }, events: { onReady: (e) => e.target.playVideo(), onStateChange: (e) => { clearInterval(timer); if (e.data === 1) timer = setInterval(() => { if (player.getCurrentTime() >= LIMIT) ended(); }, 250); if (e.data === 0) ended(); } } }); };
  if (window.YT && YT.Player) return make();
  window.onYouTubeIframeAPIReady = make; const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { $('#play').hidden = false; note('The video did not load. Check your connection and press play again.'); }; document.head.append(s);
}
$('#play').addEventListener('click', watchPreview);
$('#again').addEventListener('click', () => { $('#after').hidden = true; player.seekTo(0); player.playVideo(); });
if (get()) $('[data-mine]').hidden = false;
// proof tabs and zoom
const tabs = $$('[role=tab]');
tabs.forEach((t) => t.addEventListener('click', () => tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); $('#' + x.getAttribute('aria-controls')).hidden = !on; })));
const z = $('#zoom'), zi = z.querySelector('img');
$$('[data-zoom]').forEach((b) => b.addEventListener('click', () => { zi.src = b.dataset.zoom; zi.alt = b.dataset.cap; zi.className = ''; z.querySelector('p').textContent = b.dataset.cap + '. Tap the screen to zoom in.'; z.showModal(); }));
zi.addEventListener('click', () => zi.classList.toggle('z'));
z.querySelector('button').addEventListener('click', () => z.close());
z.addEventListener('click', (e) => { if (e.target === z) z.close(); });
// press stays put under a finger
$$('.strip').forEach((s) => { s.addEventListener('touchstart', () => s.classList.add('hold'), { passive: true }); ['touchend', 'touchcancel'].forEach((n) => s.addEventListener(n, () => setTimeout(() => s.classList.remove('hold'), 2500), { passive: true })); });
// the number climbs when it comes into view
const num = $('[data-count]');
if (!still) new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect(); let t0; const to = +num.dataset.count;
  const step = (t) => { t0 = t0 || t; const x = Math.min(1, (t - t0) / 1800); num.textContent = Math.round(800 + (to - 800) * (1 - Math.pow(1 - x, 3))).toLocaleString('en-US'); if (x < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, { threshold: .6 }).observe(num);
// phone button appears once the first form is gone, and leaves when another form or the prices are on screen
const bar = $('.bar'), seen = new Set();
const io = new IntersectionObserver((es) => { es.forEach((e) => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); bar.classList.toggle('on', !seen.size); });
[$('.hero'), $('#preview'), $('.end'), $('#price'), $('footer')].forEach((e) => io.observe(e));
rpc('dadadu_offer').then((o) => { const m = o.find((x) => x.code === 'mentor'); $('[data-left]').textContent = m.left; }).catch(() => {});
(async () => { const p = new URLSearchParams(location.search);
  if (p.get('paid') && p.get('token')) { note('Checking your payment...'); try { await pay({ action: 'capture', order: p.get('token') }); location.replace('/dadadu/student.html'); } catch { note('The payment is not confirmed yet. Reload this page in a minute.'); } return; }
  let v; try { v = sessionStorage.getItem('dv'); sessionStorage.setItem('dv', '1'); } catch {}
  if (!v) rpc('dadadu_track', { p_step: 'view' }).catch(() => {}); })();
