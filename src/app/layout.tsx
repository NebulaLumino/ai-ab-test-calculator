import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AI A/B Test Significance Calculator", description: "AI-powered AI A/B Test Significance Calculator" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
