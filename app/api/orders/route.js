import { NextResponse } from "next/server";
import { db, notifyOwner } from "@/lib/server";
const esc = (s) => String(s ?? "").replace(/[<>&]/g, "");
export async function POST(req) {
  try {
    const { customer: c, items, total, channel } = await req.json();
    if (!c?.name || !c?.phone || !items?.length) return NextResponse.json({ error: "Name, phone and at least one service are required" }, { status: 400 });
    const order = { name: esc(c.name), phone: esc(c.phone), email: esc(c.email), address: esc(c.address), note: esc(c.note), items, total: Number(total) || 0, channel: channel || "checkout" };
    const { data, error } = await db().from("portfolio_orders").insert(order).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    const mail = await notifyOwner(order);
    return NextResponse.json({ ok: true, id: data.id, mail });
  } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
