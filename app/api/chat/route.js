import { NextResponse } from "next/server";
import { services } from "@/lib/data";

const list = services.map((s) => `${s.title}: Rs ${s.price}`).join("\n");
const SYSTEM = `You are the AI assistant on Subhan Ahmed's portfolio website. Subhan is a freelance frontend/full-stack web developer from Karachi, Pakistan (Next.js, Supabase, Resend, Vercel) who also makes AI videos.
Services and prices (PKR):\n${list}
Contact: WhatsApp 0302 2059877. Customers can order from the cart via AI assistant, WhatsApp, email or checkout.
Rules: answer in English, short (max 3-4 sentences), friendly and honest. Only use the facts above; if you don't know something (deadlines, discounts, custom quotes) say Subhan will confirm it and suggest WhatsApp. Never invent prices, projects or promises. Gently encourage the visitor to add a service to the cart to order.`;

function fallback(q = "") {
  q = q.toLowerCase();
  if (/price|cost|\brates?\b|how much|\bpkr\b|\brs\b/.test(q)) return "Here are my rates:\n" + services.map((s) => `• ${s.title}: Rs ${s.price.toLocaleString("en-PK")}`).join("\n");
  if (/how long|time|days|deadline|fast/.test(q)) return "The timeline depends on the project. A portfolio usually takes a few days. Add a service to your cart or message Subhan on WhatsApp (0302 2059877) for an exact timeline.";
  if (/contact|whatsapp|phone|number|email|reach/.test(q)) return "You can reach Subhan on WhatsApp at 0302 2059877, or use the Contact page. Ordering from the cart also notifies him instantly.";
  if (/video/.test(q)) return "Subhan makes full AI videos of any duration for Rs 3,000.";
  if (/admin|backend|database|supabase/.test(q)) return "Backend work (APIs, Supabase database, admin panel) is Rs 2,000, and a Full Website with frontend, backend and deployment is Rs 7,000.";
  if (/portfolio/.test(q)) return "A portfolio website is Rs 3,000. It showcases your projects and skills with a modern design.";
  if (/\b(hi|hello|hey|salam)\b/.test(q)) return "Hello! Ask me about services, prices or timelines, or say \"I want to place an order\".";
  return "I can help with services, prices, timelines and orders. For anything else, message Subhan on WhatsApp: 0302 2059877.";
}

export async function POST(req) {
  try {
    const { messages } = await req.json();
    if (!Array.isArray(messages) || !messages.length) return NextResponse.json({ error: "No messages" }, { status: 400 });
    const msgs = messages.slice(-8).map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, 600) }));
    const last = msgs[msgs.length - 1].content;
    if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ reply: fallback(last) });
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5", max_tokens: 300, system: SYSTEM, messages: msgs }),
    });
    if (!r.ok) return NextResponse.json({ reply: fallback(last) });
    const j = await r.json();
    return NextResponse.json({ reply: j.content?.map((c) => c.text || "").join("").trim() || fallback(last) });
  } catch { return NextResponse.json({ reply: fallback("") }); }
}
