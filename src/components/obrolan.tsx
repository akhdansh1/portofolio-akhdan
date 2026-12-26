"use client";

import { ArrowRight, SendHorizontal, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export type Pesan = { dari: "user" | "ai"; teks: string };

export type Balasan = { teks?: string; tautan?: { href: string; judul: string }[]; ai?: boolean; message?: string };
type Baris = Pesan & { id: number; tautan?: Balasan["tautan"]; gagal?: boolean };

/** Kepala maskot, dipakai sebagai wajah asisten. */
export function WajahAsisten({ size = 40, mikir = false }: { size?: number; mikir?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" className={`shrink-0 ${mikir ? "ob-mikir" : ""}`}>
      <circle cx={32} cy={32} r={30} fill="#3BE3FF" />
      <g className="ob-mata" fill="#15112E">
        <circle cx={22} cy={29} r={4.5} />
        <circle cx={42} cy={29} r={4.5} />
      </g>
      <path d="M22 41 Q32 50 42 41" fill="none" stroke="#15112E" strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
}

/** Teks dari AI selalu ditampilkan sebagai teks, nggak pernah sebagai HTML. */
export function TeksAi({ teks }: { teks: string }) {
  return teks.split(/```/).map((b, i) => {
    if (i % 2) {
      return (
        <pre key={i} tabIndex={0} className="m-0 overflow-x-auto rounded-2xl bg-ink p-4 text-sm leading-relaxed text-white">
          <code>{b.replace(/^[a-z]*\n/i, "").trimEnd()}</code>
        </pre>
      );
    }
    return b
      .trim()
      .split(/\n+/)
      .filter(Boolean)
      .map((baris, j) => {
        const butir = baris.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/);
        return (
          <p key={`${i}-${j}`} className={`m-0 wrap-anywhere ${butir ? "relative pl-5 before:absolute before:top-[0.6em] before:left-0.5 before:size-2 before:rounded-full before:bg-vio" : ""}`}>
            {(butir ? butir[1] : baris.replace(/^#+\s*/, "")).split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((x, k) =>
              x.startsWith("**") && x.length > 4 ? (
                <strong key={k}>{x.slice(2, -2)}</strong>
              ) : x.startsWith("`") && x.length > 2 ? (
                <code key={k} className="rounded-md bg-lil2 px-1.5 py-0.5 text-[0.9em]">
                  {x.slice(1, -1)}
                </code>
              ) : (
                x
              ),
            )}
          </p>
        );
      });
  });
}

/** Isi obrolan dan kolom ketiknya. Percakapan cuma ada di halaman ini dan hilang saat dimuat ulang. */
export function Obrolan({
  sapaan,
  saran,
  kirim,
  maks,
  label,
  catatan,
  bawah,
  pindah,
  className = "",
}: {
  sapaan: string;
  saran: string[];
  kirim: (pesan: Pesan[]) => Promise<Balasan>;
  maks: number;
  label: string;
  catatan: string;
  bawah?: React.ReactNode;
  /** Dipanggil saat tautan jawaban ditekan. */
  pindah?: () => void;
  className?: string;
}) {
  const id = useId();
  const [baris, setBaris] = useState<Baris[]>([]);
  const [ketik, setKetik] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const layar = useRef<HTMLDivElement>(null);
  const kolom = useRef<HTMLTextAreaElement>(null);
  const nomor = useRef(0);

  useEffect(() => {
    const el = layar.current;
    if (el && baris.length) el.scrollTo({ top: el.scrollHeight, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [baris, sibuk]);

  const tanyakan = async (teks: string) => {
    const t = teks.trim().slice(0, maks);
    if (!t || sibuk) return;
    const baru: Baris[] = [...baris, { id: ++nomor.current, dari: "user", teks: t }];
    setBaris(baru);
    setKetik("");
    setSibuk(true);
    let r: Balasan;
    try {
      r = await kirim(baru.filter((b) => !b.gagal).map(({ dari, teks }) => ({ dari, teks })));
    } catch {
      r = { message: "The connection failed. Please send it again." };
    }
    setBaris([...baru, { id: ++nomor.current, dari: "ai", teks: r.teks || r.message || "No answer yet. Try asking in different words.", tautan: r.tautan, gagal: !r.teks }]);
    setSibuk(false);
    kolom.current?.focus({ preventScroll: true });
  };

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <div ref={layar} tabIndex={0} role="log" aria-label={label} className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <WajahAsisten size={36} />
          <p className="m-0 rounded-[20px] rounded-tl-md bg-lil px-4 py-3 leading-relaxed">{sapaan}</p>
        </div>
        {baris.length === 0 && (
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0 pl-12" aria-label="Example questions">
            {saran.map((s, i) => (
              <li key={s} style={{ "--i": i } as React.CSSProperties} className="ob-masuk">
                <button type="button" onClick={() => tanyakan(s)} className="min-h-11 cursor-pointer rounded-2xl border-2 border-[#8A82B5] bg-white px-4 py-2 text-left leading-snug font-semibold hover:border-vio hover:bg-lil">
                  {s}
                </button>
              </li>
            ))}
          </ul>
        )}
        {baris.map((b) =>
          b.dari === "user" ? (
            <p key={b.id} className="ob-masuk m-0 ml-10 self-end rounded-[20px] rounded-br-md bg-vio px-4 py-3 leading-relaxed whitespace-pre-line text-white wrap-anywhere">
              <span className="sr-only">You: </span>
              {b.teks}
            </p>
          ) : (
            <div key={b.id} className="ob-masuk flex items-start gap-3">
              <WajahAsisten size={36} />
              <div className="flex min-w-0 flex-1 flex-col items-start gap-2.5">
                <div className={`flex max-w-full min-w-0 flex-col gap-2.5 rounded-[20px] rounded-tl-md px-4 py-3 leading-relaxed ${b.gagal ? "bg-[#FFF3D1]" : "bg-lil"}`}>
                  <span className="sr-only">Assistant: </span>
                  <TeksAi teks={b.teks} />
                </div>
                {b.tautan?.map((t) => (
                  <Link key={t.href} href={t.href} onClick={pindah} className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-ink px-4 py-2 leading-snug font-bold text-white">
                    {t.judul} <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          ),
        )}
        {sibuk && (
          <div className="flex items-center gap-3">
            <WajahAsisten size={36} mikir />
            <span className="ob-titik rounded-[20px] rounded-tl-md bg-lil px-4 py-4">
              <i /> <i /> <i />
              <span className="sr-only">Typing an answer</span>
            </span>
          </div>
        )}
      </div>
      <form
        className="flex flex-col gap-2 border-t-2 border-line p-3 sm:p-4"
        onSubmit={(e) => {
          e.preventDefault();
          void tanyakan(ketik);
        }}
      >
        <div className="flex items-end gap-2">
          <label htmlFor={id} className="sr-only">
            Type your question
          </label>
          <textarea
            id={id}
            ref={kolom}
            rows={1}
            value={ketik}
            maxLength={maks}
            placeholder="Type your question"
            aria-describedby={`${id}-c`}
            onChange={(e) => setKetik(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
              e.preventDefault();
              void tanyakan(ketik);
            }}
            className="field-sizing-content max-h-36 min-h-12 min-w-0 flex-1 resize-none rounded-2xl border-2 border-[#8A82B5] bg-white px-4 py-2.5 text-base leading-relaxed"
          />
          <button type="submit" disabled={sibuk || !ketik.trim()} aria-label="Send question" className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-2xl bg-vio text-white disabled:cursor-default disabled:bg-[#6B648F]">
            <SendHorizontal size={22} aria-hidden="true" />
          </button>
        </div>
        <p id={`${id}-c`} className="m-0 flex items-start gap-1.5 text-sm leading-snug text-mut">
          <Sparkles size={15} aria-hidden="true" className="mt-0.5 shrink-0" /> {catatan}
        </p>
        {bawah}
      </form>
    </div>
  );
}
