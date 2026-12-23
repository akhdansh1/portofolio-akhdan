import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { bahasa, bidang, heroChips, organisasi, pendidikan, penghargaan, perjalanan, profil, proyek, rintiskode, semuaSertifikat, sertifikat, stack, type Proyek } from "@/content/data";
import { PauseToggle } from "./client";
import { BrandMark, MailIcon, SocialIcon, ToolLogo } from "./icons";

// Gaya sengaja disamakan dengan rintiskode: warna, font, kartu miring, dan animasinya.
export const wrap = "mx-auto max-w-[1200px] px-5 sm:px-6";
export const h2 = "font-display m-0 text-[clamp(32px,5vw,64px)] leading-[1.02] font-extrabold";
const delay = (i: number) => ({ "--d": `${i * 0.08}s` }) as CSSProperties;
const luar = { target: "_blank", rel: "noopener noreferrer" };

const menu = [
  ["/#proyek", "Proyek"],
  ["/#pengalaman", "Pengalaman"],
  ["/#stack", "Stack"],
  ["/#kontak", "Kontak"],
];

function Nama({ size = 26 }: { size?: number }) {
  return <span className="font-display font-extrabold" style={{ fontSize: size }}>Akhdan Shalahudin</span>;
}

export function Header() {
  return (
    <div className="bg-vio text-white">
      <header className={`${wrap} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4 sm:py-5`}>
        <Link href="/" className="py-1"><Nama /></Link>
        <nav aria-label="Navigasi utama" className="-mx-2.5 flex flex-wrap text-base font-semibold sm:gap-4">
          {menu.map(([href, label]) => (
            <Link key={href} href={href} className="rounded-xl p-2.5 whitespace-nowrap">{label}</Link>
          ))}
        </nav>
      </header>
    </div>
  );
}

const cardPos = [
  "top-[70px] left-0 z-[1] rotate-[-8deg] bg-ink text-white",
  "top-0 left-[205px] z-[2] rotate-[5deg] bg-white text-ink",
  "top-[150px] left-[365px] z-[3] rotate-[-3deg] bg-cy text-ink",
];
const heroProyek = ["skytrack", "siagamagma", "quiz-blast"].map((s) => proyek.find((p) => p.slug === s)!);

export function Hero() {
  return (
    <div className="overflow-hidden bg-vio text-white">
      <section className={`${wrap} flex flex-wrap items-center gap-6 pt-6 pb-14 sm:gap-12 sm:pt-14 sm:pb-28`}>
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <h1 className="hero-h1 font-display m-0 text-[clamp(42px,6.2vw,80px)] leading-[0.92] font-extrabold">
            Bikin aplikasi, terus ngajarin caranya.
          </h1>
          <p className="m-0 max-w-[520px] text-lg leading-[1.55] sm:text-xl">{profil.singkat}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#proyek" className="rounded-2xl bg-cy px-7 py-[18px] text-lg font-bold text-ink">Lihat proyek</a>
            <a href="#kontak" className="rounded-2xl border-2 border-white/60 px-7 py-4 text-lg font-bold">Hubungi aku</a>
          </div>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Teknologi utama">
            {heroChips.map((c) => (
              <li key={c.name} className="hchip inline-flex items-center gap-2 rounded-[14px] bg-white px-4 py-2.5 text-[15px] font-bold text-ink">
                <ToolLogo name={c.logo} size={20} />
                {c.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="hstage relative h-[470px] min-w-0 flex-[1_1_460px]">
          <div role="group" aria-label="Cuplikan proyek">
            {heroProyek.map((p, i) => (
              <Link
                key={p.slug}
                href={`/proyek/${p.slug}`}
                className={`hcard absolute flex h-[290px] w-[210px] flex-col gap-1 overflow-hidden rounded-[22px] px-5 pt-5 shadow-[0_24px_48px_rgba(21,17,46,0.35)] ${cardPos[i]}`}
              >
                <span className="text-sm font-semibold">{p.kategori}</span>
                <span className="font-display text-2xl leading-[1.05] font-extrabold">{p.nama}</span>
                <Image
                  src={p.layar[0].src}
                  alt=""
                  width={p.bentuk === "hp" ? 720 : 1600}
                  height={p.bentuk === "hp" ? 1561 : 1000}
                  sizes="340px"
                  priority
                  className={p.bentuk === "hp" ? "mx-auto mt-3 h-auto w-[136px] rounded-[16px] border-[3px] border-ink" : "mt-4 h-[190px] w-[300px] max-w-none rounded-tl-xl object-cover object-left-top"}
                />
              </Link>
            ))}
          </div>
          <a
            href={profil.github}
            {...luar}
            className="hpill absolute -bottom-2.5 left-10 z-[4] flex rotate-[-3deg] items-center gap-2.5 rounded-full bg-white px-[22px] py-3.5 text-base font-bold text-ink shadow-[0_12px_28px_rgba(21,17,46,0.3)]"
          >
            <ToolLogo name="github" size={20} />
            Lihat kode di GitHub
          </a>
        </div>
      </section>
    </div>
  );
}

const tone = {
  lilac: { box: "bg-lil text-ink", p: "text-mut" },
  cyan: { box: "bg-cy text-ink", p: "text-ink" },
  ink: { box: "bg-ink text-white", p: "text-mutd" },
} as const;

export function Bidang() {
  return (
    <section className={`${wrap} flex flex-col gap-11 py-16 sm:py-[104px]`} aria-labelledby="bidang-title">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <h2 id="bidang-title" className={`rv ${h2}`}>Mobile, web, dan AI.</h2>
        <p className="m-0 max-w-[420px] text-lg leading-relaxed text-mut">
          Fokusku aplikasi mobile yang tetap jalan tanpa sinyal dan punya AI di dalamnya.
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(290px,100%),1fr))] gap-5">
        {bidang.map((b, i) => (
          <div key={b.judul} style={delay(i)} className={`rv cardfx flex min-h-60 flex-col justify-end gap-3 rounded-[28px] p-8 sm:p-9 ${tone[b.tone].box}`}>
            <h3 className="font-display m-0 text-[40px] leading-[1.02] font-extrabold">{b.judul}</h3>
            <p className={`m-0 text-[17px] leading-relaxed ${tone[b.tone].p}`}>{b.isi}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const ubin = ["rotate-[-7deg]", "translate-y-4 rotate-[5deg]", "-translate-y-2 rotate-[-4deg]", "translate-y-3 rotate-[8deg]"];

/** Sampul untuk proyek yang tampilannya tidak dipublikasikan: logo tools yang dipakai. */
export function SampulLogo({ p, ukuran }: { p: Proyek; ukuran: "kecil" | "sedang" | "besar" }) {
  const besar = ukuran === "besar";
  return (
    <span aria-hidden="true" className={`flex w-full items-center justify-center overflow-hidden ${besar ? "gap-4 rounded-[28px] border-2 border-white/25 bg-ink/25 px-4 py-14 sm:gap-7 sm:py-20" : "aspect-[16/10] gap-3 sm:gap-4"}`} style={besar ? undefined : { background: p.latar }}>
      {p.stack.filter((x) => x.logo).slice(0, 4).map((x, i) => (
        <span key={x.nama} className={ubin[i]}>
          <span className={`hchip flex items-center justify-center rounded-[22%] bg-white shadow-[0_14px_30px_rgba(21,17,46,0.28)] ${{ kecil: "size-14", sedang: "size-14 sm:size-[84px]", besar: "size-16 sm:size-28" }[ukuran]}`} style={{ animationDelay: `${i * -0.7}s` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/${x.logo}.svg`} alt="" className="size-[56%] object-contain" />
          </span>
        </span>
      ))}
    </span>
  );
}

function Sampul({ p, kecil }: { p: Proyek; kecil?: boolean }) {
  if (p.layar.length === 0) return <SampulLogo p={p} ukuran={kecil ? "kecil" : "sedang"} />;
  return (
    <span className="flex aspect-[16/10] w-full justify-center gap-4 overflow-hidden" style={{ background: p.latar }}>
      {p.bentuk === "hp" ? (
        p.layar.slice(0, 2).map((l, i) => (
          <Image key={l.src} src={l.src} alt={l.alt} width={720} height={1561} sizes="230px" className={`h-auto w-[36%] self-start rounded-[18px] border-[3px] border-ink sm:rounded-[22px] ${i ? "mt-16" : "mt-8"}`} />
        ))
      ) : (
        <Image src={p.layar[0].src} alt={p.layar[0].alt} width={1600} height={1000} sizes="(min-width:760px) 520px, 90vw" className="mt-8 h-auto w-[86%] self-start rounded-t-[14px]" />
      )}
    </span>
  );
}

const rot = ["rotate-[-1.2deg]", "rotate-[1deg]", "rotate-[0.8deg]", "rotate-[-1deg]"];

export function ProyekSection() {
  return (
    <section id="proyek" className="bg-ink text-white" aria-labelledby="proyek-title">
      <div className={`${wrap} flex flex-col gap-12 py-16 sm:py-[104px]`}>
        <div className="flex max-w-[680px] flex-col gap-4">
          <h2 id="proyek-title" className={`rv ${h2}`}>Yang pernah aku bikin.</h2>
          <p className="m-0 text-lg leading-relaxed text-mutd">Dari aplikasi buat perusahaan sampai proyek hackathon. Buka salah satu buat lihat detailnya.</p>
        </div>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {proyek.filter((p) => p.utama).map((p, i) => <KartuProyek key={p.slug} p={p} i={i} lebar={i === 0} />)}
        </div>
        <h3 className="rv font-display m-0 mt-4 text-[clamp(28px,3.6vw,42px)] leading-tight font-extrabold">Proyek lainnya</h3>
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {proyek.filter((p) => !p.utama).map((p, i) => <KartuProyek key={p.slug} p={p} i={i} kecil />)}
        </div>
      </div>
    </section>
  );
}

function KartuProyek({ p, i, kecil = false, lebar = false }: { p: Proyek; i: number; kecil?: boolean; lebar?: boolean }) {
  return (
    <Link href={`/proyek/${p.slug}`} style={delay(i % 3)} className={`rv cardfx dark flex flex-col overflow-hidden rounded-[26px] border-2 border-bd bg-card ${lebar ? "rotate-[-0.5deg] md:col-span-2 md:flex-row" : rot[i % 4]}`}>
      <span className={lebar ? "flex md:w-1/2 md:[&>span]:aspect-auto" : "flex"}><Sampul p={p} kecil={kecil} /></span>
      <span className={`flex flex-1 flex-col gap-3 p-6 ${kecil ? "" : "sm:p-[30px]"} ${lebar ? "md:justify-center md:p-12" : ""}`}>
        <span className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] font-semibold text-mutd">
          <span className="rounded-full bg-cy px-3.5 py-1.5 text-[13px] font-bold text-ink">{p.kategori}</span>
          {p.waktu}
        </span>
        <span role="heading" aria-level={kecil ? 4 : 3} className={`font-display leading-tight font-extrabold ${kecil ? "text-[26px]" : "text-[32px]"}`}>{p.nama}</span>
        <span className="leading-relaxed text-mutd">{p.ringkas}</span>
        <span className={`flex flex-wrap items-center justify-between gap-4 pt-2 ${lebar ? "" : "mt-auto"}`}>
          <span className="text-[15px] font-bold text-cy">Lihat detailnya</span>
          {!kecil && p.layar.length > 0 && (
            <span className="flex gap-2" aria-hidden="true">
              {p.stack.filter((x) => x.logo).map((x) => (
                <span key={x.nama} className="flex size-10 items-center justify-center rounded-xl bg-white"><ToolLogo name={x.logo!} /></span>
              ))}
            </span>
          )}
        </span>
      </span>
    </Link>
  );
}

export function Tentang() {
  return (
    <section id="tentang" className={`${wrap} flex flex-wrap items-center gap-16 py-16 sm:py-[104px]`} aria-labelledby="tentang-title">
      <div className="flex min-w-0 flex-[1_1_400px] justify-center">
        <figure className="rv photo m-0 flex w-full max-w-[480px] rotate-[-3deg] flex-col gap-3.5 rounded-3xl bg-white px-3.5 pt-3.5 pb-[22px] shadow-[0_24px_50px_rgba(21,17,46,0.16)]">
          <Image src="/images/ngajar.jpg" alt="Akhdan membantu peserta training di depan laptop" width={1000} height={860} sizes="(max-width: 760px) 90vw, 480px" className="block h-auto w-full rounded-2xl object-cover" />
          <figcaption className="font-display px-2 text-xl font-extrabold">Lagi ngajar, kayak biasa.</figcaption>
        </figure>
      </div>
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
        <h2 id="tentang-title" className="rv font-display m-0 text-[clamp(32px,5vw,60px)] leading-[1.02] font-extrabold">Halo, aku Akhdan.</h2>
        <p className="m-0 text-lg leading-[1.7] text-mut">
          Software engineer dari Karawang yang fokus di aplikasi mobile dan integrasi AI. Aku ikut membangun aplikasi
          Android yang mendiagnosis penyakit kakao dengan deep learning, dari sisi aplikasi, backend, sampai dashboard adminnya.
        </p>
        <p className="m-0 text-lg leading-[1.7] text-mut">
          Aku juga ngajar coding dan AI ke siswa SMP dan SMA, serta ngasih training generative AI ke tim perusahaan.
          Bahasa yang aku pakai: {bahasa}.
        </p>
        <a href={rintiskode} className="flex items-center gap-2.5 self-start rounded-2xl bg-vio px-6 py-4 text-base font-bold text-white">
          <BrandMark size={24} />
          Kunjungi rintiskode
        </a>
      </div>
    </section>
  );
}

export function Perjalanan() {
  return (
    <section id="pengalaman" className="bg-lil" aria-labelledby="perjalanan-title">
      <div className={`${wrap} grid grid-cols-1 gap-10 py-16 sm:py-[104px] lg:grid-cols-[1fr_1.6fr]`}>
        <h2 id="perjalanan-title" className={`${h2} self-start lg:sticky lg:top-10`}>Pengalaman kerja.</h2>
        <ol className="road m-0 flex list-none flex-col gap-4 p-0">
          {perjalanan.map((s) => (
            <li key={s.peran + s.tempat} className="relative flex gap-4 sm:gap-6">
              <span aria-hidden="true" className="z-[1] mt-7 flex size-11 shrink-0 items-center justify-center rounded-xl bg-vio"><span className="size-3 rounded-full bg-cy" /></span>
              <div className="rv cardfx flex min-w-0 flex-1 flex-col gap-1.5 rounded-[22px] bg-white p-6 shadow-[0_10px_26px_rgba(46,39,96,0.08)]">
                <span className="self-start rounded-full bg-lil2 px-3 py-1 text-sm font-bold text-ink">{s.waktu}</span>
                <h3 className="font-display m-0 mt-1 text-2xl leading-tight font-extrabold">{s.peran}</h3>
                <span className="font-bold text-vio">{s.tempat}</span>
                <ul className="m-0 flex list-none flex-col gap-2 p-0 leading-relaxed text-mut">
                  {s.poin.map((x) => <li key={x} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-vio" />{x}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Chip({ name, logo, dup }: { name: string; logo?: string; dup?: boolean }) {
  return (
    <span className={`tchip${logo ? "" : " txt"}${dup ? " dup" : ""}`}>
      {logo && <ToolLogo name={logo} />}
      {name}
    </span>
  );
}

export function Stack() {
  return (
    <section id="stack" className="bg-lil" aria-labelledby="stack-title">
      <div className={`${wrap} flex flex-col gap-10 py-16 sm:py-[88px]`}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 id="stack-title" className="rv font-display m-0 max-w-[720px] text-[clamp(32px,4.4vw,46px)] leading-[1.02] font-extrabold">Stack yang aku pakai tiap hari.</h2>
          <PauseToggle />
        </div>
        <div className="flex flex-col gap-3.5">
          {stack.map((row, n) => {
            const rep = Array.from({ length: Math.max(1, Math.ceil(12 / row.items.length)) }, () => row.items).flat();
            return (
              <div key={row.label} className="stack-row rv grid grid-cols-[190px_1fr] items-center gap-5">
                <h3 className="font-display m-0 text-[19px] font-bold">{row.label}</h3>
                <div className="track-wrap">
                  <ul className="sr-only">{row.items.map((it) => <li key={it.name}>{it.name}</li>)}</ul>
                  <div className={`track${n % 2 ? " rev" : ""}`} style={{ "--dur": `${row.duration}s` } as CSSProperties} aria-hidden="true">
                    {rep.map((it, i) => <Chip key={`a${i}`} {...it} dup={i >= row.items.length} />)}
                    {rep.map((it, i) => <Chip key={`b${i}`} {...it} dup />)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const lain = [
  { judul: "Penghargaan", items: penghargaan, box: "bg-cy", sub: "text-ink", garis: "border-ink/20" },
  { judul: "Organisasi", items: organisasi, box: "bg-ink text-white", sub: "text-mutd", garis: "border-white/20" },
];

export function Pencapaian() {
  return (
    <section className={`${wrap} flex flex-col gap-16 py-16 sm:py-[104px]`} aria-label="Pendidikan, sertifikat, penghargaan, dan organisasi">
      <div className="flex flex-col gap-8">
        <h2 className={`rv ${h2}`}>Pendidikan.</h2>
        <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-2">
          {pendidikan.map((x, i) => (
            <li key={x.nama} style={delay(i)} className="rv cardfx flex flex-col gap-2 rounded-[28px] bg-lil p-7 sm:p-8">
              <span className="self-start rounded-full bg-lil2 px-3 py-1 text-sm font-bold">{x.waktu}</span>
              <h3 className="font-display m-0 mt-1 text-[26px] leading-tight font-extrabold">{x.nama}</h3>
              <p className="m-0 text-[17px] text-mut">{x.isi}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className={`rv ${h2}`}>Sertifikat.</h2>
          <a href={semuaSertifikat} {...luar} className="rounded-2xl bg-ink px-6 py-4 text-base font-bold text-white">Lihat 50+ sertifikat di LinkedIn</a>
        </div>
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {sertifikat.map((x, i) => (
            <li key={x.nama} style={delay(i % 3)} className="rv cardfx flex flex-col gap-1.5 rounded-[20px] border-2 border-line bg-white p-5">
              {x.href ? <a href={x.href} {...luar} className="leading-snug font-bold underline decoration-[#CFC4FF] decoration-2 underline-offset-4">{x.nama}</a> : <span className="leading-snug font-bold">{x.nama}</span>}
              <span className="text-[15px] text-mut">{x.oleh}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {lain.map((d, i) => (
          <div key={d.judul} style={delay(i)} className={`rv cardfx flex flex-col gap-5 rounded-[28px] p-7 sm:p-9 ${d.box}`}>
            <h2 className="font-display m-0 text-[36px] leading-tight font-extrabold">{d.judul}</h2>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {d.items.map((x) => (
                <li key={x.nama} className={`flex flex-col gap-1 border-t-2 pt-4 ${d.garis}`}>
                  <span className="leading-snug font-bold">{x.nama}</span>
                  <span className={`text-[15px] leading-relaxed ${d.sub}`}>{x.oleh}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const wa = profil.whatsapp && `https://wa.me/${profil.whatsapp}`;
const email = profil.email && `mailto:${profil.email}`;
const utama = "lg-btn flex flex-[1_1_100%] items-center justify-center gap-2.5 rounded-2xl bg-cy px-[26px] py-[18px] text-[17px] font-bold text-ink sm:flex-none";
const kedua = "lg-btn flex flex-[1_1_100%] items-center justify-center gap-2.5 rounded-2xl border-2 border-white/60 px-[26px] py-4 text-[17px] font-bold sm:flex-none";

export function Kontak() {
  return (
    <section id="kontak" className={`${wrap} py-16 sm:py-[104px]`} aria-labelledby="kontak-title">
      <div className="rv cta-glow flex flex-wrap items-center justify-between gap-8 rounded-[28px] bg-ink px-6 py-10 text-white sm:rounded-[36px] sm:px-14 sm:py-16">
        <div className="flex max-w-[620px] flex-col gap-3.5">
          <h2 id="kontak-title" className="font-display m-0 text-[clamp(32px,4.2vw,52px)] leading-[1.02] font-extrabold">Ada lowongan, proyek, atau butuh pemateri?</h2>
          <p className="m-0 text-lg leading-relaxed text-mutd">Kabari aku, nanti kita obrolin.</p>
        </div>
        <div className="flex w-full flex-wrap gap-3 sm:w-auto">
          {wa && <a href={wa} {...luar} className={utama}><SocialIcon name="whatsapp" size={22} />Chat WhatsApp</a>}
          {email && <a href={email} className={wa ? kedua : utama}><MailIcon size={22} />Kirim email</a>}
          <a href={profil.linkedin} {...luar} className={wa || email ? kedua : utama}><SocialIcon name="linkedin" size={22} />LinkedIn</a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const kotak = "soc flex size-11 items-center justify-center rounded-[14px]";
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} flex flex-col gap-8 pt-11 pb-7`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <Link href="/" className="self-start"><Nama size={22} /></Link>
            <nav aria-label="Navigasi footer" className="-mx-2 flex flex-wrap text-[15px] font-semibold">
              {menu.map(([href, label]) => <Link key={href} href={href} className="p-2">{label}</Link>)}
            </nav>
          </div>
          <ul className="m-0 flex list-none gap-2.5 p-0" aria-label="Media sosial">
            <li><a href={profil.instagram} {...luar} aria-label="Instagram Akhdan" className={kotak} style={{ background: "#FF0069" }}><SocialIcon name="instagram" color="#FFFFFF" /></a></li>
            <li><a href={profil.linkedin} {...luar} aria-label="LinkedIn Akhdan" className={kotak} style={{ background: "#0A66C2" }}><SocialIcon name="linkedin" color="#FFFFFF" /></a></li>
            <li><a href={profil.github} {...luar} aria-label="GitHub Akhdan" className={`${kotak} bg-lil2`}><ToolLogo name="github" /></a></li>
          </ul>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-5 text-sm text-mut">
          <span>© 2026 {profil.nama}</span>
          <a href={rintiskode} className="font-semibold underline underline-offset-4">rintiskode.vercel.app</a>
        </div>
      </div>
    </footer>
  );
}
