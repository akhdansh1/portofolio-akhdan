import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer, Header } from "@/components/kerangka";
import { profil, url } from "@/content/data";
import "./globals.css";

const overpass = localFont({ src: "./fonts/overpass.woff2", variable: "--font-overpass", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: `${profil.nama}, software developer`, template: `%s, ${profil.nama}` },
  description: profil.deskripsi,
  openGraph: { title: profil.nama, description: profil.deskripsi, siteName: profil.nama, locale: "id_ID", type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#14213D" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={overpass.variable} data-scroll-behavior="smooth">
      <body>
        <a className="lewati" href="#isi">Langsung ke isi</a>
        <Header />
        <main id="isi" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
