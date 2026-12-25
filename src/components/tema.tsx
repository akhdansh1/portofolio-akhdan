"use client";

import { Moon, Sun } from "lucide-react";
import { setGelap, useGelap } from "@/lib/tema";

/** Saklar mode malam. `ringkas` cuma menampilkan ikonnya. */
export function TombolTema({ ringkas = false, className = "" }: { ringkas?: boolean; className?: string }) {
  const on = useGelap();
  const Ikon = on ? Moon : Sun;
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={ringkas ? "Dark mode" : undefined} title={ringkas ? (on ? "Switch to light mode" : "Switch to dark mode") : undefined} onClick={() => setGelap(!on)} className={`cursor-pointer items-center gap-3 font-semibold ${className}`}>
      <Ikon size={20} aria-hidden="true" className="shrink-0" />
      {!ringkas && (
        <span className="text-left leading-tight">
          Dark mode<span aria-hidden="true">: {on ? "on" : "off"}</span>
        </span>
      )}
    </button>
  );
}
