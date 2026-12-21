import Link from "next/link";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return <section><div className="wrap" style={{ textAlign: "center", paddingTop: 60 }}>
    <h1 className="grad" style={{ fontSize: "clamp(5rem,18vw,11rem)" }}>404</h1>
    <p className="sub" style={{ margin: "0 auto 28px" }}>This page doesn't exist, but plenty of other good stuff does.</p>
    <Link href="/" className="btn">Back to home</Link>
  </div></section>;
}
