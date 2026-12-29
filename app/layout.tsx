import type { Metadata, Viewport } from "next";
import { Abril_Fatface, Caveat_Brush, Figtree } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const display = Abril_Fatface({ weight: "400", subsets: ["latin"], variable: "--font-abril" });
const hand = Caveat_Brush({ weight: "400", subsets: ["latin"], variable: "--font-caveat" });
const body = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  title: `${site.brand} | Nazifa Neloy`,
  description:
    "Nazifa Neloy, a CSE student at East Delta University exploring AI, automation, agents and research.",
};

export const viewport: Viewport = { themeColor: "#f6ede4", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${hand.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
