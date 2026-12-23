import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Alat, Kode, wrap } from "@/components/dasar";
import { proyek } from "@/content/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => proyek.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = proyek.find((x) => x.slug === slug);
  return p ? { title: p.nama, description: p.ringkas } : {};
}

export default async function Halaman({ params }: Props) {
  const { slug } = await params;
  const i = proyek.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = proyek[i];
  const lanjut = proyek[(i + 1) % proyek.length];

  return (
    <article>
      <div className="gelap text-white" style={{ background: p.latar }}>
        <div className={`${wrap} pt-10 pb-14 sm:pt-14`}>
          <Link href="/#proyek" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">Semua proyek</Link>
          <p className="m-0 mt-6 flex items-center gap-3 font-bold"><Kode j={p.jalur} /><span className="pt-1">{p.kategori}</span></p>
          <h1 className="m-0 mt-3 text-[clamp(46px,8vw,92px)] leading-[0.96]">{p.nama}</h1>
          <p className="m-0 mt-5 max-w-[48ch] text-[clamp(19px,2vw,24px)] leading-[1.45]">{p.ringkas}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.tautan.map((t, n) => (
              <a key={t.href} href={t.href} className={`tombol ${n === 0 ? "bg-white text-ink" : "border-2 border-white"}`}>{t.label}</a>
            ))}
          </div>
          {p.bentuk === "hp" ? (
            <ul className="m-0 mt-12 grid list-none grid-cols-2 gap-4 p-0 sm:gap-6 lg:grid-cols-4">
              {p.layar.map((l) => (
                <li key={l.src}><Image src={l.src} alt={l.alt} width={720} height={1561} sizes="(min-width:1024px) 270px, 45vw" className="h-auto w-full rounded-[22px] border-4 border-ink" /></li>
              ))}
            </ul>
          ) : (
            <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 sm:gap-6">
              {p.layar.map((l, n) => (
                <li key={l.src} className={n === 0 ? "sm:col-span-2" : ""}><Image src={l.src} alt={l.alt} width={1600} height={1000} sizes="(min-width:640px) 1140px, 95vw" className="h-auto w-full rounded-xl" /></li>
              ))}
            </ul>
          )}
          {p.catatan && <p className="m-0 mt-5 text-base">{p.catatan}</p>}
        </div>
      </div>
      <div className={`${wrap} grid grid-cols-1 gap-12 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr]`}>
        <div>
          <h2 className="m-0 text-[34px]">Ceritanya</h2>
          {p.cerita.map((c) => <p key={c} className="m-0 mt-5 max-w-[62ch] text-xl leading-[1.6]">{c}</p>)}
          <h2 className="m-0 mt-12 text-[34px]">Dibangun dengan</h2>
          <ul className="m-0 mt-5 flex list-none flex-wrap gap-x-8 gap-y-4 p-0">{p.stack.map((s) => <Alat key={s.nama} {...s} />)}</ul>
        </div>
        <div>
          <h2 className="m-0 text-[34px]">Yang bisa dilakukan</h2>
          <ul className="m-0 mt-5 list-none p-0">
            {p.fitur.map((f) => <li key={f} className="border-t-2 border-line py-4 font-semibold">{f}</li>)}
          </ul>
        </div>
      </div>
      <Link href={`/proyek/${lanjut.slug}`} className="gelap block text-white" style={{ background: lanjut.latar }}>
        <span className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-12`}>
          <span className="text-xl font-bold">Proyek berikutnya</span>
          <span className="text-[clamp(32px,5vw,52px)] font-extrabold underline decoration-4 underline-offset-8">{lanjut.nama}</span>
        </span>
      </Link>
    </article>
  );
}
