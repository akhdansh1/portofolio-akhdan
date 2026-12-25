import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { PemasangBunyi } from "@/components/bunyi";
import { NavBawah, RevealObserver } from "@/components/client";
import { Footer, Header } from "@/components/sections";
import { profil, url } from "@/content/data";
import { SKRIP_TEMA } from "@/content/tema";
import "./globals.css";
import "./gelap.css";

const bricolage = localFont({ src: "./fonts/bricolage-grotesque.woff2", variable: "--font-bricolage", weight: "200 800", display: "swap" });
const jakarta = localFont({ src: "./fonts/plus-jakarta-sans.woff2", variable: "--font-jakarta", weight: "200 800", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: `${profil.nama}, software engineer`, template: `%s, ${profil.nama}` },
  description: profil.deskripsi,
  openGraph: { title: profil.nama, description: profil.deskripsi, siteName: profil.nama, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#6E4BFF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SKRIP_TEMA }} />
      </head>
      <body>
        <a className="skip" href="#content">Skip to main content</a>
        <Header />
        <main id="content" tabIndex={-1}>{children}</main>
        <Footer />
        <NavBawah />
        <RevealObserver />
        <PemasangBunyi />
      </body>
    </html>
  );
}
