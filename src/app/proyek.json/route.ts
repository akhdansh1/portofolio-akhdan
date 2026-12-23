import { proyek, url } from "@/content/data";

export const dynamic = "force-static";

// Dibaca rintiskode untuk bagian "Yang pernah dibangun". Cuma proyek dengan `rintiskode: true` di data.ts yang ikut tampil.
export function GET() {
  return Response.json(
    proyek.filter((p) => p.rintiskode).map((p) => ({ name: p.nama, category: p.kategori, problem: p.ringkas, image: url + p.layar[0].src, shape: p.bentuk, bg: p.latar, href: `${url}/proyek/${p.slug}` })),
  );
}
