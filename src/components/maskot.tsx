"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export type Suasana = "biasa" | "tutup" | "intip" | "senang" | "sedih" | "mikir" | "dadah";

/** Mata maskot mengikuti kursor, atau titik tertentu kalau `lirik` diisi. */
function useLirik(ref: RefObject<Element | null>, lirik?: { x: number; y: number }) {
  const x = lirik?.x;
  const y = lirik?.y;
  useEffect(() => {
    const el = ref.current as HTMLElement | SVGElement | null;
    if (!el) return;
    const set = (a: number, b: number) => {
      el.style.setProperty("--px", String(a));
      el.style.setProperty("--py", String(b));
    };
    if (x !== undefined && y !== undefined) return set(x, y);
    const ikut = (e: PointerEvent) => {
      const k = el.getBoundingClientRect();
      if (k.bottom < -200 || k.top > innerHeight + 200) return;
      set(Math.max(-1, Math.min(1, (e.clientX - k.left - k.width / 2) / 320)), Math.max(-1, Math.min(1, (e.clientY - k.top - k.height * 0.3) / 260)));
    };
    window.addEventListener("pointermove", ikut, { passive: true });
    return () => window.removeEventListener("pointermove", ikut);
  }, [ref, x, y]);
}

const w = { kepala: "#3BE3FF", tangan: "#12A8CC", jari: "#0B6E87" };

function Badan({ alat }: { alat?: Alat }) {
  return (
    <g className="mk-badan">
      <circle cx={200} cy={120} r={82} fill={w.kepala} />
      <ellipse cx={150} cy={150} rx={13} ry={8} fill="#FF9BB0" />
      <ellipse cx={250} cy={150} rx={13} ry={8} fill="#FF9BB0" />
      <g className="mk-mata">
        {[172, 228].map((cx) => (
          <g key={cx} className="mk-kedip">
            <circle cx={cx} cy={112} r={21} fill="#fff" />
            <circle cx={cx} cy={112} r={11} fill="#15112E" className="mk-bola" />
            <circle cx={cx + 4} cy={107} r={3.5} fill="#fff" className="mk-bola" />
          </g>
        ))}
      </g>
      <g className="mk-merem" fill="none" stroke="#15112E" strokeWidth={7} strokeLinecap="round">
        <path d="M153 116 Q172 96 191 116" />
        <path d="M209 116 Q228 96 247 116" />
      </g>
      <path className="mk-senyum" d="M178 152 Q200 172 222 152" fill="none" stroke="#15112E" strokeWidth={7} strokeLinecap="round" />
      <path className="mk-tawa" d="M172 148 Q200 192 228 148 Z" fill="#15112E" stroke="#15112E" strokeWidth={6} strokeLinejoin="round" />
      <path className="mk-cemberut" d="M182 164 Q200 146 218 164" fill="none" stroke="#15112E" strokeWidth={7} strokeLinecap="round" />
      {alat && <Bawaan alat={alat} />}
      {["mk-kiri", "mk-kanan"].map((sisi, n) => (
        <g key={sisi} className={`mk-tangan ${sisi}`} strokeLinecap="round">
          <circle cx={118 + n * 164} cy={196} r={28} fill={w.tangan} stroke={w.kepala} strokeWidth={5} />
          <path d={`M${108 + n * 164} 186 v13 M${118 + n * 164} 182 v17 M${128 + n * 164} 186 v13`} stroke={w.jari} strokeWidth={5} />
        </g>
      ))}
    </g>
  );
}

const TINTA = "#15112E";
const KUNING = "#FFC93C";
export type Alat = "buku" | "laptop" | "pensil" | "papan" | "kalkulator" | "kamera" | "koran" | "kaca" | "headphone" | "toga" | "gembok" | "kunci" | "kacamata" | "topi";
// Yang dipegang dua tangan di depan badan. Sisanya dipakai di kepala.
const DIPEGANG: Alat[] = ["buku", "laptop", "pensil", "papan", "kalkulator", "kamera", "koran", "gembok", "kunci"];

function Bawaan({ alat }: { alat: Alat }) {
  switch (alat) {
    case "buku":
      return (
        <g strokeLinejoin="round">
          <path d="M200 222 Q158 200 114 210 V272 Q158 262 200 282 Q242 262 286 272 V210 Q242 200 200 222Z" fill={KUNING} stroke={KUNING} strokeWidth={8} />
          <path d="M200 220 Q160 200 122 208 V262 Q160 254 200 272 Q240 254 278 262 V208 Q240 200 200 220Z" fill="#fff" />
          <path d="M200 222 V270 M150 224 Q168 224 182 231 M150 240 Q168 240 182 247 M250 224 Q232 224 218 231 M250 240 Q232 240 218 247" fill="none" stroke="#8A82B5" strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    case "laptop":
      return (
        <g>
          <rect x={126} y={202} width={148} height={64} rx={12} fill={TINTA} stroke="#CFC7F2" strokeWidth={5} />
          <path d="M182 220 L166 234 L182 248 M218 220 L234 234 L218 248" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          <rect x={108} y={262} width={184} height={12} rx={6} fill="#CFC7F2" />
        </g>
      );
    case "pensil":
      return (
        <g>
          <rect x={138} y={204} width={124} height={90} rx={12} fill="#fff" />
          <rect x={176} y={196} width={48} height={18} rx={8} fill={TINTA} />
          <path d="M158 234 l7 7 12 -13 M158 260 l7 7 12 -13" fill="none" stroke="#6E4BFF" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M194 238 h34 M194 264 h22" stroke="#8A82B5" strokeWidth={6} strokeLinecap="round" />
          <g transform="rotate(32 270 230)">
            <path d="M262 176 h16 v64 l-8 18 -8 -18z" fill={KUNING} />
            <path d="M262 176 h16 v12 h-16z" fill="#FF9BB0" />
            <path d="M266 249 h8 l-4 9z" fill={TINTA} />
          </g>
        </g>
      );
    case "papan":
      return (
        <g>
          <rect x={122} y={204} width={156} height={62} rx={14} fill={KUNING} />
          <path d="M152 236 l12 12 22 -24" fill="none" stroke={TINTA} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M204 226 h48 M204 246 h30" stroke={TINTA} strokeWidth={7} strokeLinecap="round" />
        </g>
      );
    case "kalkulator":
      return (
        <g>
          <rect x={148} y={200} width={104} height={92} rx={14} fill={TINTA} />
          <rect x={160} y={211} width={80} height={20} rx={6} fill="#3BE3FF" />
          {[170, 200, 230].map((x) => [246, 268].map((y) => <rect key={`${x}${y}`} x={x - 9} y={y - 7} width={18} height={14} rx={5} fill={x === 230 ? KUNING : "#fff"} />))}
        </g>
      );
    case "kamera":
      return (
        <g>
          <rect x={172} y={198} width={56} height={22} rx={8} fill={TINTA} />
          <rect x={128} y={208} width={144} height={70} rx={16} fill={TINTA} />
          <circle cx={200} cy={243} r={25} fill="#fff" />
          <circle cx={200} cy={243} r={16} fill="#6E4BFF" />
          <circle cx={206} cy={237} r={5} fill="#fff" />
          <circle cx={250} cy={224} r={6} fill={KUNING} />
        </g>
      );
    case "koran":
      return (
        <g>
          <rect x={132} y={202} width={136} height={84} rx={10} fill="#fff" />
          <path d="M150 218 h76" stroke={TINTA} strokeWidth={9} strokeLinecap="round" />
          <rect x={150} y={232} width={38} height={34} rx={6} fill={KUNING} />
          <path d="M202 238 h44 M202 252 h44 M202 266 h26" stroke="#8A82B5" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case "gembok":
      return (
        <g>
          <path d="M176 226 v-12 a24 24 0 0 1 48 0 v12" fill="none" stroke={TINTA} strokeWidth={11} />
          <rect x={152} y={222} width={96} height={64} rx={16} fill={KUNING} />
          <path d="M200 246 v16" stroke={TINTA} strokeWidth={11} strokeLinecap="round" />
        </g>
      );
    case "kunci":
      return (
        <g transform="rotate(-18 200 240)">
          <path d="M150 240 h104" stroke="#CFC7F2" strokeWidth={20} strokeLinecap="round" />
          <circle cx={146} cy={240} r={25} fill="#CFC7F2" />
          <path d="M120 240 h28" stroke="#6E4BFF" strokeWidth={16} strokeLinecap="round" />
          <circle cx={256} cy={240} r={21} fill="#CFC7F2" />
          <circle cx={256} cy={240} r={8} fill="#6E4BFF" />
        </g>
      );
    case "kaca":
      return (
        <g>
          <path d="M252 142 L286 190" stroke={KUNING} strokeWidth={15} strokeLinecap="round" />
          <circle cx={228} cy={112} r={35} fill="#fff" fillOpacity={0.35} stroke={TINTA} strokeWidth={9} />
        </g>
      );
    case "headphone":
      return (
        <g>
          <path d="M112 122 A88 88 0 0 1 288 122" fill="none" stroke={TINTA} strokeWidth={13} strokeLinecap="round" />
          <rect x={98} y={98} width={30} height={54} rx={14} fill={KUNING} stroke={TINTA} strokeWidth={6} />
          <rect x={272} y={98} width={30} height={54} rx={14} fill={KUNING} stroke={TINTA} strokeWidth={6} />
        </g>
      );
    case "toga":
      return (
        <g>
          <path d="M146 48 V74 Q200 98 254 74 V48Z" fill="#4527C4" />
          <path d="M200 4 L298 38 L200 72 L102 38Z" fill="#6E4BFF" stroke="#6E4BFF" strokeWidth={6} strokeLinejoin="round" />
          <path d="M200 38 L280 46 V82" fill="none" stroke={KUNING} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={280} cy={88} r={8} fill={KUNING} />
        </g>
      );
    case "kacamata":
      return (
        <g fill="none" stroke={TINTA} strokeWidth={8}>
          <circle cx={170} cy={112} r={27} />
          <circle cx={230} cy={112} r={27} />
          <path d="M197 108 q3 -4 6 0 M143 108 L121 100 M257 108 L279 100" strokeLinecap="round" />
        </g>
      );
    case "topi":
      return (
        <g>
          <path d="M120 88 A82 74 0 0 1 280 88Z" fill="#FF5C5C" />
          <path d="M196 80 H300 Q318 82 316 94 H196Z" fill="#C93434" />
          <circle cx={200} cy={15} r={8} fill="#C93434" />
        </g>
      );
  }
}

const KOTAK = "64 -8 272 288";

/** Kepala maskot kecil di samping nama. */
export function KepalaMaskot({ size = 36 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="112 32 176 176" width={size} height={size} className="mk mk-diam shrink-0" data-suasana="biasa">
      <Badan />
    </svg>
  );
}

/**
 * Maskot untuk kepala halaman. Matanya mengikuti kursor, dan kalau ditekan dia lompat sambil ganti ucapan.
 * Cuma hiasan: jangan menaruh informasi penting yang nggak ada di tempat lain.
 */
export function Maskot({ alat, ucapan = [], suasana = "biasa", ukuran = "besar", className = "" }: { alat?: Alat; ucapan?: string[]; suasana?: Suasana; ukuran?: "besar" | "kecil"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [senang, setSenang] = useState(false);
  useLirik(ref);
  useEffect(() => {
    if (!senang) return;
    const t = setTimeout(() => setSenang(false), 1500);
    return () => clearTimeout(t);
  }, [senang, n]);
  const pegang = alat && DIPEGANG.includes(alat);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-maskot=""
      onClick={() => {
        setN(n + 1);
        setSenang(true);
      }}
      className={`mk flex cursor-pointer select-none ${ukuran === "besar" ? "items-center gap-4 lg:flex-col lg:gap-5" : ""} ${className}`}
    >
      {ucapan.length > 0 && (
        <p key={n} className="mk-ucapan mk-samping font-display relative z-10 m-0 max-w-[230px] flex-1 rounded-[20px] bg-white px-5 py-3 text-lg leading-snug font-extrabold text-ink lg:flex-none lg:text-center">
          {ucapan[n % ucapan.length]}
        </p>
      )}
      <svg viewBox={KOTAK} className={`mk-muncul block shrink-0 ${ukuran === "besar" ? "h-[150px] w-auto lg:h-[260px]" : "h-auto w-full"}`} data-suasana={senang ? "senang" : suasana} data-pegang={pegang || undefined}>
        <path d="M200 290 V180" stroke="#fff" strokeWidth={20} />
        <Badan alat={alat} />
      </svg>
    </div>
  );
}

/** Kepala maskot yang mengintip dari balik tepi atas sebuah kotak. Kotaknya harus `relative`. */
export function MaskotNongol({ alat, className = "right-6", tinggi = 74 }: { alat?: Alat; className?: string; tinggi?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const [senang, setSenang] = useState(0);
  useLirik(ref);
  useEffect(() => {
    if (!senang) return;
    const t = setTimeout(() => setSenang(0), 1500);
    return () => clearTimeout(t);
  }, [senang]);
  return (
    <span aria-hidden="true" data-maskot="" onClick={() => setSenang(senang + 1)} className={`absolute bottom-full z-[1] block cursor-pointer overflow-hidden ${className}`} style={{ height: tinggi }}>
      <svg ref={ref} viewBox={alat === "toga" || alat === "topi" ? "90 -4 220 180" : "90 26 220 150"} className="mk mk-nongol block h-full w-auto" data-suasana={senang ? "senang" : "biasa"}>
        <Badan alat={alat} />
      </svg>
    </span>
  );
}
