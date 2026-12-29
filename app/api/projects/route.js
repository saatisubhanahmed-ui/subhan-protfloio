import { NextResponse } from "next/server";
import { db } from "@/lib/server";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const { data, error } = await db().from("portfolio_projects").select("*").order("created_at", { ascending: false });
    return NextResponse.json({ projects: error ? [] : data });
  } catch { return NextResponse.json({ projects: [] }); }
}
