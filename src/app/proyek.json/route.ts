import { proyek, url } from "@/content/data";

export const dynamic = "force-static";

// Dibaca rintiskode untuk bagian "Yang pernah dibangun". Cuma proyek yang punya `rintiskode` di data.ts yang ikut tampil, dengan teks bahasa Indonesia.
export function GET() {
  return Response.json(
    proyek.flatMap((p) => p.rintiskode ? [{ name: p.nama, category: p.rintiskode.kategori, problem: p.rintiskode.ringkas, image: url + p.layar[0].src, shape: p.bentuk, bg: p.latar, href: `${url}/projects/${p.slug}` }] : []),
  );
}
