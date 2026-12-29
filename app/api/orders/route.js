import { NextResponse } from "next/server";
import { db, notifyOwner } from "@/lib/server";
import { services } from "@/lib/data";
const clean = (s) => String(s ?? "").trim().slice(0, 1000);
export async function POST(req) {
  try {
    const { customer: c, items: raw, channel } = await req.json();
    // Prices and total come from the server, never from the browser
    const items = (Array.isArray(raw) ? raw : []).flatMap((i) => {
      const s = services.find((x) => x.id === i?.id), qty = Math.floor(Number(i?.qty));
      return s && qty > 0 && qty <= 100 ? [{ id: s.id, title: s.title, price: s.price, qty }] : [];
    });
    if (!clean(c?.name) || !clean(c?.phone) || !items.length) return NextResponse.json({ error: "Name, phone and at least one service are required" }, { status: 400 });
    const order = { name: clean(c.name), phone: clean(c.phone), email: clean(c.email), address: clean(c.address), note: clean(c.note), items, total: items.reduce((a, i) => a + i.price * i.qty, 0), channel: ["ai", "whatsapp", "email", "checkout"].includes(channel) ? channel : "checkout" };
    const { data, error } = await db().from("portfolio_orders").insert(order).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    const mail = await notifyOwner(order).catch((e) => ({ error: e.message }));
    return NextResponse.json({ ok: true, id: data.id, mail });
  } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
