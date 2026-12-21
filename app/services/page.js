"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import { Counter, Title } from "@/components/Fx";
import { useApp } from "@/lib/cart";
import { services, fmt } from "@/lib/data";
export default function Services() {
  const { addMany } = useApp(); const [sel, setSel] = useState([]);
  const pick = services.filter((s) => sel.includes(s.id)); const sum = pick.reduce((a, s) => a + s.price, 0);
  const tog = (id) => setSel((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);
  return (<section><div className="wrap">
    <Reveal><Title tag="h1" a="Services and" b="pricing" /><p className="sub">Add what you like to your cart. Order through the AI assistant, WhatsApp, email or checkout.</p></Reveal>
    <div className="grid">{services.map((s, i) => <ServiceCard key={s.id} s={s} i={i} />)}</div>
    <Reveal><p style={{ color: "var(--mut)", marginTop: 26 }}>All prices are in Pakistani rupees (PKR). Final details are confirmed once we talk about your project.</p></Reveal>
    <Reveal><div className="builder">
      <h2 className="title" style={{ fontSize: "1.9rem" }}>Build your <span className="grad">package</span></h2>
      <p className="sub" style={{ marginBottom: 20 }}>Pick the services you need, watch the total update live and add them all to your cart in one click.</p>
      <div className="row" style={{ marginBottom: 22 }}>{services.map((s) => <button key={s.id} className={"sel-chip" + (sel.includes(s.id) ? " on" : "")} style={{ "--c": s.color }} onClick={() => tog(s.id)}>{s.icon} {s.title}</button>)}</div>
      <div className="row" style={{ alignItems: "center", justifyContent: "space-between" }}>
        <h3>Total: <motion.span key={sum} className="grad" initial={{ scale: 1.3 }} animate={{ scale: 1 }} style={{ display: "inline-block" }}>{fmt(sum)}</motion.span> <small style={{ color: "var(--mut)", fontWeight: 400 }}>({pick.length} services)</small></h3>
        <button className="btn" disabled={!pick.length} onClick={() => { addMany(pick); setSel([]); }}>Add package to cart</button>
      </div>
    </div></Reveal>
  </div></section>);
}
