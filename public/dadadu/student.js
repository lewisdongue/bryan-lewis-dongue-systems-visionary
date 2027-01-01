const URL_ = 'https://boxblftwprdyddugtsem.supabase.co', KEY = 'sb_publishable_-AsZi--wJYT83OwWEnakHA_n0HAS_lJ';
async function post(path, body) { const r = await fetch(URL_ + path, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const t = await r.text(), d = t ? JSON.parse(t) : null; if (!r.ok) throw Object.assign(new Error((d && (d.message || d.error)) || 'network'), {}); return d; }
const rpc = (n, b) => post('/rest/v1/rpc/' + n, b || {});
let mem = null; const get = () => { try { return localStorage.getItem('dadadu') || mem; } catch { return mem; } }, drop = () => { mem = null; try { localStorage.removeItem('dadadu'); } catch {} };
const FS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
(async () => {
const $ = (i) => document.getElementById(i), T = ["The million-dollar idea", "Build the product alone", "Your first 1,000 users", "From 1,000 to 1 million", "Make money", "Media and credibility", "Raise money", "Recruit and lead"];
let me; const token = get();
if (!token) { location.replace('/dadadu#courses'); return; }
try { me = await rpc('dadadu_me', { p_token: token }); } catch { document.body.insertAdjacentHTML('beforeend', '<p style="padding:40px 20px;font-size:19px">The connection failed. Reload the page to try again.</p>'); return; }
if (!me) { drop(); location.replace('/dadadu#courses'); return; }
let cur = [1, 1];
const of = (s) => me.chapters.filter((c) => c.s === s), full = (s) => of(s).every((c) => c.done), next = () => me.chapters.find((c) => c.open && !c.done);
const fill = (tube, p, label) => { tube.querySelector('.liq').style.height = Math.max(4, p * 100) + '%'; if (label) label.textContent = Math.round(p * 100) + '%'; };
const tubeEl = (p) => { const t = document.createElement('div'); t.className = 'tube sm'; t.innerHTML = '<div class="liq"></div><span class="shine"></span>'; requestAnimationFrame(() => fill(t, p)); return t; };
const WORDS = [[0, 'starting'], [0.15, 'growing'], [0.4, 'taking shape'], [0.7, 'almost ready'], [1, 'ready to fly']];
function toast(m) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = m; document.body.append(d); setTimeout(() => d.remove(), 2600); }
function burst() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.className = 'burst'; c.width = innerWidth; c.height = innerHeight; document.body.append(c);
  const P = Array.from({ length: 90 }, () => ({ x: innerWidth / 2, y: innerHeight * 0.55, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, r: 3 + Math.random() * 4, c: ['#5ab4ff', '#1f7bf0', '#16b36c', '#ffc21a'][Math.random() * 4 | 0] }));
  let n = 0; (function f() { x.clearRect(0, 0, c.width, c.height); for (const p of P) { p.vy += 0.4; p.x += p.vx; p.y += p.vy; x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); } if (++n < 90) requestAnimationFrame(f); else c.remove(); })();
}
function home() {
  $('watch').hidden = true; $('home').hidden = false; scrollTo(0, 0);
  const n = me.chapters.filter((c) => c.done).length, p = n / me.chapters.length, nx = next();
  fill($('T'), p, $('pct'));
  $('word').textContent = WORDS.filter(([v]) => p >= v).pop()[1];
  $('line').textContent = p === 1 ? 'Your nest is finished. Your startup can fly.' : n + ' of ' + me.chapters.length + ' chapters done. Every chapter fills your tube. At 100%, your startup leaves the nest.';
  $('up').hidden = !!me.plan;
  $('gono').textContent = nx ? 'Continue: session ' + nx.s + ', chapter ' + nx.c : me.plan ? 'Well done' : 'Open the whole program';
  $('got').textContent = nx ? nx.t : me.plan ? 'All sessions finished' : 'Enroll to continue';
  $('go').onclick = () => nx ? watch(nx.s, nx.c) : me.plan ? watch(8, 6) : (location.href = '/dadadu#courses');
  $('list').replaceChildren(...T.map((t, k) => { const s = k + 1, L = of(s), o = L[0].open, f = full(s), d = L.filter((c) => c.done).length, b = document.createElement('button');
    b.className = 'ses'; b.setAttribute('aria-current', !!nx && nx.s === s);
    b.innerHTML = '<span class="n"></span><span class="t"><b></b><small></small></span>';
    const [a, m] = b.children; a.textContent = f ? '\u2713' : s; if (f) a.classList.add('ok');
    m.children[0].textContent = t; m.children[1].textContent = f ? 'Finished' : d + ' of ' + L.length + ' chapters';
    if (o) b.append(tubeEl(d / L.length)); else { const l = document.createElement('span'); l.className = 'lock'; l.textContent = 'Enroll'; b.append(l); }
    b.onclick = () => o ? watch(s, (L.find((c) => !c.done) || L[0]).c) : (location.href = '/dadadu#courses'); return b; }));
}
function fsBtn(box, video) {
  const b = document.createElement('button'); b.className = 'fs'; b.setAttribute('aria-label', 'Full screen'); b.innerHTML = FS;
  b.onclick = () => { if (document.fullscreenElement) return document.exitFullscreen(); if (box.requestFullscreen) box.requestFullscreen().catch(() => video && video.webkitEnterFullscreen && video.webkitEnterFullscreen()); else if (video && video.webkitEnterFullscreen) video.webkitEnterFullscreen(); else if (box.webkitRequestFullscreen) box.webkitRequestFullscreen(); };
  return b;
}
function watch(s, c) {
  cur = [s, c]; $('home').hidden = true; $('watch').hidden = false; scrollTo(0, 0);
  const L = of(s), ch = L.find((x) => x.c === c), v = $('vid'), doneN = L.filter((x) => x.done).length; v.replaceChildren();
  const live = (f) => fill($('ST'), (doneN + (ch.done ? 0 : f)) / L.length, $('spct'));
  live(0);
  if (ch.video) { const e = document.createElement('video'); e.src = ch.video; e.controls = true; e.playsInline = true; e.poster = '/dadadu/img/campus_w.webp';
    e.ontimeupdate = () => e.duration && live(Math.min(1, e.currentTime / e.duration)); e.onended = () => fin(); v.append(e, fsBtn(v, e)); }
  else { v.innerHTML = '<img src="/dadadu/img/campus_w.webp" alt="The Dadadu nest at sunset"><p class="soon">This video is coming soon</p>'; v.append(fsBtn(v, null)); }
  $('bar').replaceChildren(...L.map((x) => { const i = document.createElement('i'); if (x.done) i.className = 'on'; else if (x.c === c) i.className = 'now'; return i; }));
  $('wno').textContent = 'Session ' + s + ', chapter ' + c + ' of ' + L.length; $('wt').textContent = ch.t;
  $('fin').textContent = ch.done ? (c < L.length && L[c].open ? 'Next chapter' : 'Back to my nest') : 'Finish chapter ' + c; $('fin').onclick = fin;
  $('chs').replaceChildren(...L.map((x) => { const b = document.createElement('button'); b.className = 'ch' + (x.done ? ' ok' : ''); b.setAttribute('aria-current', x.c === c); b.innerHTML = '<span></span><span></span>'; b.children[0].textContent = x.done ? '\u2713' : x.c; b.children[1].textContent = x.t; b.onclick = () => x.open ? watch(s, x.c) : (location.href = '/dadadu#courses'); return b; }));
  const k = $('card'); k.replaceChildren();
  if (!me.plan && ch.done) k.innerHTML = '<div class="mission"><b>Chapter done. Keep going.</b><p>All eight sessions with Lewis, $999, one payment.</p><a class="blue" href="/dadadu#courses">Enroll</a></div>';
  else if (s === 1 && me.plan) k.innerHTML = '<div class="mission"><b>Your mission: ten conversations.</b><p>Ask ten people about the problem, never about your idea.</p></div>';
}
async function fin() {
  const [s, c] = cur, L = of(s), ch = L.find((x) => x.c === c);
  if (!ch.done) { $('fin').disabled = true; try { if (await rpc('dadadu_done', { p_token: token, p_session: s, p_chapter: c })) ch.done = true; } catch {} $('fin').disabled = false;
    if (!ch.done) { $('fin').textContent = 'Not saved. Try again'; return; }
    burst(); const n = me.chapters.filter((x) => x.done).length; toast('Your nest is ' + Math.round((n / me.chapters.length) * 100) + '% full');
    if (!me.plan || full(s)) return watch(s, c); }
  c < L.length && L[c].open ? watch(s, c + 1) : home();
}
$('back').onclick = home; home();
})();
