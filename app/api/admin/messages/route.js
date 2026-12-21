import { NextResponse } from "next/server";
import { db } from "@/lib/server";
const ok = (req) => req.headers.get("x-admin-password") === process.env.ADMIN_PASSWORD;
export async function GET(req) {
  if (!ok(req)) return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  const { data, error } = await db().from("portfolio_messages").select("*").order("created_at", { ascending: false });
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ messages: data });
}
export async function DELETE(req) {
  if (!ok(req)) return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  const { id } = await req.json();
  const { error } = await db().from("portfolio_messages").delete().eq("id", id);
  return NextResponse.json(error ? { error: error.message } : { ok: true }, { status: error ? 500 : 200 });
}
