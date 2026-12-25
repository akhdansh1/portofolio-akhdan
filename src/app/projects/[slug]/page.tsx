import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolLogo } from "@/components/icons";
import { Maskot, type Alat } from "@/components/maskot";
import { SampulLogo, wrap } from "@/components/sections";
import { DataTerstruktur, dataProyek } from "@/components/seo";
import { proyek, type Proyek } from "@/content/data";
import { pratinjau } from "@/lib/og";

const judul = "font-display m-0 text-[clamp(28px,4vw,40px)] leading-[1.05] font-extrabold";

// Barang yang dibawa maskot di tiap proyek
const BAWAAN: Record<string, Alat> = { "ai-kakao": "kaca", "kakao-lens": "kamera", siagamagma: "gembok", skytrack: "topi", "t-connect": "kalkulator", impact: "koran", orbit: "kaca", "suzys-kitchen-pos": "papan", "scholar-itsb": "buku", "dcn-itsb": "laptop", "quiz-blast": "pensil" };

/** Ringkasan plus tools utamanya, untuk hasil pencarian. */
const deskripsi = (p: Proyek) => `${p.ringkas} Built with ${p.stack.slice(0, 3).map((s) => s.nama).join(", ")}.`;

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => proyek.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = proyek.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.nama}, ${p.kategori}`;
  const path = `/projects/${p.slug}`;
  return { title, description: deskripsi(p), alternates: { canonical: path }, ...pratinjau(title, deskripsi(p), path, p.slug, `${p.nama}, a project by Akhdan Shalahudin`) };
}

export default async function Halaman({ params }: Props) {
  const { slug } = await params;
  const i = proyek.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = proyek[i];
  const lanjut = proyek[(i + 1) % proyek.length];

  return (
    <article>
      <DataTerstruktur data={dataProyek(p, deskripsi(p))} />
      <div className="overflow-hidden bg-vio text-white">
        <div className={`${wrap} flex flex-col gap-5 pt-8 pb-16 sm:pt-12 sm:pb-20`}>
          <div className="grid items-end gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="flex flex-col gap-5 lg:pb-10">
          <nav aria-label="Breadcrumb">
            <ol className="m-0 -ml-2 flex list-none flex-wrap items-center p-0 font-semibold">
              <li><Link href="/" className="flex min-h-11 items-center px-2 underline underline-offset-4">Home</Link></li>
              <li className="flex items-center before:content-['/']"><Link href="/#projects" className="flex min-h-11 items-center px-2 underline underline-offset-4">Projects</Link></li>
              <li className="flex items-center before:content-['/']"><span aria-current="page" className="px-2">{p.nama}</span></li>
            </ol>
          </nav>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-2 font-semibold">
            <span className="rounded-full bg-ink px-3.5 py-1.5 text-sm font-bold">{p.kategori}</span>
            {p.waktu}
          </span>
          <h1 className="hero-h1 font-display m-0 text-[clamp(44px,7vw,92px)] leading-[0.96] font-extrabold">{p.nama}</h1>
          <p className="m-0 max-w-[640px] text-lg leading-[1.6] sm:text-xl">{p.ringkas}</p>
          {p.peran && <p className="m-0 font-bold">{p.peran}</p>}
          {p.tautan.length > 0 && <div className="flex flex-wrap items-center gap-3">
            {p.tautan.map((t, n) => (
              <a key={t.href} href={t.href} target="_blank" rel="noopener noreferrer" className={`tekan rounded-2xl px-7 text-lg font-bold ${n === 0 ? "bg-cy py-[18px] text-ink" : "border-2 border-white/60 py-4"}`}>{t.label}</a>
            ))}
          </div>}
          </div>
          <Maskot key={p.slug} alat={BAWAAN[p.slug]} ucapan={[p.status ? `${p.status}.` : "Want a closer look?", `Built with ${p.stack[0].nama}.`, "Scroll down for the details."]} className="justify-end lg:w-[260px]" />
          </div>
          <div className="relative z-[1] -mt-5 h-1 rounded-full bg-[#fff]" aria-hidden="true" />
          {p.layar.length === 0 ? (
            <div className="mt-8"><SampulLogo p={p} ukuran="besar" /></div>
          ) : p.bentuk === "hp" ? (
            <ul className="geserhp m-0 mt-8 list-none p-0" tabIndex={p.layar.length > 1 ? 0 : undefined} aria-label={`${p.nama} screens`}>
              {p.layar.map((l) => (
                <li key={l.src}><Image src={l.src} alt={l.alt} width={720} height={p.slug === "kakao-lens" ? 1463 : 1561} sizes="270px" className="h-auto w-full rounded-[22px] border-4 border-ink shadow-[0_24px_48px_rgba(21,17,46,0.35)]" /></li>
              ))}
            </ul>
          ) : (
            <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 sm:gap-6">
              {p.layar.map((l, n) => (
                <li key={l.src} className={n === 0 ? "sm:col-span-2" : ""}><Image src={l.src} alt={l.alt} width={1600} height={1000} sizes="(min-width:640px) 1140px, 95vw" className="h-auto w-full rounded-[22px] border-4 border-ink shadow-[0_24px_48px_rgba(21,17,46,0.35)]" /></li>
              ))}
            </ul>
          )}
          {p.catatan && <p className="m-0 text-base">{p.catatan}</p>}
        </div>
      </div>
      <div className={`${wrap} grid grid-cols-1 gap-12 py-16 sm:py-24 lg:grid-cols-[1.5fr_1fr]`}>
        <div className="flex flex-col gap-5">
          {p.sorot && (
            <ul className="m-0 mb-6 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-3">
              {p.sorot.map((x) => (
                <li key={x.angka} className="rv flex flex-col gap-1 rounded-2xl bg-ink p-5 text-white">
                  <span className="font-display text-[26px] leading-tight font-extrabold text-cy">{x.angka}</span>
                  <span className="text-[15px] leading-snug text-mutd">{x.isi}</span>
                </li>
              ))}
            </ul>
          )}
          <h2 className={judul}>What I worked on</h2>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {p.poin.map((f) => (
              <li key={f} className="rv flex gap-3 rounded-2xl bg-lil p-5 text-[17px] leading-relaxed">
                <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-vio" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-5">
          <h2 className={judul}>Built with</h2>
          <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
            {p.stack.map((s) => <li key={s.nama} className={`tchip ${s.logo ? "" : "txt"}`}>{s.logo && <ToolLogo name={s.logo} />}{s.nama}</li>)}
          </ul>
        </div>
      </div>
      <Link href={`/projects/${lanjut.slug}`} className="block bg-ink text-white">
        <span className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-14`}>
          <span className="text-lg font-semibold text-mutd">Next project</span>
          <span className="font-display text-[clamp(32px,5vw,56px)] font-extrabold underline decoration-cy decoration-4 underline-offset-8">{lanjut.nama}</span>
        </span>
      </Link>
    </article>
  );
}
