"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { Tilt, Title } from "@/components/Fx";
import { useProjects } from "@/lib/projects";
import Mock from "@/components/Mock";
export default function Projects() {
  const [f, setF] = useState("All"); const [open, setOpen] = useState(null);
  const { all: projects } = useProjects();
  const cats = ["All", ...new Set(projects.map((p) => p.cat))];
  const list = projects.filter((p) => f === "All" || p.cat === f);
  return (<section><div className="wrap">
    <Reveal><Title tag="h1" a="Live" b="projects" /><p className="sub">All of these websites are live on the internet. Click a card to see a live preview right here.</p></Reveal>
    <div className="filters">{cats.map((c) => <button key={c} className={"sel-chip" + (f === c ? " on" : "")} style={{ "--c": "#2de2b0" }} onClick={() => setF(c)}>{c}</button>)}</div>
    <motion.div layout className="grid">
      <AnimatePresence mode="popLayout">{list.map((p) => (
        <motion.div layout key={p.url} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .9 }}>
          <Tilt><div className="card" style={{ "--c": p.color, cursor: "pointer" }} onClick={() => setOpen(p)}>
             <Mock p={p} />
            <h3>{p.name}</h3><p style={{ marginBottom: 8 }}>{p.desc}</p><span className="tag" style={{ fontSize: ".78rem", padding: "2px 10px" }}>{p.cat}</span><br /><span className="price" style={{ fontSize: "1rem" }}>Open preview ↗</span>
          </div></Tilt>
        </motion.div>))}
      </AnimatePresence>
    </motion.div>
    <AnimatePresence>{open && <>
      <motion.div className="veil" style={{ zIndex: 105 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} />
      <motion.div className="modal" initial={{ opacity: 0, y: 60, scale: .95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 60 }}>
        <header><b>{open.name}</b><div className="row" style={{ gap: 8 }}><a className="btn sm" href={open.url} target="_blank" rel="noreferrer">Open in new tab</a><button className="btn sm ghost" onClick={() => setOpen(null)}>✕</button></div></header>
        <iframe src={open.url} title={open.name} />
      </motion.div></>}
    </AnimatePresence>
  </div></section>);
}
