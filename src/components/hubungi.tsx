"use client";

import { Copy, Download, X } from "lucide-react";
import { useId, useRef } from "react";
import { cv, profil } from "@/content/data";
import { MailIcon, SocialIcon, ToolLogo } from "./icons";
import { Maskot } from "./maskot";
import { WadahKabar, kabari } from "./popup";

const luar = { target: "_blank", rel: "noopener noreferrer" };
const baris = "tekan flex min-h-14 flex-1 items-center gap-3 rounded-2xl px-5 text-[17px] font-bold";

type Tombol = { className?: string; children: React.ReactNode };

/** Tautan yang membuka pop-up. Tanpa JavaScript, tautannya tetap jalan ke `href`. */
function TombolPopUp({ href, judul, className = "", children, isi }: Tombol & { href: string; judul: string; isi: React.ReactNode }) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <a href={href} aria-haspopup="dialog" className={className} onClick={(e) => { e.preventDefault(); dialog.current?.showModal(); }}>
        {children}
      </a>
      <dialog ref={dialog} aria-labelledby={id} className="promo" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <div className="promo-isi">
          <div className="relative flex items-end justify-between gap-3 overflow-hidden bg-vio px-6 pt-6 text-white sm:px-8">
            <h2 id={id} className="font-display m-0 max-w-[270px] pt-6 pb-7 text-[clamp(30px,8vw,40px)] leading-[1.02] font-extrabold">{judul}</h2>
            <Maskot suasana="dadah" ukuran="kecil" className="mr-8 w-[112px] sm:w-[136px]" />
            <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-xl bg-ink text-white">
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <div className="flex flex-col gap-3 p-6 sm:p-8">
            {isi}
            <WadahKabar />
          </div>
        </div>
      </dialog>
    </>
  );
}

/** Pop-up pilihan bahasa CV. Sekali klik, PDF-nya langsung terunduh. */
export function UnduhCV(props: Tombol) {
  return (
    <TombolPopUp {...props} href={cv[0].href} judul="Download my CV." isi={
      <>
        <p className="m-0 mb-1 text-[17px] leading-relaxed text-mut">Pick a language and the PDF downloads right away.</p>
        {cv.map((c, i) => (
          <a key={c.kode} href={c.href} download onClick={() => kabari("Download started.")} className={`${baris} ${i ? "bg-lil2" : "bg-cy text-ink"}`}>
            <Download size={22} aria-hidden="true" />
            <span lang={c.kode === "ID" ? "id" : undefined}>{c.bahasa}</span>
            <span className="ml-auto text-[15px] font-semibold">PDF</span>
          </a>
        ))}
      </>
    } />
  );
}

/** Pop-up kontak. */
export function Hubungi(props: Tombol) {
  const salin = async () => {
    try {
      await navigator.clipboard.writeText(profil.email);
      kabari("Email address copied.");
    } catch {
      kabari(`Couldn't copy it. The address is ${profil.email}`, false);
    }
  };
  return (
    <TombolPopUp {...props} href="#contact" judul="Let’s talk." isi={
      <>
        <p className="m-0 mb-1 text-[17px] leading-relaxed text-mut">Hiring, a project, or a training session. Pick whichever is easiest for you.</p>
        {profil.whatsapp && (
          <a href={`https://wa.me/${profil.whatsapp}`} {...luar} className={`${baris} bg-cy text-ink`}><SocialIcon name="whatsapp" size={22} />Message on WhatsApp</a>
        )}
        {profil.email && (
          <div className="flex gap-2">
            <a href={`mailto:${profil.email}`} className={`${baris} ${profil.whatsapp ? "bg-lil2" : "bg-cy text-ink"}`}><MailIcon size={22} />Send an email</a>
            <button type="button" onClick={salin} aria-label="Copy email address" title="Copy email address" className="tekan flex size-14 shrink-0 cursor-pointer items-center justify-center rounded-2xl bg-lil2"><Copy size={22} aria-hidden="true" /></button>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <a href={profil.linkedin} {...luar} className={`${baris} bg-lil2`}><SocialIcon name="linkedin" size={22} />LinkedIn</a>
          <a href={profil.github} {...luar} className={`${baris} bg-lil2`}><span className="flex rounded-lg bg-white p-1"><ToolLogo name="github" size={20} /></span>GitHub</a>
        </div>
      </>
    } />
  );
}
