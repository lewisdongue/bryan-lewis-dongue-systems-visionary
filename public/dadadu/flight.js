// Dadadu hero: one scroll takes the visitor from the campus at sunset, above the clouds,
// to an egg in a nest that hatches into an eagle flying at the camera.
(() => {
  const hero = document.getElementById('flight');
  if (!hero) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { document.documentElement.classList.add('flat'); return; }
  const q = (s) => hero.querySelector(s);
  const L = {
    campus: q('.campus'), sky: q('.sky'), c1: q('.c1'), c2: q('.c2'), nest: q('.nest'), full: q('.nest .full'),
    empty: q('.nest .empty'), flash: q('.flash'), eagle: q('.eagle'), a1: q('.a1'), a3: q('.a3'),
    act1: q('.act1'), act2: q('.act2'), act3: q('.act3'), hint: q('.hint'), dust: q('.dust'),
  };
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = (x) => 1 - Math.pow(1 - x, 3);
  const inout = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const show = (el, o) => { el.style.opacity = o; el.style.visibility = o < 0.02 ? 'hidden' : 'visible'; };

  // the nest building starts close up (founder, Jan 1 2027): about 1.6x on phones, 1.7x on computers
  const Z = () => (innerWidth < 700 ? 1.6 : 1.7);
  let p = 0, tx = 0, ty = 0, px = 0, py = 0, vw = innerWidth, vh = innerHeight;

  function progress() {
    const r = hero.getBoundingClientRect();
    return clamp(-r.top / Math.max(1, r.height - vh));
  }

  function paint(t) {
    // camera push into the eagle on the nest, then the picture melts into the sky
    const push = inout(seg(p, 0, 0.44));
    L.campus.style.transform = `translate3d(${-px * 10}px,${-py * 8}px,0) scale(${Z() + push * 1.05})`;
    L.campus.style.filter = `blur(${seg(p, 0.26, 0.42) * 6}px) brightness(${1 + seg(p, 0.3, 0.42) * 0.5})`;
    L.campus.style.opacity = 1 - seg(p, 0.34, 0.45);

    L.a1.style.transform = `translate3d(0,${-ease(seg(p, 0.02, 0.24)) * 120}px,0)`;
    L.a1.style.opacity = 1 - seg(p, 0.06, 0.22);
    show(L.act1, 1 - seg(p, 0.03, 0.16));
    L.hint.style.opacity = 1 - seg(p, 0, 0.03);

    const skyIn = seg(p, 0.3, 0.44);
    L.sky.style.opacity = skyIn;
    L.sky.style.transform = `translate3d(${-px * 6}px,${-py * 4}px,0) scale(${1.16 - p * 0.14})`;
    L.c1.style.opacity = skyIn * 0.85 * (1 - seg(p, 0.92, 1) * 0.4);
    L.c1.style.backgroundPositionX = `${-p * 900 - px * 30}px`;
    L.c1.style.transform = `translate3d(0,${(1 - skyIn) * 60}px,0)`;
    L.c2.style.opacity = seg(p, 0.34, 0.48) * 0.75;
    L.c2.style.backgroundPositionX = `${-p * 2200 - px * 70}px`;

    // the nest rises and turns, like a product on a stand
    const rise = ease(seg(p, 0.38, 0.6)), fall = seg(p, 0.76, 0.96);
    const bob = Math.sin(t / 900) * 8;
    const ry = Math.sin(p * Math.PI * 4) * 11 + px * 8, rz = -8 + rise * 10;
    L.nest.style.opacity = seg(p, 0.38, 0.5) * (1 - seg(p, 0.86, 0.98));
    L.nest.style.transform = `translate3d(${px * 18}px,${(1 - rise) * vh * 0.42 + fall * vh * 0.4 + bob}px,0) scale(${0.72 + rise * 0.3 - fall * 0.25}) rotateY(${ry}deg) rotate(${rz}deg)`;
    show(L.act2, seg(p, 0.5, 0.55) * (1 - seg(p, 0.63, 0.68)));
    L.act2.style.transform = `translate3d(0,${(1 - seg(p, 0.5, 0.58)) * 40}px,0)`;

    // the egg hatches: a flash, the empty nest, the eagle takes off at the camera
    const hatch = seg(p, 0.69, 0.73);
    L.full.style.opacity = 1 - hatch;
    L.empty.style.opacity = hatch;
    L.flash.style.opacity = seg(p, 0.66, 0.71) * (1 - seg(p, 0.72, 0.8));
    L.flash.style.transform = `translateY(-12%) scale(${0.6 + seg(p, 0.66, 0.8) * 1.4})`;
    const fly = seg(p, 0.7, 1), f = inout(fly);
    L.eagle.style.opacity = seg(p, 0.7, 0.74);
    const ex = f * vw * 0.2 + Math.sin(fly * Math.PI) * vw * -0.14 + px * 26;
    const ey = -vh * 0.06 - f * vh * 0.3 + Math.sin(fly * Math.PI * 2) * 14;
    L.eagle.style.transform = `translate3d(${ex}px,${ey}px,0) scale(${0.22 + f * 2.2}) rotate(${-10 + f * 16}deg)`;

    L.a3.style.opacity = seg(p, 0.8, 0.88);
    L.a3.style.transform = `translate3d(0,${(1 - ease(seg(p, 0.8, 0.9))) * 70}px,0)`;
    show(L.act3, seg(p, 0.84, 0.9));
  }

  // gold light drifting in three depths, pulled by the pointer and the scroll
  const cv = L.dust, cx = cv.getContext('2d');
  const sprite = document.createElement('canvas'); sprite.width = sprite.height = 64;
  { const g = sprite.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,240,200,1)'); r.addColorStop(0.25, 'rgba(255,200,90,.7)'); r.addColorStop(1, 'rgba(255,170,40,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); }
  let motes = [], dpr = 1;
  function size() {
    vw = innerWidth; vh = innerHeight; dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = vw * dpr; cv.height = vh * dpr;
    const n = vw < 700 ? 38 : 70;
    motes = Array.from({ length: n }, () => ({ x: Math.random() * vw, y: Math.random() * vh, z: 0.25 + Math.random() * 0.75, s: Math.random() * 6.28 }));
  }
  let lastP = 0;
  function dust(t, dp) {
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, vw, vh);
    cx.globalCompositeOperation = 'lighter';
    const warm = 0.55 + seg(p, 0.3, 0.5) * 0.45;
    for (const m of motes) {
      m.y -= (0.12 + m.z * 0.35) + dp * vh * 1.6 * m.z;
      m.x += Math.sin(t / 2400 + m.s) * 0.15 * m.z;
      if (m.y < -20) { m.y = vh + 20; m.x = Math.random() * vw; }
      if (m.y > vh + 20) m.y = -20;
      const x = m.x + px * 60 * m.z, y = m.y + py * 40 * m.z, r = 2 + m.z * m.z * 16;
      cx.globalAlpha = warm * (0.25 + 0.6 * m.z) * (0.6 + 0.4 * Math.sin(t / 700 + m.s * 3));
      cx.drawImage(sprite, x - r, y - r, r * 2, r * 2);
    }
  }

  addEventListener('pointermove', (e) => { tx = e.clientX / vw - 0.5; ty = e.clientY / vh - 0.5; }, { passive: true });
  addEventListener('deviceorientation', (e) => { if (e.gamma == null) return; tx = clamp(e.gamma / 40, -0.5, 0.5); ty = clamp((e.beta - 45) / 60, -0.5, 0.5); }, { passive: true });
  addEventListener('resize', size, { passive: true });
  size();

  let on = true;
  new IntersectionObserver((es) => { on = es[0].isIntersecting; if (on) requestAnimationFrame(loop); }).observe(hero);
  function loop(t) {
    if (!on) return;
    p = progress();
    px += (tx - px) * 0.06; py += (ty - py) * 0.06;
    const dp = p - lastP; lastP = p;
    paint(t); dust(t, dp);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
