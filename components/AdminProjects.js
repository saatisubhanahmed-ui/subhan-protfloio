"use client";
import { useState } from "react";
import { useProjects } from "@/lib/projects";
const empty = { url: "", name: "", desc: "", cat: "" };
export default function AdminProjects({ pw }) {
  const { added, reload } = useProjects();
  const [f, setF] = useState(empty); const [note, setNote] = useState(""); const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const call = async (method, body) => {
    setBusy(true); setNote("");
    const r = await fetch("/api/admin/projects", { method, headers: { "Content-Type": "application/json", "x-admin-password": pw }, body: JSON.stringify(body) }).catch(() => null);
    const j = (await r?.json().catch(() => null)) || { error: "Server error. Check the Supabase keys." };
    setBusy(false);
    if (!r?.ok) { setNote(j.error); return false; }
    await reload(); return true;
  };
  const add = async (e) => { e.preventDefault(); if (await call("POST", f)) { setF(empty); setNote("Project added ✅"); } };
  return (<>
    <form className="card" style={{ "--c": "#2de2b0", marginBottom: 18 }} onSubmit={add}>
      <h3 style={{ marginBottom: 12 }}>Add a project</h3>
      <input required placeholder="Domain, e.g. mysite.vercel.app" value={f.url} onChange={set("url")} />
      <input placeholder="Project name (optional)" value={f.name} onChange={set("name")} />
      <input placeholder="Short description (optional)" value={f.desc} onChange={set("desc")} />
      <input placeholder="Category, e.g. E-commerce (optional)" value={f.cat} onChange={set("cat")} />
      {note && <p>{note}</p>}<button className="btn" disabled={busy}>{busy ? "Saving..." : "Add project"}</button>
    </form>
    {added.map((p) => <div className="card" key={p.id} style={{ "--c": "#3ea6ff" }}><h3>{p.name}</h3><p>{p.url}</p><button className="btn sm ghost" disabled={busy} onClick={() => confirm("Delete this project?") && call("DELETE", { id: p.id })}>🗑 Delete</button></div>)}
  </>);
}
