"use client";
import { useEffect, useRef } from "react";
export default function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    if (innerWidth < 700 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current, x = c.getContext("2d"); let w, h, raf; const m = { x: -999, y: -999 };
    const cols = ["#ff5c8a", "#ffb938", "#2de2b0", "#3ea6ff", "#8b5cff"];
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; }; size();
    const N = 42;
    const P = Array.from({ length: N }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5, c: cols[i % 5] }));
    const mv = (e) => { m.x = e.clientX; m.y = e.clientY; };
    const loop = () => {
      x.clearRect(0, 0, w, h);
      for (let i = 0; i < N; i++) {
        const p = P[i], dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
        if (d < 110 && d > 0) { p.vx += dx / d * .05; p.vy += dy / d * .05; }
        p.vx *= .99; p.vy *= .99; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
        x.globalAlpha = .8; x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, 2.2, 0, 7); x.fill();
        for (let j = i + 1; j < N; j++) { const q = P[j], dd = Math.hypot(p.x - q.x, p.y - q.y); if (dd < 120) { x.globalAlpha = (1 - dd / 120) * .25; x.strokeStyle = p.c; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); } }
      }
      raf = requestAnimationFrame(loop);
    };
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) loop(); };
    loop(); addEventListener("mousemove", mv, { passive: true }); addEventListener("resize", size); document.addEventListener("visibilitychange", vis);
    return () => { cancelAnimationFrame(raf); removeEventListener("mousemove", mv); removeEventListener("resize", size); document.removeEventListener("visibilitychange", vis); };
  }, []);
  return <canvas ref={ref} className="pt" />;
}
