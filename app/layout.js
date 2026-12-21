import "./globals.css";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import Shell from "@/components/Shell";
const head = Space_Grotesk({ subsets: ["latin"], variable: "--font-head", weight: ["500", "700"] });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
export const metadata = { title: "Subhan Ahmed | Web Developer", description: "Frontend, full-stack and AI video services - Subhan Ahmed, Karachi." };
export default function RootLayout({ children }) {
  return <html lang="en" className={`${head.variable} ${body.variable}`}><body><Shell>{children}</Shell></body></html>;
}
