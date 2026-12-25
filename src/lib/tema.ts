"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

const KUNCI = "rk-tema";
const pendengar = new Set<() => void>();
const gelap = () => document.documentElement.dataset.tema === "gelap";

const langganan = (f: () => void) => {
  pendengar.add(f);
  // Mode ikut berganti di tab lain yang sedang terbuka
  const dariTabLain = (e: StorageEvent) => e.key === KUNCI && pasang(e.newValue === "gelap");
  window.addEventListener("storage", dariTabLain);
  return () => {
    pendengar.delete(f);
    window.removeEventListener("storage", dariTabLain);
  };
};
function pasang(v: boolean) {
  if (v) document.documentElement.dataset.tema = "gelap";
  else delete document.documentElement.dataset.tema;
  pendengar.forEach((f) => f());
}

export const useGelap = () => useSyncExternalStore(langganan, gelap, () => false);

export function setGelap(v: boolean) {
  try {
    localStorage.setItem(KUNCI, v ? "gelap" : "terang");
  } catch {}
  const tanpaGerak = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.hasAttribute("data-paused");
  if (document.startViewTransition && !tanpaGerak) document.startViewTransition(() => flushSync(() => pasang(v)));
  else pasang(v);
}
