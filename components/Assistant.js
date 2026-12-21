"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp, sendOrder } from "@/lib/cart";
import { fmt } from "@/lib/data";
import { confetti } from "@/lib/confetti";

const steps = [
  ["name", "What's your full name?"],
  ["phone", "Your phone / WhatsApp number?"],
  ["email", "Email address? (type 'skip' if none)"],
  ["note", "Any special requirement or note? (type 'skip' if none)"],
];
const chips = ["💰 Prices", "⏱ How long does it take?", "🛒 I want to place an order", "📞 How can I contact you?"];

export default function Assistant() {
  const { aiOpen, setAiOpen, openAi, aiMode, items, total, clear } = useApp();
  const [msgs, setMsgs] = useState([]); const [flow, setFlow] = useState(null); const [d, setD] = useState({});
  const [v, setV] = useState(""); const [busy, setBusy] = useState(false); const [typing, setTyping] = useState(false); const [tip, setTip] = useState(false);
  const end = useRef(null);
  const bot = (t, ms = 700) => { if (!ms) return setMsgs((m) => [...m, { r: "bot", t }]); setTyping(true); return new Promise((res) => setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { r: "bot", t }]); res(); }, ms)); };
  const startOrder = () => {
    if (!items.length) { bot("Your cart is empty. Add a service to your cart first (or ask me which one fits your project), then I'll take your order."); return; }
    setFlow(0); setD({});
    bot(`Great! In your cart:\n${items.map((x) => `• ${x.title} x${x.qty}`).join("\n")}\nTotal: ${fmt(total)}\n\n${steps[0][1]}`);
  };
  useEffect(() => {
    if (!aiOpen) return;
    setFlow(null); setD({}); setMsgs([]);
    if (aiMode === "order") startOrder();
    else setMsgs([{ r: "bot", t: "Hi! I'm Subhan's AI assistant 🤖\nAsk me about services, prices or timelines, or let me take your order." }]);
  }, [aiOpen]);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);
  useEffect(() => { const a = setTimeout(() => setTip(true), 6000), b = setTimeout(() => setTip(false), 14000); return () => { clearTimeout(a); clearTimeout(b); }; }, []);

  const send = async (text) => {
    const t = (text ?? v).trim(); if (!t || busy || typing) return;
    setV(""); const hist = [...msgs, { r: "me", t }]; setMsgs(hist);
    if (flow !== null) {
      if (/^cancel$/i.test(t)) { setFlow(null); bot("No problem, the order is cancelled. Ask me anything else!"); return; }
      const nd = { ...d, [steps[flow][0]]: /^skip$/i.test(t) ? "" : t }; setD(nd);
      if (flow < steps.length - 1) { setFlow(flow + 1); bot(steps[flow + 1][1]); return; }
      setBusy(true); bot("Thanks! Sending your order...", 0);
      try {
        await sendOrder(nd, items, total, "ai");
        await bot(`Order received ✅\n\nName: ${nd.name}\nPhone: ${nd.phone}\nTotal: ${fmt(total)}\n\nSubhan will contact you soon.`);
        confetti(); clear(); setFlow(null);
      } catch (er) { bot("Something went wrong: " + er.message + "\nPlease try again.", 0); setFlow(null); }
      setBusy(false); return;
    }
    if (/\b(order|buy|hire|book|purchase)\b/i.test(t)) { startOrder(); return; }
    setBusy(true); setTyping(true);
    try {
      const h = hist.slice(-8).map((m) => ({ role: m.r === "me" ? "user" : "assistant", content: m.t }));
      while (h[0]?.role === "assistant") h.shift();
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: h }) });
      const j = await r.json();
      setTyping(false); setMsgs((m) => [...m, { r: "bot", t: j.reply || "Sorry, I couldn't answer that. Try WhatsApp: 0302 2059877." }]);
    } catch { setTyping(false); setMsgs((m) => [...m, { r: "bot", t: "I'm having trouble connecting. You can reach Subhan on WhatsApp: 0302 2059877." }]); }
    setBusy(false);
  };
  return (<>
    <AnimatePresence>{!aiOpen && <motion.div className="fabwrap" initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 90, opacity: 0 }} transition={{ delay: 2.4, type: "spring", damping: 16 }}>
      <AnimatePresence>{tip && <motion.div className="fabtip" initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>Need help choosing a service? 👋</motion.div>}</AnimatePresence>
      <button className="fab" onClick={() => openAi("chat")} aria-label="Open AI assistant">
        <span className="fab-ic">🤖</span><span className="fab-tx"><b>AI Assistant</b><small>Ask about prices & orders</small></span><i className="fab-dot" />
      </button>
    </motion.div>}</AnimatePresence>
    <AnimatePresence>
      {aiOpen && (
        <motion.div className="chat" initial={{ opacity: 0, y: 60, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 60 }}>
          <header><span>🤖 AI Assistant</span><button onClick={() => setAiOpen(false)} style={{ background: "none", border: 0, cursor: "pointer", fontSize: "1.1rem" }}>✕</button></header>
          <div className="msgs">{msgs.map((m, k) => <motion.div key={k} className={"m " + m.r} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{m.t}</motion.div>)}{typing && <div className="m bot dts"><span /><span /><span /></div>}<div ref={end} /></div>
          {flow === null && <div className="qr">{chips.map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>}
          <form onSubmit={(e) => { e.preventDefault(); send(); }}><input value={v} onChange={(e) => setV(e.target.value)} placeholder={flow !== null ? "Type your answer..." : "Ask me anything..."} /><button className="btn sm" disabled={busy || typing}>Send</button></form>
        </motion.div>
      )}
    </AnimatePresence>
  </>);
}
