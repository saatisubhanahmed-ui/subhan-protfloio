import { NextResponse } from "next/server";
import { db } from "@/lib/server";
const ok = (req) => req.headers.get("x-admin-password") === process.env.ADMIN_PASSWORD;
const no = () => NextResponse.json({ error: "Wrong password" }, { status: 401 });
export async function GET(req) {
  if (!ok(req)) return no();
  const { data, error } = await db().from("portfolio_orders").select("*").order("created_at", { ascending: false });
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ orders: data });
}
export async function PATCH(req) {
  if (!ok(req)) return no();
  const { id, status } = await req.json();
  const { error } = await db().from("portfolio_orders").update({ status }).eq("id", id);
  return NextResponse.json(error ? { error: error.message } : { ok: true }, { status: error ? 500 : 200 });
}
export async function DELETE(req) {
  if (!ok(req)) return no();
  const { id } = await req.json();
  const { error } = await db().from("portfolio_orders").delete().eq("id", id);
  return NextResponse.json(error ? { error: error.message } : { ok: true }, { status: error ? 500 : 200 });
}
