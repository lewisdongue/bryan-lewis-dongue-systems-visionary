const URL_ = 'https://boxblftwprdyddugtsem.supabase.co', KEY = 'sb_publishable_-AsZi--wJYT83OwWEnakHA_n0HAS_lJ';
async function post(path, body) { const r = await fetch(URL_ + path, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const t = await r.text(), d = t ? JSON.parse(t) : null; if (!r.ok) throw Object.assign(new Error((d && (d.message || d.error)) || 'network'), {}); return d; }
const rpc = (n, b) => post('/rest/v1/rpc/' + n, b || {}), pay = (b) => post('/functions/v1/dadadu-pay', b);
let mem = null; const get = () => { try { return localStorage.getItem('dadadu') || mem; } catch { return mem; } }, set = (t) => { mem = t; try { localStorage.setItem('dadadu', t); } catch {} }, drop = () => { mem = null; try { localStorage.removeItem('dadadu'); } catch {} };

const app = document.getElementById('app'), q = matchMedia('(max-width: 1100px)'); let frame = 0, wanted = null;
function draw() {
  document.getElementById('pc').media = q.matches ? 'all' : 'not all';
  app.replaceChildren(document.getElementById(q.matches ? 'p' : 'd').content.cloneNode(true));
  app.querySelectorAll('form[data-join]').forEach((f) => f.addEventListener('submit', join));
  app.querySelectorAll('a[href^="#pay-"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); buy(a.getAttribute('href').slice(5), a); }));
  count(); seats();
}
const say = (t) => app.querySelectorAll('[data-msg]').forEach((m) => { m.textContent = t; });
async function join(e) {
  e.preventDefault(); const f = e.target, b = f.querySelector('button'); b.disabled = true;
  try { set(await rpc('dadadu_join', { p_email: f.email.value, p_source: new URLSearchParams(location.search).get('utm_source') || document.referrer.split('/')[2] || 'direct' }));
    if (wanted) { const w = wanted; wanted = null; await buy(w); } else location.href = '/dadadu/student.html'; }
  catch (x) { say(x.message === 'bad_email' ? 'Check your email address, something is missing.' : x.message === 'slow_down' ? 'Too many tries from here. Wait an hour and start again.' : 'That did not go through. Try again.'); }
  b.disabled = false;
}
async function buy(plan) {
  rpc('dadadu_track', { p_step: 'checkout' }).catch(() => {});
  if (!get()) { wanted = plan; document.getElementById('free').scrollIntoView(); say('Leave your email first: it opens your student access. Payment comes right after.'); app.querySelector('input[type=email]').focus({ preventScroll: true }); return; }
  try { const r = await pay({ action: 'create', plan, token: get() }); location.href = r.url; }
  catch (x) { if (x.message === 'bad_request') drop(); note(x.message === 'payments_off' ? 'Enrollment opens very soon. Start session 1 now, it is free.' : x.message === 'sold_out' ? 'All the seats with Lewis are taken. The full program is still open.' : 'The payment page did not open. Nothing was charged. Try again.'); }
}
function note(t) { document.getElementById('note')?.remove(); const n = document.createElement('div'); n.id = 'note'; n.setAttribute('role', 'status'); n.textContent = t; n.className = 'up'; n.style.cssText = "position:fixed;left:16px;right:16px;bottom:96px;z-index:20;margin:0 auto;max-width:460px;box-sizing:border-box;padding:18px 22px;border-radius:18px;background:#4A1D96;color:#fff;font:600 17px/1.4 'Instrument Sans',sans-serif"; document.body.append(n); setTimeout(() => n.remove(), 9000); }
async function seats() { try { const o = await rpc('dadadu_offer'), m = o.find((x) => x.code === 'mentor'); app.querySelectorAll('[data-left]').forEach((e) => { e.textContent = m.left; }); } catch {} }
function count() {
  cancelAnimationFrame(frame); const e = app.querySelector('[data-members]'); if (!e || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let t0 = 0; const s = (t) => { t0 = t0 || t; const x = Math.min(1, ((t - t0) % 11000) / 5060); e.textContent = Math.round(800 + 263602 * (1 - Math.pow(1 - x, 3))).toLocaleString('en-US'); frame = requestAnimationFrame(s); }; frame = requestAnimationFrame(s);
}
draw(); q.addEventListener('change', draw);
if (location.hash) document.querySelector(location.hash.replace(/[^#\w-]/g, ''))?.scrollIntoView();
(async () => { const p = new URLSearchParams(location.search);
  if (p.get('paid') && p.get('token')) { note('Checking your payment...'); try { await pay({ action: 'capture', order: p.get('token') }); location.replace('/dadadu/student.html'); return; } catch { note('The payment is not confirmed yet. Reload this page in a minute.'); } return; }
  if (!sessionStorage.getItem('dv')) { sessionStorage.setItem('dv', '1'); rpc('dadadu_track', { p_step: 'view' }).catch(() => {}); } })();
