"use client";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { Title } from "@/components/Fx";
import { WA } from "@/lib/data";
export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" }); const [st, setSt] = useState({ busy: false, err: "", ok: false });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const go = async (e) => {
    e.preventDefault(); setSt({ busy: true, err: "", ok: false });
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }).catch(() => null);
    if (!r) return setSt({ busy: false, err: "No connection. Check your internet and try again.", ok: false });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return setSt({ busy: false, err: j.error || "Message could not be sent", ok: false });
    setF({ name: "", email: "", message: "" }); setSt({ busy: false, err: "", ok: true });
  };
  return (<section><div className="wrap two" style={{ alignItems: "start" }}>
    <Reveal x={-40}>
      <Title tag="h1" a="Let's" b="talk" />
      <p className="sub">Have a project in mind? Tell me about it and I'll reply soon. WhatsApp is the fastest way to reach me.</p>
      <div className="grid" style={{ gridTemplateColumns: "1fr" }}>
        <a className="card" style={{ "--c": "#2de2b0" }} href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer"><b>💬 WhatsApp</b><p style={{ margin: 0 }}>0302 2059877</p></a>
        <a className="card" style={{ "--c": "#3ea6ff" }} href="https://www.linkedin.com/in/subhan-ahmed-702313427" target="_blank" rel="noreferrer"><b>🔗 LinkedIn</b><p style={{ margin: 0 }}>subhan-ahmed-702313427</p></a>
        <a className="card" style={{ "--c": "#8b5cff" }} href="https://github.com/saatisubhanahmed-ui" target="_blank" rel="noreferrer"><b>🐙 GitHub</b><p style={{ margin: 0 }}>saatisubhanahmed-ui</p></a>
      </div>
    </Reveal>
    <Reveal x={40}><form className="card" style={{ "--c": "#ff5c8a" }} onSubmit={go}>
      <h3 style={{ marginBottom: 16 }}>Send a message</h3>
      <input required placeholder="Your name" value={f.name} onChange={set("name")} />
      <input type="email" placeholder="Email (optional)" value={f.email} onChange={set("email")} />
      <textarea required rows={6} placeholder="Your message" value={f.message} onChange={set("message")} />
      {st.err && <p className="err">{st.err}</p>}{st.ok && <p className="good">Message received ✅ You'll get a reply soon.</p>}
      <button className="btn" disabled={st.busy}>{st.busy ? "Sending..." : "Send message"}</button>
    </form></Reveal>
  </div></section>);
}
