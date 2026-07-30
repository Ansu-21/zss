import type { Course } from "@/data/courses";
import { upcomingBatches, fmtBatchDate, fmtBatchDateFull } from "@/data/batches";

// Upcoming-batch strip for course pages. Server-rendered; the page uses
// daily ISR so dates roll forward without a redeploy.
export default function BatchCalendar({ course }: { course: Course }) {
  const batches = upcomingBatches(course, 3);
  if (!batches.length) return null;
  const next = batches[0];

  const wa = (b: (typeof batches)[number]) =>
    `https://wa.me/919585252099?text=${encodeURIComponent(
      `Hi Zenith! I'd like to reserve a seat for ${course.title} — batch starting ${fmtBatchDateFull(b.start)} (${b.mode}). Please confirm availability and fees.`
    )}`;

  return (
    <section className="mt-12">
      {/* headline bar for the very next batch */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5"
        style={{ background: "var(--color-violet-soft)", borderColor: "color-mix(in srgb, var(--color-violet) 25%, var(--border))" }}
      >
        <div className="flex items-center gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white" style={{ background: "#6E56CF" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 2v4M16 2v4M3 10h18" /></svg>
          </div>
          <div>
            <div className="text-[16.5px] font-bold text-app">
              Next batch starts {fmtBatchDate(next.start)}
              {typeof next.seatsLeft === "number" && (
                <span className="ml-2 rounded-full px-2.5 py-0.5 text-[12px] font-semibold text-white" style={{ background: "var(--color-coral)" }}>
                  {next.seatsLeft} seat{next.seatsLeft === 1 ? "" : "s"} left
                </span>
              )}
            </div>
            <div className="mt-0.5 text-[13.5px] text-2">
              {next.mode} · {typeof next.seatsLeft === "number" ? "filling fast" : "enrolling now"}
            </div>
          </div>
        </div>
        <a
          href={wa(next)}
          className="rounded-full px-6 py-3 text-[14.5px] font-semibold text-white transition-transform hover:-translate-y-px"
          style={{ background: "var(--color-coral)", boxShadow: "0 14px 30px -12px var(--color-coral)" }}
        >
          Reserve my seat →
        </a>
      </div>

      {/* the calendar */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {batches.map((b, i) => (
          <a
            key={i}
            href={wa(b)}
            className="lift group rounded-2xl border bd bg-card p-5"
            aria-label={`Reserve a seat for the batch starting ${fmtBatchDateFull(b.start)}`}
          >
            <div className="mono text-[11px] tracking-[0.1em] text-3">{i === 0 ? "NEXT INTAKE" : "THEN"}</div>
            <div className="display mt-1.5 text-[20px] font-bold text-app">{fmtBatchDateFull(b.start)}</div>
            <div className="mt-1 text-[13px] text-2">{b.mode}</div>
            <div className="mt-3 text-[13.5px] font-semibold" style={{ color: "var(--color-violet)" }}>
              {typeof b.seatsLeft === "number" ? `${b.seatsLeft} seats left — reserve` : "Reserve on WhatsApp"}{" "}
              <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
            </div>
          </a>
        ))}
      </div>
      <p className="mt-3 text-[12px] text-3">Dates confirmed by your advisor at registration. Can&apos;t make these dates? Ask — additional batches open on demand.</p>
    </section>
  );
}
