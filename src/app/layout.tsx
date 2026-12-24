import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { NavBawah, RevealObserver } from "@/components/client";
import { Footer, Header } from "@/components/sections";
import { profil, url } from "@/content/data";
import "./globals.css";

const bricolage = localFont({ src: "./fonts/bricolage-grotesque.woff2", variable: "--font-bricolage", weight: "200 800", display: "swap" });
const jakarta = localFont({ src: "./fonts/plus-jakarta-sans.woff2", variable: "--font-jakarta", weight: "200 800", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: `${profil.nama}, software developer`, template: `%s, ${profil.nama}` },
  description: profil.deskripsi,
  openGraph: { title: profil.nama, description: profil.deskripsi, siteName: profil.nama, locale: "id_ID", type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#6E4BFF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${bricolage.variable} ${jakarta.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#konten">Langsung ke konten utama</a>
        <Header />
        <main id="konten" tabIndex={-1}>{children}</main>
        <Footer />
        <NavBawah />
        <RevealObserver />
      </body>
    </html>
  );
}
