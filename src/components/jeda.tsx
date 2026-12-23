"use client";

import { useEffect, useState } from "react";

export function Jeda() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    document.documentElement.toggleAttribute("data-jeda", on);
  }, [on]);
  return (
    <label className="jeda">
      <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} />
      Jeda animasi
      <span aria-hidden="true" className={`size-3 rounded-full ${on ? "bg-[#D92B3A]" : "bg-[#0A7D52]"}`} />
    </label>
  );
}
