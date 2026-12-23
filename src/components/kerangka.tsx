import Link from "next/link";
import { profil, rintiskode } from "@/content/data";
import { wrap } from "./dasar";

const menu = [
  ["Proyek", "/#proyek"],
  ["Perjalanan", "/#perjalanan"],
  ["Keahlian", "/#keahlian"],
  ["Kontak", "/#kontak"],
];

export function Header() {
  return (
    <header className="gelap bg-ink text-white">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-3`}>
        <Link href="/" className="py-2 text-xl font-extrabold">{profil.nama}</Link>
        <nav aria-label="Menu utama">
          <ul className="-ml-2 flex list-none flex-wrap gap-x-1 p-0 sm:gap-x-4">
            {menu.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center px-2 font-semibold hover:underline">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="gelap bg-ink text-white">
      <div className={`${wrap} flex flex-wrap justify-between gap-4 border-t border-white/20 py-6 text-base`}>
        <span>© 2026 {profil.nama}</span>
        <a href={rintiskode} className="underline underline-offset-4">rintiskode.vercel.app</a>
      </div>
    </footer>
  );
}
