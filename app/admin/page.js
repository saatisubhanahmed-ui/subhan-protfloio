"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fmt } from "@/lib/data";
import AdminProjects from "@/components/AdminProjects";
import { Counter } from "@/components/Fx";
const colors = { new: "#ffb938", confirmed: "#3ea6ff", done: "#2de2b0", cancelled: "#ff5c8a" };
const chan = { ai: "🤖 AI", whatsapp: "💬 WhatsApp", email: "📧 Email", checkout: "✅ Checkout" };
export default function Admin() {
  const [pw, setPw] = useState(""); const [orders, setOrders] = useState(null); const [msgs, setMsgs] = useState([]); const [err, setErr] = useState("");
  const [filter, setFilter] = useState("all"); const [tab, setTab] = useState("orders"); const [q, setQ] = useState(""); const [seen, setSeen] = useState(null);
  const H = (p) => ({ "Content-Type": "application/json", "x-admin-password": p });
  const load = async (p = pw) => {
    const r = await fetch("/api/admin/orders", { headers: H(p) }).catch(() => null); const j = (await r?.json().catch(() => null)) || { error: "Server error. Check the Supabase keys." };
    if (!r?.ok) { setErr(j.error); if (r?.status === 401) { setOrders(null); sessionStorage.removeItem("apw"); } return; }
    setErr(""); setOrders(j.orders); sessionStorage.setItem("apw", p);
    const m = await fetch("/api/admin/messages", { headers: H(p) }).then((x) => x.json()).catch(() => ({})); setMsgs(m.messages || []);
  };
  useEffect(() => { const p = sessionStorage.getItem("apw"); if (p) { setPw(p); load(p); } }, []);
  useEffect(() => { if (!orders) return; const t = setInterval(() => load(), 30000); return () => clearInterval(t); }, [orders, pw]);
  useEffect(() => { if (orders && seen !== null && orders.length > seen) document.title = "🔔 New order!"; if (orders) setSeen(orders.length); }, [orders]);
  const upd = async (id, status) => { await fetch("/api/admin/orders", { method: "PATCH", headers: H(pw), body: JSON.stringify({ id, status }) }); load(); };
  const del = async (id) => { if (confirm("Delete this order?")) { await fetch("/api/admin/orders", { method: "DELETE", headers: H(pw), body: JSON.stringify({ id }) }); load(); } };
  const delMsg = async (id) => { await fetch("/api/admin/messages", { method: "DELETE", headers: H(pw), body: JSON.stringify({ id }) }); load(); };
  const csv = () => {
    const rows = [["Date", "Name", "Phone", "Email", "Address", "Channel", "Status", "Items", "Total"], ...orders.map((o) => [o.created_at, o.name, o.phone, o.email, o.address, o.channel, o.status, o.items.map((i) => `${i.title} x${i.qty}`).join("; "), o.total])];
    const b = new Blob([rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "orders.csv"; a.click();
  };
  if (!orders) return (<div className="wrap" style={{ maxWidth: 420, paddingTop: 120 }}>
    <form className="card" style={{ "--c": "#8b5cff" }} onSubmit={(e) => { e.preventDefault(); load(); }}>
      <h2 style={{ marginBottom: 14 }}>Admin <span className="grad">login</span></h2>
      <input type="password" placeholder="Admin password" value={pw} onChange={(e) => setPw(e.target.value)} />
      {err && <p className="err">{err}</p>}<button className="btn">Login</button>
    </form></div>);
  const list = orders.filter((o) => (filter === "all" || o.status === filter) && (o.name + o.phone + (o.email || "")).toLowerCase().includes(q.toLowerCase()));
  const revenue = orders.filter((o) => o.status === "done").reduce((a, o) => a + o.total, 0);
  const pending = orders.filter((o) => o.status === "new").length;
  const week = orders.filter((o) => Date.now() - new Date(o.created_at) < 7 * 864e5).length;
  const byCh = Object.keys(chan).map((k) => [k, orders.filter((o) => o.channel === k).length]); const mx = Math.max(1, ...byCh.map((x) => x[1]));
  return (<div className="wrap adm" style={{ paddingTop: 30, paddingBottom: 60 }}>
    <div className="row" style={{ justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
      <h1 className="title" style={{ margin: 0 }}>Dashboard</h1>
      <div className="row"><button className="btn sm ghost" onClick={csv}>⬇ CSV</button><button className="btn sm ghost" onClick={() => load()}>↻ Refresh</button><button className="btn sm ghost" onClick={() => { sessionStorage.removeItem("apw"); setOrders(null); }}>Logout</button></div>
    </div>
    <div className="stats4">
      {[["Total orders", orders.length, "", "#8b5cff"], ["New (pending)", pending, "", "#ffb938"], ["This week", week, "", "#3ea6ff"], ["Done revenue (Rs)", revenue, "", "#2de2b0"]].map(([l, n, s, c]) => <div key={l} className="stat" style={{ borderColor: c }}><b style={{ color: c }}><Counter key={n} to={n} /></b><span>{l}</span></div>)}
    </div>
    <div className="card" style={{ "--c": "#3ea6ff", marginBottom: 22 }}>
      <h3 style={{ marginBottom: 14 }}>Where orders came from</h3>
      <div className="bars">{byCh.map(([k, n]) => <div className="bar" key={k}><span>{chan[k]}</span><div><i style={{ width: (n / mx) * 100 + "%" }} /></div><b>{n}</b></div>)}</div>
    </div>
    <div className="tabs">
      <button className={"btn sm" + (tab === "orders" ? "" : " ghost")} onClick={() => setTab("orders")}>Orders ({orders.length})</button>
      <button className={"btn sm" + (tab === "msgs" ? "" : " ghost")} onClick={() => setTab("msgs")}>Messages ({msgs.length})</button>
      <button className={"btn sm" + (tab === "projects" ? "" : " ghost")} onClick={() => setTab("projects")}>Projects</button>
    </div>
    {tab === "projects" ? <AdminProjects pw={pw} /> : tab === "orders" ? <>
      <div className="row" style={{ marginBottom: 16 }}>
        <input style={{ maxWidth: 260, margin: 0 }} placeholder="🔍 Name / phone / email" value={q} onChange={(e) => setQ(e.target.value)} />
        {["all", "new", "confirmed", "done", "cancelled"].map((s) => <button key={s} className={"btn sm" + (filter === s ? "" : " ghost")} onClick={() => setFilter(s)}>{s}</button>)}
      </div>
      {list.length === 0 && <p style={{ color: "var(--mut)" }}>No orders yet.</p>}
      <AnimatePresence>{list.map((o) => (<motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card" key={o.id} style={{ "--c": colors[o.status] }}>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div><h3>{o.name} <span className="pill" style={{ background: colors[o.status] }}>{o.status}</span></h3>
            <p style={{ margin: "6px 0" }}>{chan[o.channel] || o.channel} · {new Date(o.created_at).toLocaleString()}</p>
            <p style={{ margin: 0 }}>📞 <a href={`tel:${o.phone}`}>{o.phone}</a> · <a href={`https://wa.me/${o.phone.replace(/\D/g, "").replace(/^0/, "92")}`} target="_blank" rel="noreferrer">WhatsApp</a>{o.email && <> · ✉️ {o.email}</>}{o.address && <> · 📍 {o.address}</>}</p>
            {o.note && <p style={{ margin: "6px 0 0" }}>📝 {o.note}</p>}</div>
          <div className="price" style={{ color: "var(--tx)" }}>{fmt(o.total)}</div>
        </div>
        <ul style={{ margin: "12px 0", paddingLeft: 20, color: "var(--mut)" }}>{o.items.map((i, k) => <li key={k}>{i.title} x{i.qty} — {fmt(i.price * i.qty)}</li>)}</ul>
        <div className="row">{["new", "confirmed", "done", "cancelled"].map((s) => <button key={s} className="btn sm ghost" onClick={() => upd(o.id, s)}>{s}</button>)}<button className="btn sm ghost" onClick={() => del(o.id)}>🗑 Delete</button></div>
      </motion.div>))}</AnimatePresence>
    </> : <>
      {msgs.length === 0 && <p style={{ color: "var(--mut)" }}>No messages yet.</p>}
      {msgs.map((m) => <div className="card" key={m.id} style={{ "--c": "#e056fd" }}><h3>{m.name}</h3><p style={{ margin: "4px 0" }}>{m.email || "no email given"} · {new Date(m.created_at).toLocaleString()}</p><p style={{ color: "var(--tx)" }}>{m.message}</p><button className="btn sm ghost" onClick={() => delMsg(m.id)}>🗑 Delete</button></div>)}
    </>}
  </div>);
}
