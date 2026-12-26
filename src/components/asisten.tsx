"use client";

import { X } from "lucide-react";
import { useRef, useState } from "react";
import { rintiskode } from "@/content/data";
import { Hubungi } from "./hubungi";
import { Obrolan, WajahAsisten, type Balasan, type Pesan } from "./obrolan";

// AI-nya jalan di server rintiskode (Cloudflare Workers AI). Alamat ini juga harus ada di connect-src di next.config.ts.
const SERVER = `${process.env.NEXT_PUBLIC_ASISTEN_URL || rintiskode}/api/asisten-portofolio`;

const GAGAL: Record<number, string> = {
  429: "That was a lot of questions at once. Please wait a minute and try again.",
  413: "That message is too long. Please shorten it.",
};

async function kirim(pesan: Pesan[]): Promise<Balasan> {
  const r = await fetch(SERVER, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pesan }) });
  if (!r.ok) return { message: GAGAL[r.status] ?? "The assistant isn't available right now. Please use the contact button below." };
  return (await r.json()) as Balasan;
}

/** Tombol obrolan di pojok halaman. Jawabannya cuma dari isi situs ini (lihat asisten.json). */
export function Asisten() {
  const ref = useRef<HTMLDialogElement>(null);
  const [pernah, setPernah] = useState(false);
  const tutup = () => ref.current?.close();
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setPernah(true);
          ref.current?.showModal();
        }}
        className="ob-tombol fixed right-4 bottom-[88px] z-30 flex min-h-14 cursor-pointer items-center gap-2.5 rounded-full border-2 border-white bg-ink py-1.5 pr-5 pl-2 font-bold text-white shadow-[0_14px_34px_rgba(21,17,46,0.4)] md:right-4 md:bottom-4"
      >
        <WajahAsisten size={42} />
        Ask AI
      </button>
      <dialog ref={ref} aria-labelledby="asisten-judul" className="ob-dialog" onClick={(e) => e.target === ref.current && tutup()}>
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-3 bg-vio p-4 text-white">
            <WajahAsisten size={46} />
            <div className="flex min-w-0 flex-1 flex-col">
              <h2 id="asisten-judul" className="font-display m-0 text-xl leading-tight font-extrabold">Akhdan&rsquo;s AI assistant</h2>
              <span className="leading-snug">Ask about projects, skills, or experience</span>
            </div>
            <button type="button" aria-label="Close chat" onClick={tutup} className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-2xl bg-ink text-white">
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          {pernah && (
            <Obrolan
              className="flex-1"
              label="Chat with Akhdan's AI assistant"
              sapaan="Hi! I'm an AI assistant that knows this portfolio. What would you like to know about Akhdan?"
              saran={["What has he built for Android?", "Does he have AI experience?", "Can he run a training for my team?", "Which project should I look at first?"]}
              kirim={kirim}
              maks={400}
              pindah={tutup}
              catatan="Answered by AI and can be wrong. Don't share passwords or personal data."
              bawah={<Hubungi className="self-start py-2.5 font-bold text-vio underline underline-offset-4">Contact Akhdan directly</Hubungi>}
            />
          )}
        </div>
      </dialog>
    </>
  );
}
