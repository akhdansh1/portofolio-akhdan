import { jalur, type Jalur } from "@/content/data";
import { SOCIAL_PATHS } from "./social-paths";

export const wrap = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
export const h2 = "m-0 text-[clamp(34px,5vw,56px)]";

export function Kode({ j, size = 34 }: { j: Jalur; size?: number }) {
  const x = jalur[j];
  return (
    <span className="kode" style={{ width: size, height: size, fontSize: size * 0.56, background: x.warna, color: x.teks }}>
      <span aria-hidden="true">{x.kode}</span>
      <span className="sr-only">Jalur {x.nama}</span>
    </span>
  );
}

export function Alat({ nama, logo }: { nama: string; logo?: string }) {
  return (
    <li className="logo-item flex items-center gap-2.5 font-semibold">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {logo && <img src={`/logos/${logo}.svg`} alt="" width={26} height={26} className="size-[26px] object-contain" />}
      <span className="pt-1">{nama}</span>
    </li>
  );
}

export function IkonSosmed({ name, size = 22 }: { name: keyof typeof SOCIAL_PATHS; size?: number }) {
  const i = SOCIAL_PATHS[name];
  return (
    <svg width={size} height={size} viewBox={i.viewBox} fill="currentColor" aria-hidden="true">
      <path d={i.d} />
    </svg>
  );
}

export function MarkRintiskode({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M40 94 L40 22" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
      <path d="M40 78 C40 52 84 64 84 40" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
      <circle cx="84" cy="32" r="18" fill="#3BE3FF" />
    </svg>
  );
}
