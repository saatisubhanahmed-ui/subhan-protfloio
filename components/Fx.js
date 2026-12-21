"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useScroll, useInView, animate } from "framer-motion";

export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const s = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return <motion.div className="sbar" style={{ scaleX: s }} />;
}
export function Cursor() {
  const g = useRef(null), d = useRef(null);
  useEffect(() => {
    const click = (e) => { const b = e.target.closest?.(".btn"); if (!b) return; const r = b.getBoundingClientRect(); const s = document.createElement("span"); s.className = "rip"; s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px"; b.appendChild(s); setTimeout(() => s.remove(), 650); };
    addEventListener("click", click);
    let off = () => {};
    if (!matchMedia("(pointer:coarse)").matches) {
      let tx = -500, ty = -500, gx = -500, gy = -500, raf;
      const mv = (e) => { tx = e.clientX; ty = e.clientY; d.current.style.transform = `translate(${tx}px,${ty}px)`; const c = e.target.closest?.(".card"); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); } };
      const loop = () => { gx += (tx - gx) * .12; gy += (ty - gy) * .12; g.current.style.transform = `translate(${gx}px,${gy}px)`; raf = requestAnimationFrame(loop); };
      loop(); addEventListener("mousemove", mv, { passive: true });
      off = () => { cancelAnimationFrame(raf); removeEventListener("mousemove", mv); };
    }
    return () => { removeEventListener("click", click); off(); };
  }, []);
  return <><div className="glow" ref={g} /><div className="dot" ref={d} /></>;
}
export function Title({ tag = "h2", a = "", b = "", style }) {
  const T = motion[tag];
  const w = [...a.split(" ").filter(Boolean).map((x) => [x, 0]), ...b.split(" ").filter(Boolean).map((x) => [x, 1])];
  return <T className="title" style={style} initial="h" whileInView="v" viewport={{ once: true, margin: "-40px" }} transition={{ staggerChildren: .08 }}>
    {w.map(([x, g], i) => <span key={i} className="wd"><motion.span className={g ? "grad" : ""} style={{ display: "inline-block" }} variants={{ h: { y: "110%", rotate: 6 }, v: { y: 0, rotate: 0 } }} transition={{ duration: .6, ease: [.22, 1, .36, 1] }}>{x}</motion.span>{" "}</span>)}
  </T>;
}
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll(); const [show, setShow] = useState(false);
  useEffect(() => { const off = scrollY.on("change", (v) => setShow(v > 400)); return () => off(); }, []);
  return <AnimatePresence>{show && <motion.button className="totop" aria-label="Back to top" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} whileHover={{ y: -4 }} onClick={() => scrollTo({ top: 0, behavior: "smooth" })}><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" className="trk" /><motion.circle cx="22" cy="22" r="19" className="prg" style={{ pathLength: scrollYProgress }} /></svg>↑</motion.button>}</AnimatePresence>;
}
export function Splash() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let seen = false; try { seen = !!sessionStorage.getItem("splash"); } catch {}
    if (seen) return;
    setOn(true);
    const t = setTimeout(() => { try { sessionStorage.setItem("splash", "1"); } catch {} setOn(false); }, 2000);
    return () => clearTimeout(t);
  }, []);
  return <AnimatePresence>{on && <motion.div className="splash" onClick={() => setOn(false)} exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: .5 }}>
    <div style={{ textAlign: "center" }}>
      <motion.div className="sp-pic" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", duration: 1 }}><img src="/subhan.webp" alt="Subhan Ahmed" /></motion.div>
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }} className="logo"><span className="grad">Subhan</span> Ahmed</motion.h1>
      <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: .4, ease: "easeInOut" }} style={{ transformOrigin: "0 50%" }} />
    </div>
  </motion.div>}</AnimatePresence>;
}
export function Tilt({ children, max = 9, className, style }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-.5, .5], [max, -max]), { stiffness: 180, damping: 16 });
  const ry = useSpring(useTransform(x, [-.5, .5], [-max, max]), { stiffness: 180, damping: 16 });
  return <motion.div className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, ...style }}
    onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - .5); y.set((e.clientY - r.top) / r.height - .5); }}
    onMouseLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>;
}
export function Magnetic({ children }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 14 }), sy = useSpring(y, { stiffness: 200, damping: 14 });
  return <motion.div style={{ x: sx, y: sy, display: "inline-block" }}
    onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * .3); y.set((e.clientY - r.top - r.height / 2) * .3); }}
    onMouseLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>;
}
export function Counter({ to, suffix = "" }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true }); const mv = useMotionValue(0);
  useEffect(() => { if (inView) { const c = animate(mv, to, { duration: 2, ease: "easeOut" }); return () => c.stop(); } }, [inView]);
  useEffect(() => { const off = mv.on("change", (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; }); return () => off(); }, []);
  return <span ref={ref}>0{suffix}</span>;
}
export function Typewriter({ words }) {
  const [t, setT] = useState(""); const [w, setW] = useState(0); const [del, setDel] = useState(false);
  useEffect(() => {
    const full = words[w % words.length];
    const id = setTimeout(() => {
      if (!del) { setT(full.slice(0, t.length + 1)); if (t.length + 1 === full.length) setTimeout(() => setDel(true), 1200); }
      else { setT(full.slice(0, t.length - 1)); if (t.length - 1 === 0) { setDel(false); setW(w + 1); } }
    }, del ? 40 : 80);
    return () => clearTimeout(id);
  }, [t, del, w]);
  return <span className="grad type">{t || "\u00A0"}</span>;
}
export function Faq({ items }) {
  const [o, setO] = useState(0);
  return items.map(([q, a], i) => (
    <div className="faq" key={q}>
      <button onClick={() => setO(o === i ? -1 : i)}>{q}<motion.span animate={{ rotate: o === i ? 45 : 0 }}>＋</motion.span></button>
      <motion.div initial={false} animate={{ height: o === i ? "auto" : 0, opacity: o === i ? 1 : 0 }} style={{ overflow: "hidden" }}><p>{a}</p></motion.div>
    </div>));
}
