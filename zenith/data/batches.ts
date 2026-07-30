// Batch calendar. Two layers:
//
// 1. LIVE OVERRIDES (`liveBatches`) — real batches the institute maintains.
//    Put actual start dates and REAL seat counts here; anything listed for a
//    course replaces the generated schedule entirely. Honest urgency only:
//    seatsLeft is shown to students verbatim, so keep it truthful.
//
// 2. ROLLING SCHEDULE — when a course has no live entry, upcoming intakes
//    are generated from its cadence (diplomas monthly, IOSH/short courses
//    fortnightly) so course pages never show a stale or empty calendar.
//    Generated batches show "Enrolling now" and never a fake seat count.

import type { Course } from "./courses";

export type Batch = {
  start: Date;
  mode: string;
  seatsLeft?: number;   // only ever set on real, live batches
  label?: string;       // e.g. "Weekend batch"
};

// ---- 1. LIVE BATCHES — edit these with real data --------------------------
// Dates are "YYYY-MM-DD". Remove entries once a batch has started.
const liveBatches: Record<string, { start: string; mode: string; seatsLeft?: number; label?: string }[]> = {
  // "iosh-managing-safely": [
  //   { start: "2026-08-12", mode: "Classroom · Trichy", seatsLeft: 6 },
  //   { start: "2026-08-26", mode: "Online · live sessions" },
  // ],
};

// ---- 2. ROLLING SCHEDULE --------------------------------------------------

// Cadence in days between intakes, by track.
const cadence: Record<Course["track"], number> = {
  international: 14, // IOSH/OSHA/ISO intakes roughly fortnightly
  diploma: 30,       // diplomas start monthly
  certificate: 7,    // short certificates run weekly
};

// Deterministic day-of-month anchor per course so different courses don't
// all start the same day (varies with slug, stable across builds).
function anchorOffset(slug: string, span: number): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) % 9973;
  return h % span;
}

function nextDates(slug: string, track: Course["track"], count: number, from = new Date()): Date[] {
  const step = cadence[track];
  const anchor = new Date(2026, 0, 5 + anchorOffset(slug, step)); // fixed epoch anchor
  const msStep = step * 86400000;
  // first occurrence at least 3 days out, so "starts soon" is always actionable
  const minStart = from.getTime() + 3 * 86400000;
  const k = Math.max(0, Math.ceil((minStart - anchor.getTime()) / msStep));
  return Array.from({ length: count }, (_, i) => new Date(anchor.getTime() + (k + i) * msStep));
}

export function upcomingBatches(course: Pick<Course, "slug" | "track" | "mode">, count = 3, from = new Date()): Batch[] {
  const live = liveBatches[course.slug];
  if (live?.length) {
    return live
      .map((b) => ({ ...b, start: new Date(b.start + "T00:00:00") }))
      .filter((b) => b.start.getTime() > from.getTime())
      .sort((a, b) => a.start.getTime() - b.start.getTime())
      .slice(0, count);
  }
  const modes = course.mode.toLowerCase().includes("online")
    ? ["Classroom · Trichy", "Online · live sessions"]
    : ["Classroom · Trichy"];
  return nextDates(course.slug, course.track, count, from).map((start, i) => ({
    start,
    mode: modes[i % modes.length],
  }));
}

export const fmtBatchDate = (d: Date) =>
  d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: undefined });

export const fmtBatchDateFull = (d: Date) =>
  d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
