"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp, sendOrder } from "@/lib/cart";
import { fmt, WA } from "@/lib/data";
import { confetti } from "@/lib/confetti";

export default function CartDrawer() {
  const { items, setQty, clear, total, cartOpen, setCartOpen, openAi } = useApp();
  const [mode, setMode] = useState(null); // whatsapp | email | checkout
  const [f, setF] = useState({ name: "", phone: "", email: "", address: "", note: "" });
  const [st, setSt] = useState({ busy: false, err: "", done: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const close = () => { setCartOpen(false); setMode(null); setSt({ busy: false, err: "", done: "" }); };

  const submit = async (e) => {
    e.preventDefault();
    setSt({ busy: true, err: "", done: "" });
    // Open the tab before any await, or the browser blocks it as a popup
    const win = mode === "whatsapp" ? window.open("", "_blank") : null;
    try {
      const res = await sendOrder(f, items, total, mode);
      if (mode === "whatsapp") {
        const lines = items.map((i) => `• ${i.title} x${i.qty} = ${fmt(i.price * i.qty)}`).join("\n");
        const msg = `Hello! New order:\n\n${lines}\n\nTotal: ${fmt(total)}\n\nName: ${f.name}\nPhone: ${f.phone}\n${f.note ? "Note: " + f.note : ""}`;
        const url = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
        if (win) win.location.href = url; else window.location.href = url;
      }
      setSt({ busy: false, err: "", done: mode === "email" && !res.mail?.skipped && !res.mail?.error ? "Order sent by email ✅" : mode === "whatsapp" ? "WhatsApp opened, just press send ✅" : "Order placed ✅ I'll contact you soon." });
      confetti(); clear();
    } catch (er) { win?.close(); setSt({ busy: false, err: er.message, done: "" }); }
  };
  const O = ({ ic, t, c, onClick }) => <button className="opt" style={{ "--c": c }} onClick={onClick}><span>{ic}</span>{t}</button>;

  return (
    <AnimatePresence>
      {cartOpen && <>
        <motion.div className="veil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
        <motion.aside className="drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }}>
          <div className="row" style={{ justifyContent: "space-between" }}><h2>Your Cart</h2><button className="btn ghost sm" onClick={close}>✕</button></div>
          {st.done ? <p className="good" style={{ padding: 20 }}>{st.done}</p> : items.length === 0 ? <p style={{ color: "var(--mut)" }}>Your cart is empty. Add a service from the Services page.</p> : <>
            {items.map((i) => (
              <div className="line" key={i.id}>
                <div><b>{i.title}</b><br /><small style={{ color: "var(--mut)" }}>{fmt(i.price)}</small></div>
                <div className="qty"><button onClick={() => setQty(i.id, -1)}>−</button>{i.qty}<button onClick={() => setQty(i.id, 1)}>+</button></div>
              </div>))}
            <h3>Total: <span className="grad">{fmt(total)}</span></h3>
            {!mode ? <div className="opts">
              <O ic="🤖" t="Order with AI assistant" c="#8b5cff" onClick={() => { setCartOpen(false); openAi("order"); }} />
              <O ic="💬" t="Send order on WhatsApp" c="#2de2b0" onClick={() => setMode("whatsapp")} />
              <O ic="📧" t="Send order on Email" c="#ffb938" onClick={() => setMode("email")} />
              <O ic="✅" t="Checkout and place order" c="#ff5c8a" onClick={() => setMode("checkout")} />
            </div> : <form onSubmit={submit}>
              <input required placeholder="Your name" value={f.name} onChange={set("name")} />
              <input required placeholder="Phone number" value={f.phone} onChange={set("phone")} />
              <input type="email" placeholder="Email (optional)" value={f.email} onChange={set("email")} />
              {mode === "checkout" && <input placeholder="Address / City" value={f.address} onChange={set("address")} />}
              <textarea rows={3} placeholder="Notes or requirements" value={f.note} onChange={set("note")} />
              {st.err && <p className="err">{st.err}</p>}
              <div className="row"><button className="btn" disabled={st.busy}>{st.busy ? "Sending..." : mode === "whatsapp" ? "Send on WhatsApp" : mode === "email" ? "Send on Email" : "Place order"}</button><button type="button" className="btn ghost" onClick={() => setMode(null)}>Back</button></div>
            </form>}
          </>}
        </motion.aside>
      </>}
    </AnimatePresence>
  );
}
