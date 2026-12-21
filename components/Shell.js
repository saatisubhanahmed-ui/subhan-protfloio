"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AppProvider, useApp } from "@/lib/cart";
import dynamic from "next/dynamic";
import { ScrollBar, Cursor, BackToTop, Splash } from "./Fx";
const CartDrawer = dynamic(() => import("./CartDrawer"), { ssr: false });
const Assistant = dynamic(() => import("./Assistant"), { ssr: false });
const Particles = dynamic(() => import("./Particles"), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

const nav = [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/projects", "Projects"], ["/contact", "Contact"]];
function Bar() {
  const p = usePathname(); const { count, setCartOpen, setPalOpen, theme, toggleTheme } = useApp(); const [o, setO] = useState(false);
  return (
    <header className="nav"><div className="wrap">
      <Link href="/" className="logo"><span className="grad">Subhan</span> Ahmed</Link>
      <nav className={"links" + (o ? " open" : "")} onClick={() => setO(false)}>
        {nav.map(([h, l]) => <Link key={h} href={h} className={p === h ? "on" : ""}>{l}</Link>)}
      </nav>
      <div className="row" style={{ gap: 8, flexWrap: "nowrap", alignItems: "center" }}>
        <button className="btn ghost sm" onClick={() => setPalOpen(true)} aria-label="Command menu"><span className="kbd">Ctrl K</span></button>
        <button className="btn ghost sm" onClick={toggleTheme} aria-label="Theme">{theme === "dark" ? "🌙" : "☀️"}</button>
        <motion.button key={count} className="btn sm cartbtn" animate={{ scale: [1, 1.3, 1], rotate: [0, -10, 0] }} onClick={() => setCartOpen(true)}>🛒{count > 0 && <i>{count}</i>}</motion.button>
        <button className="menu" onClick={() => setO(!o)} aria-label="Menu">☰</button>
      </div>
    </div></header>
  );
}
function Toast() {
  const { toast, setCartOpen } = useApp();
  return <AnimatePresence>{toast && <motion.div className="toast" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}><span>{toast}</span><button className="btn sm" onClick={() => setCartOpen(true)}>View cart</button></motion.div>}</AnimatePresence>;
}
export default function Shell({ children }) {
  const p = usePathname();
  const bare = p.startsWith("/admin");
  return (
    <AppProvider>
      <ScrollBar /><Splash />
      <div className="bg"><i className="blob b1" /><i className="blob b2" /><i className="blob b3" /><i className="blob b4" /></div>
      <Particles />
      {!bare && <Cursor />}
      {!bare && <Bar />}
      <main>{children}</main>
      {!bare && <footer className="foot-site foot2"><div className="logo"><span className="grad">Subhan</span> Ahmed</div><div className="soc"><a href="https://wa.me/923022059877" target="_blank" rel="noreferrer">WhatsApp</a><a href="https://www.linkedin.com/in/subhan-ahmed-702313427" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/saatisubhanahmed-ui" target="_blank" rel="noreferrer">GitHub</a></div>© {new Date().getFullYear()} Karachi, Pakistan · <span className="kbd">Ctrl K</span> to jump anywhere</footer>}
      {!bare && <><CartDrawer /><Assistant /><Toast /><CommandPalette /><BackToTop /></>}
    </AppProvider>
  );
}
