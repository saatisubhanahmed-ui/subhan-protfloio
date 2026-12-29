import { NextResponse } from "next/server";
import { db, notifyMessage } from "@/lib/server";
const clean = (s) => String(s ?? "").trim().slice(0, 2000);
export async function POST(req) {
  try {
    const b = await req.json();
    if (!clean(b.name) || !clean(b.message)) return NextResponse.json({ error: "Name and message are required" }, { status: 400 });
    const m = { name: clean(b.name), email: clean(b.email), message: clean(b.message) };
    const { error } = await db().from("portfolio_messages").insert(m);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    await notifyMessage(m).catch(() => {});
    return NextResponse.json({ ok: true });
  } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
