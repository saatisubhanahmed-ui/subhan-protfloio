"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "@/lib/cart";
import { WA } from "@/lib/data";
export default function CommandPalette() {
  const { palOpen, setPalOpen, setCartOpen, openAi, toggleTheme } = useApp();
  const r = useRouter(); const [q, setQ] = useState(""); const [s, setS] = useState(0);
  const all = [
    ["🏠", "Home", () => r.push("/")], ["👤", "About", () => r.push("/about")], ["🛠️", "Services", () => r.push("/services")],
    ["📁", "Projects", () => r.push("/projects")], ["✉️", "Contact", () => r.push("/contact")],
    ["🛒", "Open cart", () => setCartOpen(true)], ["🤖", "Order with AI assistant", () => openAi("chat")],
    ["💬", "Message on WhatsApp", () => window.open(`https://wa.me/${WA}`, "_blank")], ["🌗", "Switch theme (dark/light)", toggleTheme], ["🔐", "Admin panel", () => r.push("/admin")],
  ];
  const list = all.filter(([, t]) => t.toLowerCase().includes(q.toLowerCase()));
  const run = (a) => { setPalOpen(false); setQ(""); a(); };
  useEffect(() => { const f = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalOpen((o) => !o); } if (e.key === "Escape") setPalOpen(false); }; addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, []);
  useEffect(() => { setS(0); }, [q]);
  return (
    <AnimatePresence>{palOpen && <>
      <motion.div className="veil" style={{ zIndex: 115 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPalOpen(false)} />
      <motion.div className="pal" initial={{ opacity: 0, y: -20, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20 }}>
        <input autoFocus placeholder="What do you want to do? (page, cart, theme...)" value={q} onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setS((s + 1) % Math.max(list.length, 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setS((s - 1 + list.length) % Math.max(list.length, 1)); } if (e.key === "Enter" && list[s]) run(list[s][2]); }} />
        {list.map(([i, t, a], k) => <button key={t} className={k === s ? "sel" : ""} onMouseEnter={() => setS(k)} onClick={() => run(a)}><span>{i}</span>{t}</button>)}
        {!list.length && <p style={{ padding: 18, color: "var(--mut)" }}>Nothing found</p>}
      </motion.div></>}
    </AnimatePresence>);
}
