"use client";
import { useApp } from "@/lib/cart";
import { fmt } from "@/lib/data";
import Reveal from "./Reveal";
import { Tilt } from "./Fx";
export default function ServiceCard({ s, i = 0 }) {
  const { add } = useApp();
  return (
    <Reveal delay={i * 0.08}><Tilt><div className="card" style={{ "--c": s.color }}>
      {s.popular && <span className="badge">Most popular</span>}
      <div className="ic">{s.icon}</div><h3>{s.title}</h3><p>{s.desc}</p>
      {s.features && <ul className="feat">{s.features.map((f) => <li key={f}>{f}</li>)}</ul>}
      <div className="foot"><span className="price">{fmt(s.price)}</span><button className="btn sm" onClick={() => add(s)}>Add to cart</button></div>
    </div></Tilt></Reveal>
  );
}
