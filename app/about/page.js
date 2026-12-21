import Reveal from "@/components/Reveal";
import { Title } from "@/components/Fx";
import { skills } from "@/lib/data";
export const metadata = { title: "About | Subhan Ahmed" };
export default function About() {
  return (<section><div className="wrap">
    <div className="two">
      <Reveal x={-40}><div className="photo" style={{ width: "min(320px,100%)" }}><img src="/subhan.webp" alt="Subhan Ahmed" /></div></Reveal>
      <Reveal x={40}>
        <Title tag="h1" a="My" b="story" />
        <p style={{ color: "var(--mut)", marginBottom: 14 }}>I'm Subhan Ahmed from Karachi, Pakistan. I'm studying Computer Science at Bahria College Karachi and building websites for clients alongside my studies.</p>
        <p style={{ color: "var(--mut)" }}>Frontend in Next.js, backend on Supabase, emails with Resend and deployment on Vercel. You get a clean, fast and beautiful website that handles orders too.</p>
        <div className="tags">{skills.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
      </Reveal>
    </div>
    <Reveal><h2 className="title" style={{ marginTop: 70 }}>What I <span className="grad">do</span></h2></Reveal>
    <div className="tl">
      {[["Building websites", "Portfolios, e-commerce, institute sites and admin dashboards."], ["Backend and database", "Supabase tables, orders, admin panel and email notifications."], ["AI video", "Complete AI videos of any duration."], ["Studying", "Computer Science at Bahria College Karachi, learning something new with every project."]].map(([h, p], i) => <Reveal key={h} delay={i * 0.1}><h3>{h}</h3><p>{p}</p></Reveal>)}
    </div>
  </div></section>);
}
