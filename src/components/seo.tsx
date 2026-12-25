import { bahasa, pendidikan, penghargaan, profil, rintiskode, url, type Proyek } from "@/content/data";

const ORANG = `${url}/#person`;

/** Data terstruktur (schema.org) supaya mesin pencari paham isi halaman. Isinya harus sama dengan yang tampil di layar. */
export function DataTerstruktur({ data }: { data: Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c") }} />;
}

export const dataBeranda = [
  {
    "@type": "ProfilePage",
    "@id": `${url}/#page`,
    url,
    name: profil.judul,
    inLanguage: "en",
    isPartOf: { "@id": `${url}/#website` },
    mainEntity: { "@id": ORANG },
  },
  { "@type": "WebSite", "@id": `${url}/#website`, url, name: profil.nama, inLanguage: "en", publisher: { "@id": ORANG } },
  {
    "@type": "Person",
    "@id": ORANG,
    name: profil.nama,
    url,
    image: `${url}/images/ngajar.jpg`,
    description: profil.deskripsi,
    jobTitle: "Mobile and AI Software Engineer",
    homeLocation: { "@type": "Place", name: "Karawang, Indonesia" },
    knowsAbout: ["Android development", "Kotlin", "Jetpack Compose", "Flutter", "FastAPI", "Computer vision", "Generative AI", "Prompt engineering", "AI training"],
    knowsLanguage: bahasa.startsWith("Indonesian") ? ["id", "en"] : undefined,
    alumniOf: pendidikan.map((x) => ({ "@type": "EducationalOrganization", name: x.nama })),
    award: penghargaan.map((x) => x.nama),
    sameAs: [profil.linkedin, profil.github, profil.instagram, rintiskode],
  },
];

export const dataProyek = (p: Proyek, deskripsi: string) => [
  {
    "@type": "CreativeWork",
    name: p.nama,
    description: deskripsi,
    url: `${url}/projects/${p.slug}`,
    genre: p.kategori,
    keywords: p.stack.map((s) => s.nama).join(", "),
    inLanguage: "en",
    ...(p.layar.length > 0 && { image: p.layar.map((l) => url + l.src) }),
    contributor: { "@type": "Person", "@id": ORANG, name: profil.nama, url },
  },
  {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", url], ["Projects", `${url}/#projects`], [p.nama, `${url}/projects/${p.slug}`]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  },
];
