"use client";

import { BadgeCheck, CircleAlert, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { bunyikan } from "@/lib/bunyi";

type Kabar = { id: number; pesan: string; ok: boolean };
type Wadah = { terbuka: () => boolean; tampil: (pesan: string, ok: boolean) => void };
// Tiap pop-up punya wadah sendiri. Kabar tampil di pop-up yang sedang terbuka.
const semuaWadah = new Set<Wadah>();

/** Pop-up kecil berisi hasil sebuah aksi. */
export const kabari = (pesan: string, ok = true) => [...semuaWadah].find((w) => w.terbuka())?.tampil(pesan, ok);

export function WadahKabar() {
  const [kabar, setKabar] = useState<Kabar[]>([]);
  const nomor = useRef(0);
  const el = useRef<HTMLDivElement>(null);
  const tutup = (id: number) => setKabar((k) => k.filter((x) => x.id !== id));

  useEffect(() => {
    const wadah: Wadah = { terbuka: () => !!el.current?.closest("dialog")?.open, tampil: (pesan, ok) => {
      bunyikan(ok ? "sukses" : "gagal");
      const id = ++nomor.current;
      setKabar([{ id, pesan, ok }]);
      setTimeout(() => setKabar((k) => k.filter((x) => x.id !== id)), ok ? 4000 : 8000);
    } };
    semuaWadah.add(wadah);
    return () => {
      semuaWadah.delete(wadah);
    };
  }, []);

  return (
    <div ref={el} role="status" aria-live="polite" className="flex w-full flex-col">
      {kabar.map((k) => (
        <div key={k.id} className="pop-kabar flex items-center gap-3 rounded-2xl bg-ink py-2 pr-2 pl-3 text-left font-semibold text-white">
          <span aria-hidden="true" className={`pop-ikon flex size-10 shrink-0 items-center justify-center rounded-full ${k.ok ? "bg-cy text-ink" : "bg-[#FF8A8A] text-ink"}`}>
            {k.ok ? <BadgeCheck size={22} /> : <CircleAlert size={22} />}
          </span>
          <span className="flex-1 leading-snug wrap-anywhere">{k.pesan}</span>
          <button type="button" aria-label="Close notification" onClick={() => tutup(k.id)} className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-mutd hover:text-white">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
