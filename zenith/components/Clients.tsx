"use client";

import { useState } from "react";
import { image } from "@/lib/site";

const all = Array.from({ length: 11 }, (_, i) => `brand/c${i + 1}.jpg`);

// Logos sit on white in both themes because the files have white backgrounds.
// If none can be loaded the section leaves the page instead of showing gaps.
export default function Clients() {
  const [missing, setMissing] = useState<string[]>([]);
  const drop = (src: string) => setMissing((m) => (m.includes(src) ? m : [...m, src]));
  const shown = all.filter((s) => !missing.includes(s));
  if (!shown.length) return null;
  return (
    <section className="band bg-alt">
      <div className="wrap">
        <h2 className="h2">Companies we work with</h2>
        <ul className="mt-9 flex flex-wrap gap-3">
          {shown.map((src) => (
            <li key={src} className="grid h-28 min-w-[150px] flex-1 place-items-center rounded-xl bg-white p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img ref={(el) => { if (el?.complete && !el.naturalWidth) drop(src); }} src={image(src)} alt="Partner company logo" onError={() => drop(src)} className="max-h-16 w-auto object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
