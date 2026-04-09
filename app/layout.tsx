import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({ subsets: ["latin"], weight: ["400"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hh-gym-preview.vercel.app"),
  title: "H H GYM · Fatehgarh",
  description: "H H GYM in Fatehgarh, Lahore — 4.8-star rated by 31 members.",
  openGraph: {
    title: "H H GYM · Fatehgarh",
    description: "Fatehgarh, Lahore — 4.8★ rated gym. 31 members who hit harder every day.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}