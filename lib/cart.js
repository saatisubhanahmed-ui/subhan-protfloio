"use client";
import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
export function AppProvider({ children }) {
  const [items, setItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiMode, setAiMode] = useState("chat");
  const openAi = (m = "chat") => { setAiMode(m); setAiOpen(true); };
  const [palOpen, setPalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState("dark");
  const [ready, setReady] = useState(false);
  useEffect(() => { try { const c = JSON.parse(localStorage.getItem("cart") || "[]"); if (Array.isArray(c)) setItems(c); const t = localStorage.getItem("theme"); if (t) setTheme(t); } catch {} setReady(true); }, []);
  useEffect(() => { if (!ready) return; try { localStorage.setItem("cart", JSON.stringify(items)); } catch {} }, [items, ready]);
  useEffect(() => { document.documentElement.dataset.theme = theme; if (!ready) return; try { localStorage.setItem("theme", theme); } catch {} }, [theme, ready]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t); }, [toast]);
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const addMany = (list) => {
    setItems((p) => { let n = [...p]; list.forEach((s) => { const f = n.find((i) => i.id === s.id); n = f ? n.map((i) => i.id === s.id ? { ...i, qty: i.qty + 1 } : i) : [...n, { id: s.id, title: s.title, price: s.price, qty: 1 }]; }); return n; });
    setToast(list.length === 1 ? `${list[0].title} added to cart ✅` : `${list.length} services added to cart ✅`);
  };
  const add = (s) => addMany([s]);
  const setQty = (id, d) => setItems((p) => p.map((i) => i.id === id ? { ...i, qty: i.qty + d } : i).filter((i) => i.qty > 0));
  const clear = () => setItems([]);
  const total = items.reduce((a, i) => a + i.price * i.qty, 0);
  const count = items.reduce((a, i) => a + i.qty, 0);
  return <Ctx.Provider value={{ items, add, addMany, setQty, clear, total, count, cartOpen, setCartOpen, aiOpen, setAiOpen, aiMode, openAi, palOpen, setPalOpen, toast, theme, toggleTheme }}>{children}</Ctx.Provider>;
}
export async function sendOrder(customer, items, total, channel) {
  const r = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ customer, items, total, channel }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "Could not save the order");
  return j;
}
