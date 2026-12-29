import { NextResponse } from "next/server";
import { db } from "@/lib/server";
const ok = (req) => !!process.env.ADMIN_PASSWORD && req.headers.get("x-admin-password") === process.env.ADMIN_PASSWORD;
const reply = (error, status = 500) => NextResponse.json(error ? { error } : { ok: true }, { status: error ? status : 200 });
const clean = (s, n) => String(s ?? "").trim().slice(0, n);
export async function POST(req) {
  if (!ok(req)) return reply("Wrong password", 401);
  try {
    const b = await req.json();
    let url = clean(b.url, 300);
    if (url && !/^https?:\/\//i.test(url)) url = "https://" + url;
    let host; try { host = new URL(url).hostname; } catch {}
    if (!host?.includes(".")) return reply("Enter a valid domain, e.g. mysite.vercel.app", 400);
    const row = { url, name: clean(b.name, 80) || host.split(".")[0], desc: clean(b.desc, 200), cat: clean(b.cat, 30) || "Websites" };
    const { error } = await db().from("portfolio_projects").insert(row);
    return reply(error?.message);
  } catch (e) { return reply(e.message); }
}
export async function DELETE(req) {
  if (!ok(req)) return reply("Wrong password", 401);
  try {
    const { id } = await req.json();
    const { error } = await db().from("portfolio_projects").delete().eq("id", id);
    return reply(error?.message);
  } catch (e) { return reply(e.message); }
}
