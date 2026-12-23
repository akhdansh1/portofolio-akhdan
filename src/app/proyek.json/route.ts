import { proyek, url } from "@/content/data";

export const dynamic = "force-static";

// Dibaca rintiskode untuk bagian "Yang pernah dibangun". Tambah proyek di data.ts, dua situs ikut berubah.
export function GET() {
  return Response.json(
    proyek.map((p) => ({ name: p.nama, category: p.kategori, problem: p.ringkas, image: url + p.layar[0].src, shape: p.bentuk, bg: p.latar, href: `${url}/proyek/${p.slug}` })),
  );
}
