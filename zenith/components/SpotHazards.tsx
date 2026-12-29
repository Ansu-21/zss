"use client";

import Link from "next/link";
import { useState } from "react";
import HazardScene from "./HazardScene";
import Sign from "./Sign";
import { getCourse } from "@/data/courses";
import { signOf } from "@/data/fields";
import { enrolHref } from "@/lib/site";

// x, y and size are percentages of the picture, so the spots scale with it.
const hazards = [
  { id: "edge", x: 37, y: 20, w: 15, h: 23, look: "Worker on the top deck", title: "No edge protection", why: "The rail stops short and the worker has no harness. An open edge needs a guardrail or a fall-arrest line.", slug: "cert-working-at-height" },
  { id: "load", x: 62, y: 28, w: 19, h: 60, look: "Load on the crane", title: "Standing under a load", why: "If a sling slips, there is no time to move. Keep everyone out from under a lifted load.", slug: "cert-manual-mechanical-handling" },
  { id: "sparks", x: 2, y: 65, w: 28, h: 25, look: "Welder on the ground floor", title: "Sparks next to fuel", why: "Hot work needs a permit, a fire watch and flammables moved well away.", slug: "cert-fire-technician" },
  { id: "cable", x: 36, y: 81, w: 25, h: 17, look: "Cable on the ground", title: "Damaged cable in water", why: "A cut cable in a puddle can make the whole wet area live. Isolate the supply first, then replace the cable.", slug: "cert-electrical-safety" },
  { id: "exit", x: 83, y: 56, w: 16, h: 33, look: "Door on the right", title: "Blocked fire exit", why: "In smoke, people have moments to get out. An exit route must stay clear all day.", slug: "diploma-fire-emergency-plan" },
];

export default function SpotHazards() {
  const [found, setFound] = useState<string[]>([]);
  const [miss, setMiss] = useState(false);
  const last = hazards.find((h) => h.id === found[found.length - 1]);
  const course = last && getCourse(last.slug);
  const all = found.length === hazards.length;

  const pick = (id: string) => {
    setMiss(false);
    setFound((f) => [...f.filter((x) => x !== id), id]);
  };
  const hint = () => {
    const next = hazards.find((h) => !found.includes(h.id));
    if (next) pick(next.id);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
      <div className="relative aspect-[4/3] self-start overflow-hidden rounded-2xl" onClick={() => setMiss(true)}>
        <HazardScene className="h-full w-full" />
        {hazards.map((h) => {
          const on = found.includes(h.id);
          return (
            <button
              key={h.id}
              type="button"
              aria-label={on ? `Found: ${h.title}` : h.look}
              onClick={(e) => { e.stopPropagation(); pick(h.id); }}
              className={`absolute rounded-xl border-4 ${on ? "border-hi" : "border-transparent"}`}
              style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.w}%`, height: `${h.h}%` }}
            />
          );
        })}
      </div>

      <div className="flex min-h-[250px] flex-col items-start">
        <p className="text-[18px] font-bold tabular-nums">{found.length} of {hazards.length} found</p>
        <div aria-live="polite" className="mt-3">
          {last && course ? (
            <>
              <h3 className="h2 !text-[28px]">{last.title}</h3>
              <p className="mt-2 text-white/90">{last.why}</p>
              <Link href={`/courses/${course.slug}`} className="mt-5 flex items-center gap-4 font-bold underline decoration-2 underline-offset-4">
                <Sign sign={signOf(course)} size={56} />{course.title}
              </Link>
            </>
          ) : (
            <p className="lead text-white/90">Tap anything in the picture that could hurt someone.</p>
          )}
          {miss && !all && <p className="mt-4 font-semibold text-hi">That part is safe. Keep looking.</p>}
        </div>
        {all ? (
          <div className="mt-7 border-t border-white/30 pt-6">
            <p className="text-white/90">You just did what a safety officer does on a site walk. The course that teaches it properly is Hazard Identification and Risk Assessment.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={enrolHref("cert-hira")} className="btn btn-hi">Enrol in HIRA</Link>
              <button type="button" onClick={() => { setFound([]); setMiss(false); }} className="btn btn-line">Play again</button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={hint} className="btn btn-line mt-7">Show me one</button>
        )}
      </div>
    </div>
  );
}
