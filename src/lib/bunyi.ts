"use client";

import { useSyncExternalStore } from "react";

// Bunyi pendek untuk tiap aksi. Dibuat langsung di browser, jadi nggak ada berkas suara yang diunduh.
// Ini cuma pelengkap: tiap hasil selalu ada juga dalam bentuk teks.

export type Bunyi = "tekan" | "pilih" | "lompat" | "buka" | "sukses" | "gagal" | "menang";
type Nada = { f: number; ke?: number; t: number; lama: number; keras: number; jenis?: OscillatorType };

const RESEP: Record<Bunyi, Nada[]> = {
  tekan: [{ f: 560, ke: 380, t: 0, lama: 0.06, keras: 0.5 }],
  pilih: [{ f: 520, ke: 780, t: 0, lama: 0.09, keras: 0.55 }],
  lompat: [{ f: 320, ke: 900, t: 0, lama: 0.18, keras: 0.5 }, { f: 900, ke: 700, t: 0.18, lama: 0.1, keras: 0.3 }],
  buka: [{ f: 440, t: 0, lama: 0.09, keras: 0.35 }, { f: 660, t: 0.07, lama: 0.14, keras: 0.35 }],
  sukses: [{ f: 659, t: 0, lama: 0.14, keras: 0.5 }, { f: 988, t: 0.1, lama: 0.28, keras: 0.5 }],
  gagal: [{ f: 294, t: 0, lama: 0.16, keras: 0.55, jenis: "triangle" }, { f: 220, t: 0.14, lama: 0.26, keras: 0.55, jenis: "triangle" }],
  menang: [523, 659, 784, 1047].map((f, i) => ({ f, t: i * 0.11, lama: i === 3 ? 0.6 : 0.2, keras: 0.5, jenis: "triangle" as const })),
};
const KUNCI = "rk-bunyi";

let nyala = true;
let dibaca = false;
let ctx: AudioContext | undefined;
let utama: GainNode | undefined;
const pendengar = new Set<() => void>();

function baca() {
  if (!dibaca) {
    dibaca = true;
    try {
      nyala = localStorage.getItem(KUNCI) !== "mati";
    } catch {}
  }
  return nyala;
}

export function bunyikan(b: Bunyi) {
  if (!baca() || !("AudioContext" in window)) return;
  try {
    if (!ctx) {
      ctx = new AudioContext();
      utama = ctx.createGain();
      utama.gain.value = 0.16;
      utama.connect(ctx.destination);
    }
    const c = ctx;
    const main = () => {
      const mulai = c.currentTime + 0.005;
      for (const n of RESEP[b]) {
        const o = c.createOscillator();
        const g = c.createGain();
        const t = mulai + n.t;
        o.type = n.jenis ?? "sine";
        o.frequency.setValueAtTime(n.f, t);
        if (n.ke) o.frequency.exponentialRampToValueAtTime(n.ke, t + n.lama);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(n.keras, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + n.lama);
        o.connect(g).connect(utama!);
        o.start(t);
        o.stop(t + n.lama + 0.02);
      }
    };
    // Browser baru mengizinkan suara setelah pengunjung menekan sesuatu. Kalau belum, bunyinya dilewati, bukan ditumpuk.
    if (c.state === "running") main();
    else void c.resume().then(() => c.state === "running" && main(), () => {});
  } catch {}
}

export function setBunyi(v: boolean) {
  baca();
  nyala = v;
  try {
    localStorage.setItem(KUNCI, v ? "nyala" : "mati");
  } catch {}
  pendengar.forEach((f) => f());
  if (v) bunyikan("sukses");
}
const langganan = (f: () => void) => {
  pendengar.add(f);
  return () => void pendengar.delete(f);
};
export const useBunyi = () => useSyncExternalStore(langganan, baca, () => true);

const BISA = 'a[href], button, summary, [role="button"], input[type="radio"], input[type="checkbox"], [data-maskot]';

/** Satu pendengar untuk seluruh situs, jadi tombol baru otomatis ikut berbunyi. */
export function pasangBunyi() {
  const klik = (e: MouseEvent) => {
    const el = (e.target as Element | null)?.closest?.(BISA);
    if (!el || el.closest("[data-tanpa-bunyi]") || (el as HTMLButtonElement).disabled) return;
    if (el.matches("[data-maskot]")) return bunyikan("lompat");
    if (el.matches('input, [aria-pressed], [aria-current="step"]')) return bunyikan("pilih");
    bunyikan(el.matches('[aria-haspopup="dialog"]') ? "buka" : "tekan");
  };
  const ganti = (e: Event) => (e.target as Element).matches?.("select") && bunyikan("pilih");
  let terakhir = 0;
  // Kolom wajib yang masih kosong: browser memberi tahu tiap kolom, bunyinya cukup sekali
  const kurang = () => {
    if (Date.now() - terakhir < 400) return;
    terakhir = Date.now();
    bunyikan("gagal");
  };
  document.addEventListener("click", klik, true);
  document.addEventListener("change", ganti, true);
  document.addEventListener("invalid", kurang, true);
  return () => {
    document.removeEventListener("click", klik, true);
    document.removeEventListener("change", ganti, true);
    document.removeEventListener("invalid", kurang, true);
  };
}
