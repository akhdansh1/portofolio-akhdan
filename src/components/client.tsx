"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { flushSync } from "react-dom";

/** Memunculkan elemen .rv saat masuk layar. Tanpa JS, semua tetap tampil. */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("rv-ready");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll<HTMLElement>(".rv:not(.is-in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

// Status jeda dipakai bersama oleh beberapa tombol.
let paused = false;
const pendengar = new Set<() => void>();
const langganan = (f: () => void) => {
  pendengar.add(f);
  return () => void pendengar.delete(f);
};
function setPaused(v: boolean) {
  paused = v;
  document.documentElement.toggleAttribute("data-paused", v);
  pendengar.forEach((f) => f());
}

/** Tombol buat menjeda semua animasi di halaman (WCAG 2.2.2). */
export function PauseToggle({ ringkas = false }: { ringkas?: boolean }) {
  const on = useSyncExternalStore(langganan, () => paused, () => false);
  const teks = on ? "Resume animations" : "Pause all animations";
  return (
    <label className={`pausebtn ${ringkas ? "kecil" : ""}`}>
      <input type="checkbox" checked={on} onChange={(e) => setPaused(e.target.checked)} />
      <span className="pb-ico" aria-hidden="true" />
      <span className={ringkas ? "sr-only" : ""}>{teks}</span>
    </label>
  );
}

type Tayang = { slug: string; nama: string; kategori: string; status: string; src: string; alt: string; tinggi: number };

/** HP besar di halaman depan. Berganti sendiri, bisa dipilih lewat tab, atau digeser. */
export function PanggungHP({ items }: { items: Tayang[] }) {
  const [on, setOn] = useState(0);
  const panggung = useRef<HTMLDivElement>(null);
  const mulai = useRef<number | null>(null);
  const n = items.length;
  const geser = (d: number) => setOn((x) => (x + d + n) % n);
  const kini = items[on];

  return (
    <div className="flex flex-col items-center">
      <div
        ref={panggung}
        className="panggung"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !panggung.current) return;
          const r = panggung.current.getBoundingClientRect();
          panggung.current.style.setProperty("--mx", String((e.clientX - r.left) / r.width - 0.5));
          panggung.current.style.setProperty("--my", String((e.clientY - r.top) / r.height - 0.5));
        }}
        onPointerLeave={() => {
          panggung.current?.style.setProperty("--mx", "0");
          panggung.current?.style.setProperty("--my", "0");
        }}
        onTouchStart={(e) => (mulai.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (mulai.current === null) return;
          const d = e.changedTouches[0].clientX - mulai.current;
          mulai.current = null;
          if (Math.abs(d) > 40) geser(d < 0 ? 1 : -1);
        }}
      >
        {items.map((it, i) => {
          const pos = i === on ? "tengah" : i === (on + 1) % n ? "kanan" : "kiri";
          return (
            <Link key={it.slug} href={`/projects/${it.slug}`} data-pos={pos} className="hp3d" tabIndex={i === on ? 0 : -1} aria-hidden={i !== on} draggable={false}
              onClick={(e) => {
                if (i !== on) {
                  e.preventDefault();
                  setOn(i);
                }
              }}>
              <Image src={it.src} alt={it.alt} width={720} height={it.tinggi} sizes="300px" priority={i === 0} loading={i === 0 ? undefined : "eager"} draggable={false} />
            </Link>
          );
        })}
        <span key={kini.slug} className="statuspill" aria-hidden="true">
          <span className="sinyal"><i /><i /><i /></span>
          {kini.status}
        </span>
      </div>
      <div className="mt-6 flex w-full max-w-[440px] items-stretch gap-2">
        {items.map((it, i) => (
          <button key={it.slug} type="button" aria-pressed={i === on} onClick={() => setOn(i)} className="tabhp">
            {it.nama}
            <span className="garis" aria-hidden="true">
              {i === on && <span key={on} className="isi" onAnimationEnd={() => geser(1)} />}
            </span>
          </button>
        ))}
        <PauseToggle ringkas />
      </div>
    </div>
  );
}

type Baris = { slug: string; nama: string; kategori: string; waktu?: string; ringkas: string; latar: string; hp: boolean; jendela?: boolean; src?: string; logos: string[] };

/** Proyek lain dalam bentuk baris ringkas, bisa disaring. */
export function DaftarProyek({ items }: { items: Baris[] }) {
  const [saring, setSaring] = useState("All");
  const jenis = (b: Baris) => (b.kategori.startsWith("Web") ? "Web" : "Mobile");
  const tampil = items.filter((b) => saring === "All" || jenis(b) === saring);

  function pilih(v: string) {
    const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches || paused;
    if (!document.startViewTransition || tenang) return setSaring(v);
    document.startViewTransition(() => flushSync(() => setSaring(v)));
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display m-0 text-[clamp(28px,3.6vw,42px)] leading-tight font-extrabold">More projects</h3>
        <div role="group" aria-label="Filter projects" className="flex gap-2">
          {["All", "Mobile", "Web"].map((v) => (
            <button key={v} type="button" aria-pressed={saring === v} onClick={() => pilih(v)} className="saring">
              {v}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{tampil.length} projects shown</p>
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:gap-4 lg:grid-cols-2">
        {tampil.map((b) => (
          <li key={b.slug} style={{ viewTransitionName: `p-${b.slug}` } as CSSProperties}>
            <Link href={`/projects/${b.slug}`} className="barisp group">
              <span className="thumb" style={{ background: b.latar }} aria-hidden="true">
                {b.src ? (
                  <Image src={b.src} alt="" width={b.hp ? 720 : 1600} height={b.hp ? 1561 : 1000} sizes={b.jendela ? "320px" : "160px"} className={b.jendela ? "mt-4 ml-4 h-auto w-[270px] max-w-none shrink-0 self-start rounded-tl-lg border-2 border-r-0 border-ink" : b.hp ? "mt-3 h-auto w-[62%] self-start rounded-t-lg border-2 border-b-0 border-ink" : "h-full w-full object-cover"} />
                ) : (
                  <span className={`grid gap-1.5 ${b.logos.length > 1 ? "grid-cols-2" : ""}`}>
                    {b.logos.slice(0, 4).map((l) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <span key={l} className="flex size-8 items-center justify-center rounded-lg bg-white sm:size-10"><img src={`/logos/${l}.svg`} alt="" className="size-[58%] object-contain" /></span>
                    ))}
                  </span>
                )}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                <span className="text-sm font-semibold text-mutd">{b.kategori}{b.waktu ? `, ${b.waktu}` : ""}</span>
                <span role="heading" aria-level={4} className="font-display text-[22px] leading-tight font-extrabold sm:text-[26px]">{b.nama}</span>
                <span className="text-[15px] leading-normal text-mutd">{b.ringkas}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const IKON = {
  projects: "M4 5h7v7H4zM13 5h7v4h-7zM13 11h7v8h-7zM4 14h7v5H4z",
  experience: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  stack: "M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4",
  contact: "M4 6h16v12H4zM4 7l8 6 8-6",
};

/** Navigasi bawah ala aplikasi, khusus layar kecil. */
export function NavBawah() {
  const pathname = usePathname();
  const [aktif, setAktif] = useState("");
  useEffect(() => {
    if (pathname !== "/") return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAktif(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ["atas", "about", "certificates", ...Object.keys(IKON)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);
  const kini = pathname.startsWith("/projects/") ? "projects" : aktif;
  return (
    <nav aria-label="Bottom navigation" className="navbawah">
      {(Object.keys(IKON) as (keyof typeof IKON)[]).map((id) => (
        <Link key={id} href={`/#${id}`} aria-current={kini === id ? "true" : undefined}>
          <span className="pil"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={IKON[id]} /></svg></span>
          {id[0].toUpperCase() + id.slice(1)}
        </Link>
      ))}
    </nav>
  );
}
