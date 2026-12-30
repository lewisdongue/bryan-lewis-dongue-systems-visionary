const URL_ = 'https://boxblftwprdyddugtsem.supabase.co', KEY = 'sb_publishable_-AsZi--wJYT83OwWEnakHA_n0HAS_lJ';
async function post(path, body) { const r = await fetch(URL_ + path, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const t = await r.text(), d = t ? JSON.parse(t) : null; if (!r.ok) throw Object.assign(new Error((d && (d.message || d.error)) || 'network'), {}); return d; }
const rpc = (n, b) => post('/rest/v1/rpc/' + n, b || {}), pay = (b) => post('/functions/v1/dadadu-pay', b);
let mem = null; const get = () => { try { return localStorage.getItem('dadadu') || mem; } catch { return mem; } }, set = (t) => { mem = t; try { localStorage.setItem('dadadu', t); } catch {} }, drop = () => { mem = null; try { localStorage.removeItem('dadadu'); } catch {} };
(async () => {
const $ = (i) => document.getElementById(i), T = ["The million-dollar idea", "Build the product alone", "Your first 1,000 users", "From 1,000 to 1 million", "Make money", "Media and credibility", "Raise money", "Recruit and lead"], INK = '#0a1a44', MAR = '#ffc21a';
let me; const token = get();
if (!token) { location.replace('/dadadu#preview'); return; }
try { me = await rpc('dadadu_me', { p_token: token }); } catch { document.body.insertAdjacentHTML('beforeend', '<p style="padding:40px 20px;font-size:19px">The connection failed. Reload the page to try again.</p>'); return; }
if (!me) { drop(); location.replace('/dadadu#preview'); return; }
let cur = [1, 1];
const of = (s) => me.chapters.filter((c) => c.s === s), full = (s) => of(s).every((c) => c.done), next = () => me.chapters.find((c) => c.open && !c.done);
function home() {
  $('watch').hidden = true; $('home').hidden = false; scrollTo(0, 0);
  const n = me.chapters.filter((c) => c.done).length, p = n / me.chapters.length, nx = next();
  $('pct').textContent = Math.round(p * 100) + '%';
  $('line').textContent = p === 1 ? 'Your nest is finished. Time to fly.' : 'At 100%, your startup leaves the nest.';
  document.querySelectorAll('[data-st]').forEach((e) => { const i = +e.dataset.st; e.style.opacity = i === 8 ? (p === 1 ? 1 : 0) : Math.max(i === 1 ? .9 : 0, Math.min(1, p * 8 - (i - 1))); });
  $('fly').hidden = p < 1; $('up').hidden = !!me.plan;
  $('gono').textContent = nx ? 'Session ' + nx.s + ', chapter ' + nx.c : me.plan ? 'Well done' : 'Free chapter done';
  $('got').textContent = nx ? nx.t : me.plan ? 'All sessions finished' : 'Open the whole program';
  $('go').onclick = () => nx ? watch(nx.s, nx.c) : me.plan ? watch(8, 6) : (location.href = '/dadadu#price');
  $('list').replaceChildren(...T.map((t, k) => { const s = k + 1, li = document.createElement('li'), b = document.createElement('button'), o = of(s)[0].open, f = full(s);
    b.className = 's D'; b.setAttribute('aria-current', !!nx && nx.s === s);
    b.innerHTML = '<span class="n"></span><span></span><small></small>'; const [a, m, z] = b.children;
    a.textContent = f ? '\u2713' : s; if (f) { a.style.background = '#1747d1'; a.style.color = '#fff'; } else if (nx && nx.s === s) a.style.background = MAR;
    m.textContent = t; z.textContent = f ? 'Finished' : !o ? 'Enroll' : s === 1 ? '1 free chapter' : '3 hours';
    b.onclick = () => o ? watch(s, (of(s).find((c) => !c.done) || of(s)[0]).c) : (location.href = '/dadadu#price'); li.append(b); return li; }));
}
function watch(s, c) {
  cur = [s, c]; $('home').hidden = true; $('watch').hidden = false; scrollTo(0, 0);
  const L = of(s), ch = L.find((x) => x.c === c), v = $('vid'); v.replaceChildren();
  if (ch.video) { const e = document.createElement('video'); e.src = ch.video; e.controls = true; e.playsInline = true; e.onended = () => fin(); v.append(e); }
  else v.innerHTML = '<img class="ken" src="/dadadu/img/nest_w.webp" alt="A young eagle in its nest"><p>This video is coming soon</p>';
  $('bar').replaceChildren(...L.map((x) => { const i = document.createElement('i'); if (x.done) i.className = 'on'; return i; }));
  $('wno').textContent = 'Session ' + s + ', chapter ' + c + ' of ' + L.length; $('wt').textContent = ch.t;
  $('fin').textContent = ch.done ? (c < L.length && L[c].open ? 'Next chapter' : 'Back to my nest') : 'Finish chapter ' + c; $('fin').onclick = fin;
  $('chs').replaceChildren(...L.map((x) => { const b = document.createElement('button'); b.className = 'c'; b.setAttribute('aria-current', x.c === c); b.innerHTML = '<span></span><span></span>'; b.children[0].textContent = x.done ? '\u2713' : x.c; b.children[1].textContent = x.t; b.onclick = () => x.open ? watch(s, x.c) : (location.href = '/dadadu#price'); return b; }));
  const k = $('card'); k.replaceChildren();
  if (s === 1 && !me.plan && ch.done) k.innerHTML = '<div class="card up" style="background:' + MAR + ';color:' + INK + '"><b class="D">First chapter done. Keep going.</b><p>All eight sessions, $999, once.</p><a class="b cta" href="/dadadu#price" style="margin-top:16px;background:' + INK + ';color:#fff">Enroll</a></div>';
  else if (s === 1 && me.plan) k.innerHTML = '<div class="card" style="background:#17295c"><b class="D">Your mission: ten conversations.</b><p>Ask ten people about the problem, never about your idea.</p></div>';
}
async function fin() {
  const [s, c] = cur, L = of(s), ch = L.find((x) => x.c === c);
  if (!ch.done) { $('fin').disabled = true; try { if (await rpc('dadadu_done', { p_token: token, p_session: s, p_chapter: c })) ch.done = true; } catch {} $('fin').disabled = false;
    if (!ch.done) { $('fin').textContent = 'Not saved. Try again'; return; }
    if (!me.plan || full(s)) return watch(s, c); }
  c < L.length && L[c].open ? watch(s, c + 1) : home();
}
$('back').onclick = home; home();
})();
