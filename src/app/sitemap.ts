import type { MetadataRoute } from "next";
import { proyek, url } from "@/content/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url, images: [`${url}/images/ngajar.jpg`] },
    ...proyek.map((p) => ({ url: `${url}/projects/${p.slug}`, images: p.layar.map((l) => url + l.src) })),
  ];
}
