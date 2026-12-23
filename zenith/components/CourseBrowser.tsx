"use client";

import { usePathname, useSearchParams } from "next/navigation";
import CourseList from "./CourseList";
import { courses, trackMeta, type Track } from "@/data/courses";
import { fieldOf, fields } from "@/data/fields";
import { whatsapp } from "@/lib/site";

const tracks = Object.keys(trackMeta) as Track[];
const KEYS = ["q", "field", "track", "online", "gulf"] as const;

// Filters live in the address bar, so a filtered list can be shared or
// linked to from anywhere on the site.
export default function CourseBrowser() {
  const params = useSearchParams();
  const pathname = usePathname();
  const get = (k: (typeof KEYS)[number]) => params.get(k) ?? "";
  const set = (k: (typeof KEYS)[number], v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    window.history.replaceState(null, "", next.size ? `${pathname}?${next}` : pathname);
  };

  const words = get("q").toLowerCase().split(/\s+/).filter(Boolean);
  const shown = courses.filter((c) => {
    const text = `${c.title} ${c.short} ${c.outcomes.join(" ")} ${c.curriculum.join(" ")}`.toLowerCase();
    return (
      words.every((w) => text.includes(w)) &&
      (!get("field") || fieldOf(c) === get("field")) &&
      (!get("track") || c.track === get("track")) &&
      (!get("online") || /online/i.test(c.mode)) &&
      (!get("gulf") || c.gulf)
    );
  });
  const filtered = KEYS.some((k) => get(k));

  return (
    <div className="grid gap-10 lg:grid-cols-[270px_1fr] lg:gap-14">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="space-y-7 lg:sticky lg:top-[108px] lg:self-start">
        <div>
          <label htmlFor="q" className="label">Search</label>
          <input id="q" type="search" value={get("q")} onChange={(e) => set("q", e.target.value)} placeholder="Fire, IOSH, scaffolding" className="input" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <label htmlFor="field" className="label">Field</label>
            <select id="field" value={get("field")} onChange={(e) => set("field", e.target.value)} className="input">
              <option value="">All fields</option>
              {fields.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="track" className="label">Level</label>
            <select id="track" value={get("track")} onChange={(e) => set("track", e.target.value)} className="input">
              <option value="">All levels</option>
              {tracks.map((t) => <option key={t} value={t}>{trackMeta[t].label}</option>)}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {([["online", "Available online"], ["gulf", "In demand in the Gulf"]] as const).map(([k, label]) => (
            <button key={k} type="button" aria-pressed={!!get(k)} onClick={() => set(k, get(k) ? "" : "1")} className="chip">{label}</button>
          ))}
        </div>
      </form>

      <div>
        <div className="flex items-baseline justify-between gap-4 pb-4">
          <p aria-live="polite" className="font-bold">{shown.length} {shown.length === 1 ? "course" : "courses"}</p>
          {filtered && <button onClick={() => window.history.replaceState(null, "", pathname)} className="link">Clear filters</button>}
        </div>
        {shown.length ? (
          <CourseList items={shown} />
        ) : (
          <div className="panel p-8">
            <h2 className="h3">No course matches those filters</h2>
            <p className="mt-2 text-soft">Clear a filter, or ask us. We also run courses on request.</p>
            <a href={whatsapp(`Hi Zenith, I'm looking for a course in: ${get("q") || "something not listed"}`)} className="btn btn-blue mt-5">Ask on WhatsApp</a>
          </div>
        )}
      </div>
    </div>
  );
}
