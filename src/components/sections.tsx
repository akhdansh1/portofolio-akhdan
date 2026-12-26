import { Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { bahasa, bukti, organisasi, pendidikan, penghargaan, perjalanan, profil, proyek, rintiskode, semuaSertifikat, sertifikat, stack, type Proyek } from "@/content/data";
import { DaftarProyek, PanggungHP, PauseToggle } from "./client";
import { TombolBunyi } from "./bunyi";
import { Hubungi, UnduhCV } from "./hubungi";
import { BrandMark, MailIcon, SocialIcon, ToolLogo } from "./icons";
import { KepalaMaskot, Maskot, MaskotNongol } from "./maskot";
import { TombolTema } from "./tema";

// Warna, font, dan gaya kartu sengaja sekeluarga dengan rintiskode.
export const wrap = "mx-auto max-w-[1200px] px-5 sm:px-6";
export const h2 = "font-display m-0 text-[clamp(32px,5vw,64px)] leading-[1.02] font-extrabold";
const delay = (i: number) => ({ "--d": `${i * 0.08}s` }) as CSSProperties;
const luar = { target: "_blank", rel: "noopener noreferrer" };

const menu = [
  ["/#projects", "Projects"],
  ["/#experience", "Experience"],
  ["/#stack", "Stack"],
  ["/#contact", "Contact"],
];

function Nama({ size = 26 }: { size?: number }) {
  return <span className="font-display font-extrabold" style={{ fontSize: size }}>Akhdan Shalahudin</span>;
}

export function Header() {
  return (
    <div className="kepala bg-vio text-white">
      <header className={`${wrap} flex h-[68px] items-center justify-between gap-3`}>
        <Link href="/" className="flex min-h-11 items-center gap-2.5"><span className="max-[374px]:hidden"><KepalaMaskot /></span><Nama size={21} /></Link>
        <nav aria-label="Main navigation" className="ml-auto hidden text-base font-semibold md:flex md:gap-1">
          {menu.map(([href, label]) => (
            <Link key={href} href={href} className="rounded-xl p-2.5 whitespace-nowrap underline-offset-4 hover:underline">{label}</Link>
          ))}
        </nav>
        <div className="flex gap-1.5">
          <TombolTema ringkas className="flex size-11 justify-center rounded-xl bg-white/15 hover:bg-white/25" />
          <TombolBunyi ringkas className="flex size-11 justify-center rounded-xl bg-white/15 hover:bg-white/25" />
        </div>
      </header>
      <span className="maju" aria-hidden="true" />
    </div>
  );
}

const andalan = proyek.filter((p) => p.utama);

export function Hero() {
  return (
    <div id="atas" className="hero overflow-hidden bg-vio text-white">
      <section className={`${wrap} grid grid-cols-1 items-center gap-10 pt-8 pb-14 sm:pt-12 sm:pb-20 lg:grid-cols-[1.15fr_1fr] lg:gap-6`}>
        <div className="flex min-w-0 flex-col gap-6">
          <h1 className="font-display m-0 text-[clamp(36px,11.5vw,78px)] lg:text-[clamp(58px,5.9vw,80px)] leading-[0.96] font-extrabold">
            {["I build Android", "apps that stay", "smart without", "a signal."].map((b, i) => (
              <span key={b} className="barish" style={{ "--d": `${i * 0.11}s` } as CSSProperties}><span>{b} </span></span>
            ))}
          </h1>
          <p className="m-0 max-w-[520px] text-lg leading-[1.55] sm:text-xl">{profil.singkat}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="tekan rounded-2xl bg-cy px-5 py-[17px] sm:px-7 text-lg font-bold text-ink">View projects</a>
            <UnduhCV className="tekan rounded-2xl bg-ink px-5 py-[17px] sm:px-7 text-lg font-bold text-white">Download CV</UnduhCV>
            <Hubungi className="tekan rounded-2xl border-2 border-white/60 px-5 py-[15px] sm:px-7 text-lg font-bold">Contact me</Hubungi>
          </div>
        </div>
        <PanggungHP items={andalan.map((p) => ({ slug: p.slug, nama: p.nama, kategori: p.kategori, status: p.status!, src: p.layar[0].src, alt: p.layar[0].alt, tinggi: p.slug === "kakao-lens" ? 1463 : 1561 }))} />
      </section>
    </div>
  );
}

export function Bukti() {
  return (
    <section className="relative bg-ink text-white" aria-label="Highlights">
      <MaskotNongol className="left-[34%] max-lg:right-5 max-lg:left-auto" tinggi={52} />
      <ul className={`${wrap} m-0 grid list-none grid-cols-2 gap-x-5 gap-y-8 py-10 sm:py-12 lg:grid-cols-4 lg:gap-8`}>
        {bukti.map((b, i) => (
          <li key={b.angka} className="rv" style={delay(i)}>
            <Link href={b.href} className="flex flex-col gap-1.5">
              <span className="font-display text-[clamp(30px,3.6vw,46px)] leading-none font-extrabold whitespace-nowrap text-cy">{b.angka}</span>
              <span className="text-[15px] leading-snug text-mutd sm:text-base">{b.isi}</span>
            </Link>
          </li>
        ))}
      </ul>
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

const panel = [
  { box: "bg-vio text-white", sub: "text-white", angka: "text-cy", garis: "border-white/30", tombol: "bg-cy text-ink" },
  { box: "bg-cy text-ink", sub: "text-ink", angka: "text-ink", garis: "border-ink/25", tombol: "bg-ink text-white" },
  { box: "bg-lil text-ink", sub: "text-mut", angka: "text-vio", garis: "border-[#cfc4ff]", tombol: "bg-vio text-white" },
];

function StudiKasus({ p, i }: { p: Proyek; i: number }) {
  const g = panel[i % panel.length];
  return (
    <li className="tumpuk" style={{ "--n": i } as CSSProperties}>
      <article className={`relative grid h-full grid-cols-1 overflow-hidden rounded-[28px] shadow-[0_-14px_40px_rgba(21,17,46,0.35)] sm:rounded-[36px] lg:grid-cols-[1.1fr_1fr] ${g.box}`}>
        <div className="flex flex-col justify-center gap-5 p-6 pt-8 sm:p-10 lg:p-14">
          <p className={`m-0 text-base font-semibold ${g.sub}`}>{p.kategori}, {p.waktu}</p>
          <h3 className="font-display m-0 text-[clamp(42px,6vw,76px)] leading-[0.95] font-extrabold">{p.nama}</h3>
          <p className={`m-0 max-w-[48ch] text-lg leading-[1.55] ${g.sub}`}>{p.ringkas}</p>
          <dl className="m-0 flex flex-col">
            {p.sorot!.map((x) => (
              <div key={x.angka} className={`grid grid-cols-[118px_1fr] items-baseline gap-4 border-t-2 py-3 sm:grid-cols-[150px_1fr] ${g.garis}`}>
                <dt className={`font-display text-xl leading-tight font-extrabold sm:text-2xl ${g.angka}`}>{x.angka}</dt>
                <dd className={`m-0 text-base leading-snug ${g.sub}`}>{x.isi}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-4">
            <Link href={`/projects/${p.slug}`} className={`tekan rounded-2xl px-6 py-4 text-[17px] font-bold ${g.tombol}`}>View details<span className="sr-only"> for {p.nama}</span></Link>
            <ul className="m-0 flex list-none gap-2 p-0" aria-label={`Tools used in ${p.nama}`}>
              {p.stack.filter((x) => x.logo).slice(0, 4).map((x) => (
                <li key={x.nama} title={x.nama} className="flex size-10 items-center justify-center rounded-xl bg-white"><ToolLogo name={x.logo!} /><span className="sr-only">{x.nama}</span></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="jendela" aria-hidden="true">
          {p.layar.slice(0, 2).map((l, n) => (
            <Image key={l.src} src={l.src} alt="" width={720} height={p.slug === "kakao-lens" ? 1463 : 1561} sizes="(min-width:1024px) 270px, 45vw" className={n ? "naik lambat" : "naik"} />
          ))}
        </div>
      </article>
    </li>
  );
}

export function ProyekSection() {
  const lain = proyek.filter((p) => !p.utama);
  return (
    <section id="projects" className="scroll-mt-16 bg-ink text-white" aria-labelledby="proyek-title">
      <div className={`${wrap} flex flex-col gap-14 pt-8 pb-16 sm:gap-20 sm:pb-[104px]`}>
        <div className="flex flex-col gap-8">
          <h2 id="proyek-title" className={`rv ${h2}`}>Featured projects.</h2>
          <ul className="m-0 flex list-none flex-col gap-5 p-0 lg:gap-8">
            {andalan.map((p, i) => <StudiKasus key={p.slug} p={p} i={i} />)}
          </ul>
        </div>
        <DaftarProyek items={lain.map((p) => ({ slug: p.slug, nama: p.nama, kategori: p.kategori, waktu: p.waktu, ringkas: p.ringkas, latar: p.latar, hp: p.bentuk === "hp", jendela: p.jendela, src: p.layar[0]?.src, logos: p.stack.flatMap((x) => (x.logo ? [x.logo] : [])) }))} />
      </div>
    </section>
  );
}

export function Tentang() {
  return (
    <section id="about" className={`${wrap} flex flex-wrap items-center gap-16 py-16 sm:py-[104px]`} aria-labelledby="tentang-title">
      <div className="flex min-w-0 flex-[1_1_400px] justify-center">
        <figure className="rv photo m-0 flex w-full max-w-[480px] rotate-[-3deg] flex-col gap-3.5 rounded-3xl bg-white px-3.5 pt-3.5 pb-[22px] shadow-[0_24px_50px_rgba(21,17,46,0.16)]">
          <Image src="/images/ngajar.jpg" alt="Akhdan helping a training participant at a laptop" width={1000} height={860} sizes="(max-width: 760px) 90vw, 480px" className="block h-auto w-full rounded-2xl object-cover" />
          <figcaption className="font-display px-2 text-xl font-extrabold">Teaching, as usual.</figcaption>
        </figure>
      </div>
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
        <h2 id="tentang-title" className="rv font-display m-0 text-[clamp(32px,5vw,60px)] leading-[1.02] font-extrabold">Hi, I&rsquo;m Akhdan.</h2>
        <p className="m-0 text-lg leading-[1.7] text-mut">
          I focus on mobile apps and AI integration. I helped build an Android app that diagnoses cocoa diseases with
          deep learning, working on the app, the backend, and the admin dashboard integration.
        </p>
        <p className="m-0 text-lg leading-[1.7] text-mut">
          I also teach coding and AI to middle and high school students, and run generative AI training for corporate
          teams. I speak {bahasa}.
        </p>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {pendidikan.map((x) => (
            <li key={x.nama} className="flex flex-col gap-1 rounded-[18px] bg-lil p-5">
              <span className="text-sm font-bold text-mut">{x.waktu}</span>
              <span className="font-display text-xl leading-tight font-extrabold">{x.nama}</span>
              <span className="text-[15px] text-mut">{x.isi}</span>
            </li>
          ))}
        </ul>
        <a href={rintiskode} className="tekan flex items-center gap-2.5 self-start rounded-2xl bg-vio px-6 py-4 text-base font-bold text-white">
          <BrandMark size={24} />
          Visit rintiskode
        </a>
      </div>
    </section>
  );
}

export function Perjalanan() {
  return (
    <section id="experience" className="scroll-mt-16 bg-lil" aria-labelledby="perjalanan-title">
      <div className={`${wrap} grid grid-cols-1 gap-8 py-16 sm:py-[104px] lg:grid-cols-[1fr_1.6fr]`}>
        <div className="flex flex-col gap-8 self-start lg:sticky lg:top-28">
          <h2 id="perjalanan-title" className={`rv ${h2}`}>Work experience.</h2>
          <div className="rv flex justify-center overflow-hidden rounded-[28px] bg-vio px-5 pt-6 lg:max-w-[340px]">
            <Maskot alat="laptop" ucapan={["Tap a role to read more.", "I build apps, and I teach too.", "From middle schoolers to corporate teams."]} className="w-full justify-between lg:justify-end" />
          </div>
        </div>
        <ol className="road m-0 flex list-none flex-col gap-3 p-0">
          {perjalanan.map((s, i) => (
            <li key={s.peran + s.tempat} className="relative flex gap-3 sm:gap-6">
              <span aria-hidden="true" className="z-[1] mt-6 flex size-11 shrink-0 items-center justify-center rounded-xl bg-vio max-sm:-ml-1 max-sm:size-9"><span className="size-3 rounded-full bg-cy" /></span>
              <details className="buka min-w-0 flex-1 rounded-[22px] bg-white shadow-[0_10px_26px_rgba(46,39,96,0.08)]" open={i === 0}>
                <summary>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-sm font-bold text-mut">{s.waktu}</span>
                    <span role="heading" aria-level={3} className="font-display text-[21px] leading-tight font-extrabold sm:text-2xl">{s.peran}</span>
                    <span className="font-bold text-vio">{s.tempat}</span>
                  </span>
                  <span className="tambah" aria-hidden="true" />
                </summary>
                <ul className="m-0 flex list-none flex-col gap-2 px-5 pb-5 leading-relaxed text-mut sm:px-6 sm:pb-6">
                  {s.poin.map((x) => <li key={x} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-vio" />{x}</li>)}
                </ul>
              </details>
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
    <section id="stack" className="scroll-mt-16 overflow-hidden bg-ink text-white" aria-labelledby="stack-title">
      <div className={`${wrap} flex flex-col gap-10 py-16 sm:py-[88px]`}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 id="stack-title" className="rv font-display m-0 max-w-[720px] text-[clamp(32px,5vw,64px)] leading-[1.02] font-extrabold">The stack I work with.</h2>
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
  { judul: "Awards", items: penghargaan, box: "bg-cy", sub: "text-ink", garis: "border-ink/20" },
  { judul: "Organizations", items: organisasi, box: "bg-ink text-white", sub: "text-mutd", garis: "border-white/20" },
];

export function Pencapaian() {
  return (
    <section id="certificates" className={`${wrap} flex scroll-mt-16 flex-col gap-14 py-16 sm:gap-16 sm:py-[104px]`} aria-label="Certificates, awards, and organizations">
      <div className="flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className={`rv ${h2}`}>Certificates.</h2>
          <a href={semuaSertifikat} {...luar} className="rounded-2xl bg-ink px-6 py-4 text-base font-bold text-white">See 50+ certificates on LinkedIn</a>
        </div>
        <ul className="geser m-0 list-none p-0" tabIndex={0} aria-label="Certificates, scrollable list">
          {sertifikat.map((x, n) => (
            <li key={x.nama} className={`kartuser flex flex-col justify-between gap-6 rounded-[20px] p-5 ${["bg-lil", "bg-lil2"][n % 2]}`}>
              {x.href ? <a href={x.href} {...luar} lang={x.id ? "id" : undefined} className="leading-snug font-bold underline decoration-[#CFC4FF] decoration-2 underline-offset-4">{x.nama}</a> : <span className="leading-snug font-bold">{x.nama}</span>}
              <span className="text-[15px] text-mut">{x.oleh}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-1 gap-5 pt-8 lg:grid-cols-2">
        {lain.map((d, i) => (
          <div key={d.judul} style={delay(i)} className={`rv cardfx relative flex flex-col gap-5 rounded-[28px] p-7 sm:p-9 ${d.box}`}>
            {i === 0 && <MaskotNongol alat="toga" className="right-8" tinggi={84} />}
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
    <section id="contact" className={`${wrap} scroll-mt-16 py-16 sm:py-[104px]`} aria-labelledby="kontak-title">
      <div className="rv cta-glow relative flex flex-wrap items-center justify-between gap-8 rounded-[28px] bg-ink px-6 py-10 text-white sm:rounded-[36px] sm:px-14 sm:py-16">
        <MaskotNongol alat="headphone" className="right-10 sm:right-24" tinggi={78} />
        <div className="flex max-w-[720px] flex-col gap-3.5">
          <h2 id="kontak-title" className="font-display m-0 text-[clamp(36px,5.4vw,68px)] leading-[1.02] font-extrabold">Hiring, planning a project, or need a speaker?</h2>
          <p className="m-0 text-lg leading-relaxed text-mutd">Send me a message and let&rsquo;s talk.</p>
        </div>
        <div className="flex w-full flex-wrap gap-3 sm:w-auto">
          {wa && <a href={wa} {...luar} className={utama}><SocialIcon name="whatsapp" size={22} />Message on WhatsApp</a>}
          {email && <a href={email} className={wa ? kedua : utama}><MailIcon size={22} />Send an email</a>}
          <a href={profil.linkedin} {...luar} className={wa || email ? kedua : utama}><SocialIcon name="linkedin" size={22} />LinkedIn</a>
          <UnduhCV className={kedua}><Download size={22} aria-hidden="true" />Download CV</UnduhCV>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const kotak = "soc flex size-11 items-center justify-center rounded-[14px]";
  return (
    <footer className="relative border-t border-line max-md:pb-[84px]">
      <MaskotNongol alat="kacamata" className="right-[30%] max-sm:hidden" tinggi={58} />
      <div className={`${wrap} flex flex-col gap-8 pt-11 pb-7`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <Link href="/" className="flex min-h-11 items-center gap-2.5 self-start"><KepalaMaskot size={32} /><Nama size={22} /></Link>
            <nav aria-label="Footer navigation" className="-mx-2 flex flex-wrap text-[15px] font-semibold">
              {menu.map(([href, label]) => <Link key={href} href={href} className="flex min-h-11 items-center px-2 underline-offset-4 hover:underline">{label}</Link>)}
            </nav>
          </div>
          <div className="flex flex-col gap-3">
            <TombolTema className="-ml-2 flex min-h-11 self-start rounded-xl px-2 text-[15px] hover:bg-lil" />
            <TombolBunyi className="-ml-2 flex min-h-11 self-start rounded-xl px-2 text-[15px] hover:bg-lil" />
          <ul className="m-0 flex list-none gap-2.5 p-0" aria-label="Social media">
            <li><a href={profil.instagram} {...luar} rel="me noopener noreferrer" aria-label="Akhdan on Instagram" className={kotak} style={{ background: "#FF0069" }}><SocialIcon name="instagram" color="#FFFFFF" /></a></li>
            <li><a href={profil.linkedin} {...luar} rel="me noopener noreferrer" aria-label="Akhdan on LinkedIn" className={kotak} style={{ background: "#0A66C2" }}><SocialIcon name="linkedin" color="#FFFFFF" /></a></li>
            <li><a href={profil.github} {...luar} rel="me noopener noreferrer" aria-label="Akhdan on GitHub" className={`${kotak} bg-white shadow-[inset_0_0_0_1.5px_#d9d2f7]`}><ToolLogo name="github" /></a></li>
          </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-sm text-mut">
          <span>© 2026 {profil.nama}</span>
          <a href={rintiskode} className="flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">rintiskode.id</a>
        </div>
        <PauseToggle />
      </div>
    </footer>
  );
}
