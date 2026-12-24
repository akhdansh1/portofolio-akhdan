import type { MetadataRoute } from "next";
import { proyek, url } from "@/content/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url }, ...proyek.map((p) => ({ url: `${url}/projects/${p.slug}` }))];
}
