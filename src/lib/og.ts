import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { profil } from "@/content/data";

/** Pratinjau tautan (WhatsApp, LinkedIn, dan lainnya). Gambarnya di public/og, 1200x630. Proyek yang belum punya gambar memakai gambar beranda. */
export function pratinjau(judul: string, deskripsi: string, path: string, gambar: string, alt: string): Pick<Metadata, "openGraph" | "twitter"> {
  const ada = existsSync(join(process.cwd(), "public", "og", `${gambar}.jpg`));
  const images = [{ url: `/og/${ada ? gambar : "home"}.jpg`, width: 1200, height: 630, alt: ada ? alt : profil.nama }];
  return {
    openGraph: { title: judul, description: deskripsi, url: path, siteName: profil.nama, locale: "en_US", type: "website", images },
    twitter: { card: "summary_large_image", title: judul, description: deskripsi, images },
  };
}
