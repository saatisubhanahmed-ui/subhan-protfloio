import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
export const db = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
export async function notifyOwner(o) {
  if (!process.env.RESEND_API_KEY || !process.env.OWNER_EMAIL) return { skipped: true };
  const resend = new Resend(process.env.RESEND_API_KEY);
  const rows = o.items.map((i) => `<li>${i.title} x${i.qty} - Rs ${i.price * i.qty}</li>`).join("");
  const { error } = await resend.emails.send({
    from: "Portfolio Orders <onboarding@resend.dev>", to: [process.env.OWNER_EMAIL],
    subject: `New order (${o.channel}) - ${o.name}`,
    html: `<h2>New order</h2><p><b>Name:</b> ${o.name}<br><b>Phone:</b> ${o.phone}<br><b>Email:</b> ${o.email || "-"}<br><b>Address:</b> ${o.address || "-"}<br><b>Note:</b> ${o.note || "-"}</p><ul>${rows}</ul><h3>Total: Rs ${o.total}</h3>`,
  });
  return { error: error?.message };
}
export async function notifyMessage(m) {
  if (!process.env.RESEND_API_KEY || !process.env.OWNER_EMAIL) return { skipped: true };
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({ from: "Portfolio <onboarding@resend.dev>", to: [process.env.OWNER_EMAIL], subject: `New message - ${m.name}`, html: `<p><b>${m.name}</b> (${m.email || "no email given"})</p><p>${m.message}</p>` });
  return { error: error?.message };
}
