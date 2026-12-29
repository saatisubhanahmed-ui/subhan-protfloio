"use client";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import { Tilt, Counter, Typewriter, Magnetic, Faq, Title } from "@/components/Fx";
import { services, skills, faqs, steps } from "@/lib/data";
import { useProjects } from "@/lib/projects";
import { WA } from "@/lib/data";
import Mock from "@/components/Mock";
const why = [["⚡", "Modern stack", "Next.js and Supabase for fast, reliable websites."], ["📱", "Mobile friendly", "Every page is built to look right on phones."], ["🛠️", "Admin panel", "Manage your orders from your own dashboard."], ["💬", "Easy ordering", "Order by AI assistant, WhatsApp, email or checkout."]];

const chips = [["Next.js", "#ffb938", { top: "6%", left: "-12%" }], ["Supabase", "#2de2b0", { top: "42%", right: "-14%" }], ["AI Video", "#ff5c8a", { bottom: "8%", left: "-10%" }]];
const orbit = ["#ff5c8a", "#ffb938", "#2de2b0", "#3ea6ff", "#8b5cff", "#ff8a3d", "#e056fd", "#2de2b0", "#ffb938"];
const Row = ({ rev }) => <div className={"marq" + (rev ? " rev" : "")}><div>{[...skills, ...skills].map((s, i) => <span key={i} className={(i + (rev ? 1 : 0)) % 2 ? "out" : "grad"}>{s}</span>)}</div></div>;
export default function Home() {
  const { all: projects } = useProjects();
  const { scrollY } = useScroll(); const py = useTransform(scrollY, [0, 600], [0, -60]);
  return (<>
    <div className="wrap hero">
      <div className="shapes"><i className="s1" /><i className="s2" /><i className="s3" /><i className="s4" /><i className="s5" /></div>
      <div style={{ position: "relative", zIndex: 2 }}>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }}>
          I build <br /><Typewriter words={["Next.js websites", "admin dashboards", "AI videos", "Supabase backends"]} />
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }}>
          I'm Subhan Ahmed, a frontend and full-stack developer from Karachi. Everything you need to take your business online, from design to deployment.
        </motion.p>
        <motion.div className="row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }}>
          <Magnetic><a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" className="btn">Hire me on WhatsApp</a></Magnetic>
          <Magnetic><Link href="/projects" className="btn ghost">See my work</Link></Magnetic>
          <Magnetic><Link href="/services" className="btn ghost">View prices</Link></Magnetic>
        </motion.div>
        <motion.pre className="code" initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ delay: 1.8, duration: 2.2, ease: (t) => Math.round(t * 36) / 36 }}>
<span className="k">const</span> dev = {"{"}{"\n"}  name: <span className="s">"Subhan Ahmed"</span>,{"\n"}  stack: [<span className="s">"Next.js"</span>, <span className="s">"Supabase"</span>],{"\n"}  city: <span className="s">"Karachi"</span>,{"\n"}  hire: <span className="p">true</span>,{"\n"}{"}"};
        </motion.pre>
      </div>
      <motion.div style={{ y: py, position: "relative", zIndex: 2 }}><Tilt max={12}>
        <motion.div className="photo" initial={{ opacity: 0, scale: 0.8, rotate: -6, clipPath: "circle(0% at 50% 50%)" }} animate={{ opacity: 1, scale: 1, rotate: 0, clipPath: "circle(100% at 50% 50%)" }} transition={{ duration: 1.1, delay: 0.7, type: "spring", bounce: 0.25 }}>
          <img src="/subhan.webp" alt="Subhan Ahmed" fetchPriority="high" />
          <svg className="badge-spin" viewBox="0 0 120 120"><defs><path id="cp" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs><circle cx="60" cy="60" r="58" fill="var(--mint)" /><text><textPath href="#cp" style={{ fill: "#1a1240" }}>OPEN FOR WORK • KARACHI • NEXT.JS •</textPath></text><text x="60" y="68" textAnchor="middle" style={{ fontSize: 24, letterSpacing: 0 }}>👋</text></svg>
          {chips.map(([t, c, pos], k) => <motion.span key={t} className="chip" style={{ background: c, ...pos }} animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 3 + k, ease: "easeInOut" }}>{t}</motion.span>)}
        </motion.div>
      </Tilt></motion.div>
    </div>
    <Row /><Row rev />

    <section><div className="wrap">
      <Title a="Featured" b="work" />
      <div className="grid" style={{ marginTop: 28 }}>{projects.slice(0, 3).map((p, i) => <Reveal key={p.url} delay={i * 0.1}><Tilt><a href={p.url} target="_blank" rel="noreferrer" className="card" style={{ "--c": p.color, display: "block" }}><Mock p={p} /><h3>{p.name}</h3><p style={{ margin: 0 }}>{p.desc}</p></a></Tilt></Reveal>)}</div>
      <Reveal><div className="row" style={{ marginTop: 28 }}><Link href="/projects" className="btn ghost">See all projects</Link></div></Reveal>
    </div></section>

    <section><div className="wrap">
      <Reveal><Title a="My" b="services" /><p className="sub">Straight pricing, clean work. Add to cart and place your order.</p></Reveal>
      <div className="grid">{services.slice(0, 3).map((s, i) => <ServiceCard key={s.id} s={s} i={i} />)}</div>
      <Reveal><div className="row" style={{ marginTop: 28 }}><Link href="/services" className="btn ghost">All services and package builder</Link></div></Reveal>
    </div></section>

    <section><div className="wrap">
      <Title a="Why work" b="with me" />
      <div className="grid" style={{ marginTop: 28 }}>{why.map(([ic, h, t], i) => <Reveal key={h} delay={i * 0.08}><Tilt><div className="card" style={{ "--c": orbit[i] }}><div className="ic">{ic}</div><h3>{h}</h3><p style={{ margin: 0 }}>{t}</p></div></Tilt></Reveal>)}</div>
    </div></section>

    <section><div className="wrap"><div className="stats">
      {[[projects.length, "+", "Live websites"], [5, "", "Services"], [4, "", "Ways to order"]].map(([n, sx, l], i) => <Reveal key={l} delay={i * 0.1}><motion.div className="stat" whileHover={{ y: -8, scale: 1.04 }}><b className="grad"><Counter to={n} suffix={sx} /></b><span>{l}</span></motion.div></Reveal>)}
    </div></div></section>

    <section><div className="wrap">
      <Title a="How it" b="works" />
      <motion.div className="stepline" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeInOut" }} style={{ marginTop: 22 }} />
      <div className="steps">{steps.map(([h, p], i) => <Reveal key={h} delay={i * 0.15} y={60}><motion.div className="step" whileHover={{ y: -8, rotate: -1 }}><motion.b initial={{ scale: 0, rotate: -180 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.2, type: "spring" }}>{i + 1}</motion.b><h3>{h}</h3><p style={{ color: "var(--mut)" }}>{p}</p></motion.div></Reveal>)}</div>
    </div></section>

    <section><div className="wrap two">
      <Reveal x={-50}><Title a="My" b="tech stack" /><p className="sub">Modern tools that deliver fast, secure and scalable websites.</p></Reveal>
      <Reveal x={50}><div className="orbit"><div className="core">Stack</div>
        <div className="ring">{skills.map((s, i) => { const a = (i / skills.length) * 2 * Math.PI; return <span key={s} style={{ background: orbit[i % 9], transform: `translate(-50%,-50%) translate(${Math.cos(a) * 150}px,${Math.sin(a) * 150}px)` }}>{s}</span>; })}</div>
      </div></Reveal>
    </div></section>

    <section><div className="wrap" style={{ maxWidth: 820 }}>
      <Title a="Common" b="questions" style={{ marginBottom: 24 }} />
      <Reveal><Faq items={faqs} /></Reveal>
    </div></section>

    <section style={{ paddingBottom: 90 }}><div className="wrap"><Reveal y={70}><motion.div className="cta" whileHover={{ scale: 1.015 }}>
      <h2>Ready to start your project?</h2><p style={{ marginBottom: 22 }}>Add a service to your cart or chat with me directly on WhatsApp.</p>
      <Magnetic><Link href="/contact" className="btn">Get in touch</Link></Magnetic>
    </motion.div></Reveal></div></section>
  </>);
}
