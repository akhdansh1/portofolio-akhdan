import { bahasa, cv, organisasi, pendidikan, penghargaan, perjalanan, profil, proyek, rintiskode, semuaSertifikat, sertifikat, stack } from "@/content/data";

export const dynamic = "force-static";

const daftar = (x: { nama: string; oleh: string }[]) => x.map((s) => `- ${s.nama} (${s.oleh})`).join("\n");

// Bahan jawaban asisten AI, dibaca server rintiskode. Isinya cuma yang memang tampil di situs ini. Jangan tambah data pribadi.
export function GET() {
  const keahlian = stack.map((r) => `${r.label}: ${r.items.map((i) => i.name).join(", ")}`).join("\n");
  const kerja = perjalanan.map((p) => `- ${p.waktu}: ${p.peran}, ${p.tempat}. ${p.poin.join(" ")}`).join("\n");
  return Response.json({
    teks: `PROFILE: ${profil.singkat}
Languages: ${bahasa}. He also runs rintiskode (${rintiskode}), an Indonesian platform for coding and AI classes, IT training, and app development.

PROJECTS [/#projects]:
${proyek.map((p) => `## ${p.nama} [/projects/${p.slug}]\n${[p.kategori, p.waktu, p.peran].filter(Boolean).join(", ")}. ${p.ringkas} ${p.poin.join(" ")} Built with ${p.stack.map((s) => s.nama).join(", ")}.${p.catatan ? ` Note: ${p.catatan}` : ""}`).join("\n")}

WORK EXPERIENCE [/#experience]:
${kerja}

SKILLS [/#stack]:
${keahlian}

EDUCATION [/#about]:
${pendidikan.map((x) => `- ${x.nama}, ${x.waktu}: ${x.isi}`).join("\n")}

AWARDS [/#certificates]:
${daftar(penghargaan)}

SELECTED CERTIFICATES [/#certificates], the full list of 50+ is on LinkedIn (${semuaSertifikat}):
${daftar(sertifikat)}

COMMUNITIES:
${daftar(organisasi)}

CV / RESUME [/#contact]: anyone can download it as a PDF in ${cv.map((c) => c.bahasa).join(" or ")} with the Download CV button on the home page.

CONTACT [/#contact]: the Contact button under this chat has email, LinkedIn, and GitHub.`,
    halaman: [
      ...proyek.map((p) => ({ href: `/projects/${p.slug}`, judul: p.nama, isi: `${p.kategori} ${p.ringkas} ${p.poin.join(" ")} ${p.stack.map((s) => s.nama).join(" ")}` })),
      { href: "/#projects", judul: "All projects", isi: "portfolio work built" },
      { href: "/#experience", judul: "Work experience", isi: `job career company intern teacher trainer teaching ${kerja}` },
      { href: "/#stack", judul: "Tech stack", isi: `skills tools languages technologies ${keahlian}` },
      { href: "/#about", judul: "About Akhdan", isi: "education school university degree languages background" },
      { href: "/#certificates", judul: "Certificates and awards", isi: "certification certified award achievement prize" },
      { href: "/#contact", judul: "Download CV", isi: "cv resume curriculum vitae pdf download unduh" },
      { href: "/#contact", judul: "Contact", isi: "email hire hiring reach message linkedin whatsapp" },
    ],
  });
}
