// Slow silk ribbons behind the opening panel
const silk = document.querySelector('.hero canvas');
if (silk) {
  const ctx = silk.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const C = [['255,170,40', '255,214,130'], ['20,184,170', '130,236,214'], ['60,150,255', '160,214,255'], ['43,69,240', '120,140,255']];
  let w, h, on = true, last = 0;
  const size = () => {
    const k = Math.min(devicePixelRatio || 1, 1.5), b = silk.getBoundingClientRect();
    w = b.width; h = b.height; silk.width = w * k; silk.height = h * k; ctx.setTransform(k, 0, 0, k, 0, 0);
  };
  const edge = (r, u, t, side) => {
    const s = u * u * (3 - 2 * u);
    const mid = 1.04 - .92 * s + .13 * Math.sin(u * 4.2 + r * .8 + t) + (1.5 - r) * (.05 + .17 * u);
    const half = .035 + .13 * Math.abs(Math.sin(u * 2.5 + r * .9 - t * .6));
    return (mid + side * half) * h;
  };
  const paint = t => {
    const N = 70;
    ctx.clearRect(0, 0, w, h);
    C.forEach((c, r) => {
      const g = ctx.createLinearGradient(w * .25, h, w, 0);
      g.addColorStop(0, `rgba(${c[1]},.7)`); g.addColorStop(.55, `rgba(${c[0]},.94)`); g.addColorStop(1, `rgba(${c[1]},.94)`);
      ctx.fillStyle = g; ctx.beginPath();
      for (let i = 0; i <= N; i++) ctx.lineTo(i / N * w, edge(r, i / N, t, -1));
      for (let i = N; i >= 0; i--) ctx.lineTo(i / N * w, edge(r, i / N, t, 1));
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 1;
      for (let k = -9; k <= 9; k++) { ctx.beginPath(); for (let i = 0; i <= N; i++) ctx.lineTo(i / N * w, edge(r, i / N, t, k / 10)); ctx.stroke(); }
    });
  };
  const loop = now => { if (on && now - last > 32) { last = now; paint(now / 9000); } requestAnimationFrame(loop); };
  size(); paint(0);
  addEventListener('resize', () => { size(); paint(calm ? 0 : performance.now() / 9000); });
  if (!calm) {
    new IntersectionObserver(e => on = e[0].isIntersecting).observe(silk);
    requestAnimationFrame(loop);
  }
}
