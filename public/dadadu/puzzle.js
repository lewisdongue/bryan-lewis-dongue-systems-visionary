// Dadadu hero: the campus picture builds itself like a jigsaw puzzle in under 8 seconds.
// The ground lands first, then the buildings and the nest, the golden eagle last.
(() => {
  const box = document.querySelector('#flight .campus');
  const img = box && box.querySelector('img');
  if (!img || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (scrollY > innerHeight * 0.5) return;
  img.style.opacity = '0';
  const run = () => {
    const W = box.offsetWidth, H = box.offsetHeight, iw = img.naturalWidth, ih = img.naturalHeight;
    if (!W || !H || !iw) { img.style.opacity = ''; return; }
    const dpr = Math.min(2, devicePixelRatio || 1);
    const cv = document.createElement('canvas');
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    box.appendChild(cv);
    const cx = cv.getContext('2d');
    // where the picture sits inside the box (object-fit: cover, centred)
    const k = Math.max(W / iw, H / ih), dw = iw * k, dh = ih * k, ox = (W - dw) / 2, oy = (H - dh) / 2;
    const C = W < 700 ? 6 : 9, R = W < 700 ? 4 : 5, pw = W / C, ph = H / R, pad = Math.ceil(Math.max(pw, ph) * 0.32);
    const sign = () => (Math.random() < 0.5 ? -1 : 1);
    const hs = [...Array(R)].map(() => [...Array(C)].map(sign)), vs = [...Array(R)].map(() => [...Array(C)].map(sign));
    function edge(c, ax, ay, bx, by, s) {
      if (!s) { c.lineTo(bx, by); return; }
      const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), nx = (dy / L) * s, ny = (-dx / L) * s, t = L * 0.26;
      const P = (u, v) => [ax + dx * u + nx * v * t, ay + dy * u + ny * v * t];
      c.lineTo(...P(0.36, 0));
      c.bezierCurveTo(...P(0.42, -0.02), ...P(0.3, 0.9), ...P(0.5, 0.9));
      c.bezierCurveTo(...P(0.7, 0.9), ...P(0.58, -0.02), ...P(0.64, 0));
      c.lineTo(bx, by);
    }
    function outline(c, r, q) {
      const x = q * pw, y = r * ph;
      c.beginPath(); c.moveTo(x, y);
      edge(c, x, y, x + pw, y, r ? -hs[r - 1][q] : 0);
      edge(c, x + pw, y, x + pw, y + ph, q < C - 1 ? vs[r][q] : 0);
      edge(c, x + pw, y + ph, x, y + ph, r < R - 1 ? hs[r][q] : 0);
      edge(c, x, y + ph, x, y, q ? -vs[r][q - 1] : 0);
      c.closePath();
    }
    const pieces = [];
    for (let r = 0; r < R; r++) for (let q = 0; q < C; q++) {
      const s = document.createElement('canvas'); s.width = (pw + pad * 2) * dpr; s.height = (ph + pad * 2) * dpr;
      const g = s.getContext('2d'); g.scale(dpr, dpr); g.translate(pad - q * pw, pad - r * ph);
      outline(g, r, q); g.save(); g.clip(); g.drawImage(img, ox, oy, dw, dh); g.restore();
      g.lineWidth = 1.2; g.strokeStyle = 'rgba(255,236,190,.55)'; g.stroke();
      // the eagle sits in the top centre of the picture: it lands last
      const mx = ((q + 0.5) * pw - ox) / dw, my = ((r + 0.5) * ph - oy) / dh;
      const eagle = mx > 0.36 && mx < 0.64 && my < 0.4;
      const a = Math.random() * Math.PI * 2, d = Math.max(W, H) * (0.55 + Math.random() * 0.5);
      pieces.push({ s, x: q * pw - pad, y: r * ph - pad, key: eagle ? 2 + Math.random() * 0.1 : (R - 1 - r) / R + Math.random() * 0.35,
        fx: Math.cos(a) * d, fy: Math.sin(a) * d * 0.7 - (eagle ? H : 0), rot: (Math.random() - 0.5) * 2.4, sc: 1.25 + Math.random() * 0.5 });
    }
    pieces.sort((a, b) => a.key - b.key);
    const N = pieces.length, SPAN = 5200, DUR = 1500, END = SPAN + DUR, FADE = 500;
    pieces.forEach((p, i) => { p.t0 = (i / (N - 1)) * SPAN; });
    const out = (x) => 1 - Math.pow(1 - x, 4);
    const back = (x) => { const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
    let t0 = 0;
    function frame(t) {
      t0 = t0 || t; const e = t - t0;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
      for (const p of pieces) {
        const u = Math.min(1, Math.max(0, (e - p.t0) / DUR));
        if (u <= 0) continue;
        const m = out(u), sc = 1 + (p.sc - 1) * (1 - back(Math.min(1, u * 1.15)));
        cx.globalAlpha = Math.min(1, u * 3);
        cx.save();
        cx.translate(p.x + pw / 2 + pad + p.fx * (1 - m), p.y + ph / 2 + pad + p.fy * (1 - m));
        cx.rotate(p.rot * (1 - m)); cx.scale(sc, sc);
        cx.drawImage(p.s, -(pw / 2 + pad), -(ph / 2 + pad), pw + pad * 2, ph + pad * 2);
        cx.restore();
      }
      cx.globalAlpha = 1;
      if (e > END) {
        const f = Math.min(1, (e - END) / FADE);
        img.style.opacity = String(f); cv.style.opacity = String(1 - f);
        if (f >= 1) { cv.remove(); img.style.opacity = ''; return; }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };
  (img.decode ? img.decode() : Promise.resolve()).then(run, () => { img.style.opacity = ''; });
})();
