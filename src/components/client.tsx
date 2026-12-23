"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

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

/** Tombol buat menjeda semua animasi di halaman (WCAG 2.2.2). */
export function PauseToggle() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    if (paused) root.dataset.paused = "";
    else delete root.dataset.paused;
  }, [paused]);
  return (
    <label className="pausebtn">
      <input type="checkbox" checked={paused} onChange={(e) => setPaused(e.target.checked)} />
      <span className="pb-ico" aria-hidden="true" />
      <span>{paused ? "Putar lagi animasi" : "Jeda semua animasi"}</span>
    </label>
  );
}
