export const services = [
  { id: "frontend", features: ["Responsive design","Smooth animations","Next.js / React"], title: "Frontend Website Developer", price: 4000, color: "#ff5c8a", icon: "🎨", desc: "Fast, responsive, animated frontends that look great on every screen." },
  { id: "portfolio", features: ["Personal branding","Projects showcase","Contact section"], title: "Portfolio Website Developer", price: 3000, color: "#ffb938", icon: "💼", desc: "Your own personal portfolio that impresses clients at first glance." },
  { id: "ai-video", features: ["Script to final video","Any duration","Voice and visuals"], title: "Full AI Video (any duration)", price: 3000, color: "#2de2b0", icon: "🎬", desc: "A complete AI-made video, any duration you need." },
  { id: "fullsite", popular: true, features: ["Frontend + Backend","Supabase database","Admin panel + deploy"], title: "Full Website Developer", price: 7000, color: "#8b5cff", icon: "🚀", desc: "Frontend + backend + database + deployment, a complete website in one place." },
  { id: "backend", features: ["REST APIs","Supabase tables","Email (Resend)"], title: "Backend Developer", price: 2000, color: "#3ea6ff", icon: "⚙️", desc: "APIs, database and admin panel that keep your business running smoothly." },
];
export const projects = [
  { name: "Velora Shoes", desc: "Shoe store with a Supabase backend and an orders admin dashboard.", cat: "E-commerce", url: "https://velorasubhan.vercel.app", tag: "E-commerce + Admin", color: "#ff5c8a" },
  { name: "Developer Portfolio", desc: "My earlier portfolio with a built-in service ordering system.", cat: "Portfolio", url: "https://subhanahmed-devoloper.vercel.app", tag: "Portfolio + Orders", color: "#ffb938" },
  { name: "Subhan AI Hub", desc: "An AI-focused website with a clean, modern interface.", cat: "AI", url: "https://subhan-ai-hub.vercel.app", tag: "AI Tools", color: "#8b5cff" },
  { name: "Next.js Dev Site", desc: "Developer website built with Next.js.", cat: "Next.js", url: "https://subhan-devoloper-next-js.vercel.app", tag: "Next.js", color: "#3ea6ff" },
  { name: "Test Yourself", desc: "A quiz app to test your knowledge.", cat: "Apps", url: "https://test-yourself-kappa.vercel.app", tag: "Quiz App", color: "#2de2b0" },
  { name: "Age Calculator", desc: "Calculates your exact age from a date of birth.", cat: "Apps", url: "https://age-calculator-subhan.vercel.app", tag: "Utility", color: "#ff8a3d" },
  { name: "Text Reverser", desc: "Reverses any text instantly.", cat: "Apps", url: "https://text-reverser-subhan.vercel.app", tag: "Utility", color: "#e056fd" },
  { name: "Smahz Shoes", desc: "Online shoe store website.", cat: "E-commerce", url: "https://smahz-shoes.vercel.app", tag: "E-commerce", color: "#22d3ee" },
];
export const skills = ["Next.js", "React", "Supabase", "Resend", "Node.js", "Express", "HTML/CSS/JS", "AI Video", "Vercel"];
export const fmt = (n) => "Rs " + Number(n).toLocaleString("en-PK");
export const WA = process.env.NEXT_PUBLIC_WHATSAPP || "923022059877";

export const faqs = [
  ["How long does a website take?", "A portfolio usually takes a few days. A full website depends on the features; after you order I'll give you a clear timeline."],
  ["How does payment work?", "Once your order is confirmed I'll contact you and we'll agree on the payment method."],
  ["Can I change things after ordering?", "Yes. You can adjust your requirements while I work, and I'll keep you updated along the way."],
  ["How do I place an order?", "Add a service to your cart, then choose the AI assistant, WhatsApp, email or direct checkout."],
  ["Does the website come with an admin panel?", "The Full Website and Backend services can include an admin panel so you can manage orders yourself."],
];
export const steps = [["Discussion", "You tell me what you need and I make sure I understand it."], ["Design", "Colors, layout and animations get decided."], ["Build", "The full build in Next.js and Supabase."], ["Launch", "Deployed on Vercel and handed over to you."]];
