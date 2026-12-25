"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect } from "react";
import { pasangBunyi, setBunyi, useBunyi } from "@/lib/bunyi";

/** Dipasang sekali di layout utama. */
export function PemasangBunyi() {
  useEffect(() => pasangBunyi(), []);
  return null;
}

/** Saklar bunyi tombol. `ringkas` cuma menampilkan ikonnya. */
export function TombolBunyi({ ringkas = false, className = "" }: { ringkas?: boolean; className?: string }) {
  const on = useBunyi();
  const Ikon = on ? Volume2 : VolumeX;
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={ringkas ? "Button sounds" : undefined} title={ringkas ? (on ? "Turn button sounds off" : "Turn button sounds on") : undefined} data-tanpa-bunyi="" onClick={() => setBunyi(!on)} className={`cursor-pointer items-center gap-3 font-semibold ${className}`}>
      <Ikon size={20} aria-hidden="true" className="shrink-0" />
      {!ringkas && (
        <span className="text-left leading-tight">
          Button sounds<span aria-hidden="true">: {on ? "on" : "off"}</span>
        </span>
      )}
    </button>
  );
}
