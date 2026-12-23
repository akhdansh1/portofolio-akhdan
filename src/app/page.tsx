import Image from "next/image";
import Link from "next/link";
import { Alat, IkonSosmed, Kode, MarkRintiskode, h2, wrap } from "@/components/dasar";
import { Jeda } from "@/components/jeda";
import { Peta } from "@/components/peta";
import { jalur, keahlian, komunitas, penghargaan, perjalanan, profil, proyek, rintiskode, sertifikat, type Proyek } from "@/content/data";

const lebar: Record<string, string> = {
  siagamagma: "lg:col-span-12",
  skytrack: "lg:col-span-5 lg:row-span-2",
  talentflow: "lg:col-span-7",
  "quiz-blast": "lg:col-span-7",
};

function Kartu({ p }: { p: Proyek }) {
  const utama = p.slug === "siagamagma";
  return (
    <article className={`kartu naik gelap relative flex flex-col overflow-hidden rounded-2xl text-white ${lebar[p.slug]} ${utama ? "lg:flex-row" : ""}`} style={{ background: p.latar }}>
      <div className={`flex flex-col gap-3 p-7 sm:p-9 ${utama ? "lg:w-[44%] lg:justify-center lg:p-12" : ""}`}>
        <span className="flex items-center gap-3 font-bold">
          <Kode j={p.jalur} />
          <span className="pt-1">{p.kategori}</span>
        </span>
        <h3 className={`m-0 ${utama ? "text-[clamp(38px,5vw,60px)]" : "text-[36px]"}`}>
          <Link href={`/proyek/${p.slug}`} className="after:absolute after:inset-0">{p.nama}</Link>
        </h3>
        <p className="m-0 max-w-[46ch]">{p.ringkas}</p>
        <span aria-hidden="true" className="mt-1 font-bold underline underline-offset-4">Lihat ceritanya</span>
      </div>
      {utama ? (
        <div className="flex h-[340px] flex-1 justify-center gap-4 overflow-hidden px-6 sm:h-[440px] sm:gap-6 lg:h-[540px]">
          {p.layar.slice(0, 3).map((l, i) => (
            <Image key={l.src} src={l.src} alt={l.alt} width={720} height={1561} sizes="260px" priority={i === 0} className={`h-auto w-[44%] max-w-[230px] self-start sm:w-[29%] rounded-[22px] border-4 border-ink ${["mt-12", "mt-0", "mt-24 hidden sm:block"][i]}`} />
          ))}
        </div>
      ) : p.bentuk === "hp" ? (
        <div className="flex max-h-[560px] flex-1 justify-center overflow-hidden px-6 pt-4 lg:max-h-none lg:pb-9">
          <Image src={p.layar[0].src} alt={p.layar[0].alt} width={720} height={1576} sizes="350px" className="h-auto w-[270px] self-start lg:w-[350px] rounded-[26px] border-4 border-ink" />
        </div>
      ) : (
        <div className="mt-auto h-[210px] overflow-hidden pl-7 sm:h-[300px] sm:pl-9">
          <Image src={p.layar[0].src} alt={p.layar[0].alt} width={1600} height={1000} sizes="(min-width:1024px) 660px, 95vw" className="h-auto w-full rounded-tl-xl" />
        </div>
      )}
    </article>
  );
}

function Daftar({ judul, items }: { judul: string; items: { nama: string; oleh: string; href?: string }[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="m-0 text-[26px]">{judul}</h3>
      <ul className="m-0 flex list-none flex-col gap-4 p-0">
        {items.map((s) => (
          <li key={s.nama} className="border-t-2 border-line pt-3">
            {s.href ? (
              <a href={s.href} className="font-bold underline decoration-line decoration-2 underline-offset-4 hover:decoration-ink">{s.nama}</a>
            ) : (
              <span className="font-bold">{s.nama}</span>
            )}
            <span className="block text-base text-sub">{s.oleh}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  const kontak = [
    profil.whatsapp && { nama: "WhatsApp", href: `https://wa.me/${profil.whatsapp}`, ikon: "whatsapp" as const },
    { nama: "LinkedIn", href: profil.linkedin, ikon: "linkedin" as const },
    { nama: "Instagram", href: profil.instagram, ikon: "instagram" as const },
  ].filter((x) => !!x);

  return (
    <>
      <section className="bg-sky">
        <div className={`${wrap} pt-14 pb-12 sm:pt-20`}>
          <h1 className="m-0 text-[clamp(46px,9.4vw,118px)] leading-[0.94]">{profil.nama}</h1>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-7">
            <p className="m-0 max-w-[34ch] text-[clamp(20px,2.2vw,27px)] leading-[1.4]">{profil.singkat}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#proyek" className="tombol bg-ink text-white">Lihat proyek</a>
              <a href="#kontak" className="tombol border-2 border-ink">Hubungi aku</a>
            </div>
          </div>
          <div className="mt-12 rounded-2xl bg-white p-5 sm:p-8">
            <Peta />
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 font-semibold" aria-label="Keterangan jalur">
                {Object.entries(jalur).map(([k, v]) => (
                  <li key={k} className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-2.5 w-7 rounded-full" style={{ background: v.warna }} />
                    <span className="pt-1">{v.nama}</span>
                  </li>
                ))}
              </ul>
              <Jeda />
            </div>
          </div>
        </div>
      </section>

      <section id="proyek" className={`${wrap} scroll-mt-4 py-20 sm:py-28`} aria-labelledby="t-proyek">
        <h2 id="t-proyek" className={h2}>Proyek</h2>
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {proyek.map((p) => <Kartu key={p.slug} p={p} />)}
        </div>
      </section>

      <section id="perjalanan" className="scroll-mt-0 bg-sky" aria-labelledby="t-perjalanan">
        <div className={`${wrap} grid grid-cols-1 gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.9fr]`}>
          <h2 id="t-perjalanan" className={`${h2} self-start lg:sticky lg:top-10`}>Perjalanan</h2>
          <ol className="m-0 list-none p-0">
            {perjalanan.map((s, i) => (
              <li key={s.peran + s.tempat} className="relative pb-10 pl-14 last:pb-0">
                {i < perjalanan.length - 1 && (
                  <span aria-hidden="true" className="absolute top-4 bottom-[-16px] left-[11px] flex w-2.5 overflow-hidden">
                    {s.jalur.length === 0 && <span className="flex-1 bg-[#8492b0]" />}
                    {s.jalur.map((j) => <span key={j} className="flex-1" style={{ background: jalur[j].warna }} />)}
                  </span>
                )}
                <span aria-hidden="true" className="absolute top-1 left-0.5 size-7 rounded-full border-[6px] border-ink bg-white" />
                <span className="font-semibold text-sub">{s.waktu}</span>
                <h3 className="m-0 mt-1 text-[26px]">{s.peran}</h3>
                <p className="m-0 mt-1 font-bold">{s.tempat}</p>
                <p className="m-0 mt-1.5 max-w-[58ch] text-sub">{s.isi}</p>
                <span className="mt-3 flex gap-1.5">{s.jalur.map((j) => <Kode key={j} j={j} size={26} />)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="keahlian" className={`${wrap} scroll-mt-0 py-20 sm:py-28`} aria-labelledby="t-keahlian">
        <h2 id="t-keahlian" className={h2}>Keahlian</h2>
        <div className="mt-10 flex flex-col">
          {keahlian.map((k) => (
            <div key={k.jalur} className="grid gap-4 border-t-[6px] py-7 sm:grid-cols-[210px_1fr]" style={{ borderColor: jalur[k.jalur].warna }}>
              <h3 className="m-0 flex items-center gap-3 self-start text-[26px]"><Kode j={k.jalur} /><span aria-hidden="true" className="pt-1">{jalur[k.jalur].nama}</span></h3>
              <ul className="m-0 flex list-none flex-wrap gap-x-8 gap-y-4 p-0">
                {k.items.map((t) => <Alat key={t.nama} {...t} />)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-9">
          <Daftar judul="Sertifikat" items={sertifikat} />
          <Daftar judul="Penghargaan" items={penghargaan} />
          <Daftar judul="Komunitas" items={komunitas} />
        </div>
      </section>

      <section className="gelap bg-vio text-white" aria-labelledby="t-rk">
        <div className={`${wrap} grid items-center gap-8 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr]`}>
          <div>
            <span className="flex items-center gap-2 text-2xl font-extrabold"><MarkRintiskode /><span className="pt-1">rintiskode</span></span>
            <h2 id="t-rk" className={`${h2} mt-5`}>Mau belajar atau bikin aplikasi bareng?</h2>
            <p className="m-0 mt-4 max-w-[52ch] text-xl">Rintiskode itu tempatku buka kelas coding dan AI, sekaligus ngerjain website dan aplikasi buat klien.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href={`${rintiskode}/kelas`} className="tombol justify-center bg-white text-ink">Lihat kelas</a>
            <a href={`${rintiskode}/jasa`} className="tombol justify-center bg-ink text-white">Diskusiin proyek</a>
          </div>
        </div>
      </section>

      <section id="kontak" className="gelap bg-ink text-white" aria-labelledby="t-kontak">
        <div className={`${wrap} py-20 sm:py-28`}>
          <h2 id="t-kontak" className={h2}>Ayo ngobrol.</h2>
          <p className="m-0 mt-4 max-w-[48ch] text-xl">Ada lowongan, proyek, atau butuh pemateri? Kabari aku lewat sini.</p>
          <ul className="m-0 mt-9 flex list-none flex-wrap gap-3 p-0">
            {profil.email && <li><a href={`mailto:${profil.email}`} className="tombol bg-white text-ink">Kirim email</a></li>}
            {kontak.map((k) => (
              <li key={k.nama}><a href={k.href} className="tombol border-2 border-white"><span className="-mt-1"><IkonSosmed name={k.ikon} /></span>{k.nama}</a></li>
            ))}
            <li>
              <a href={profil.github} className="tombol border-2 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logos/github.svg" alt="" width={22} height={22} className="-mt-1 brightness-0 invert" />GitHub
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
