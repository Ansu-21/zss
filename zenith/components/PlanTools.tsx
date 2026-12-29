"use client";

import Link from "next/link";
import { useState } from "react";
import CourseFinder from "./CourseFinder";
import { courses, getCourse, trackMeta, type Course } from "@/data/courses";
import { enrolHref, whatsapp } from "@/lib/site";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const terms = [3, 6, 9, 12];

const rows: [string, (c: Course) => string][] = [
  ["Duration", (c) => (/contact/i.test(c.duration) ? "Ask for dates" : c.duration)],
  ["Mode", (c) => c.mode],
  ["Level", (c) => c.level || trackMeta[c.track].label],
  ["Who can join", (c) => c.eligibility],
  ["In demand in the Gulf", (c) => (c.gulf ? "Yes" : "Less so")],
  ["Indicative salary*", (c) => `₹${c.salaryLow} to ${c.salaryHigh} lakh a year`],
];

export default function PlanTools() {
  const [fee, setFee] = useState(40000);
  const [months, setMonths] = useState(6);
  const [picks, setPicks] = useState(["iosh-managing-safely", "osha-30-general", "diploma-industrial-safety"]);
  const picked = picks.map(getCourse).filter((c) => c !== undefined);

  return (
    <>
      <section className="band">
        <div className="wrap">
          <h2 className="h2">Can I join?</h2>
          <p className="lead mb-10 mt-3 text-soft">Probably. Choose what fits you and see where to start.</p>
          <CourseFinder />
        </div>
      </section>

      <section id="instalments" className="band bg-alt">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">What would it be per month?</h2>
            <p className="mt-3 max-w-[52ch] text-soft">Set a budget and a number of months. This is for planning only: fees and instalment terms depend on the course and batch, and an advisor confirms both.</p>
            <label htmlFor="fee" className="label mt-9 flex items-baseline justify-between">
              <span>Course budget</span><span className="text-[22px] tabular-nums">{inr(fee)}</span>
            </label>
            <input id="fee" type="range" min={5000} max={150000} step={1000} value={fee} onChange={(e) => setFee(Number(e.target.value))} className="h-11 w-full accent-[var(--accent)]" />
            <div role="group" aria-label="Number of months" className="mt-5 flex flex-wrap gap-2">
              {terms.map((m) => <button key={m} aria-pressed={months === m} onClick={() => setMonths(m)} className="chip">{m} months</button>)}
            </div>
          </div>
          <div className="on-blue rounded-2xl p-8 sm:p-10">
            <p aria-live="polite" className="text-[clamp(48px,6vw,80px)] font-extrabold leading-none tracking-tight tabular-nums">{inr(fee / months)}</p>
            <p className="mt-3 text-[19px]">a month for {months} months</p>
            <a href={whatsapp(`Hi Zenith, I'm planning around ${inr(fee)} over ${months} months (about ${inr(fee / months)} a month). Can you confirm fees, instalments and the next batch date?`)} className="btn btn-hi mt-8">Confirm the real fee</a>
          </div>
        </div>
      </section>

      <section id="compare" className="band">
        <div className="wrap">
          <h2 className="h2">Compare three courses</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {picks.map((slug, i) => (
              <div key={i}>
                <label htmlFor={`pick-${i}`} className="label">Course {i + 1}</label>
                <select id={`pick-${i}`} value={slug} onChange={(e) => setPicks(picks.map((p, j) => (j === i ? e.target.value : p)))} className="input">
                  {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
                </select>
              </div>
            ))}
          </div>

          {/* A table on wide screens, one block per question on phones. */}
          <div className="mt-10 hidden md:block">
            <table className="w-full table-fixed text-left">
              <thead>
                <tr className="align-bottom"><td className="w-[19%]" />{picked.map((c, i) => <th key={i} scope="col" className="px-4 pb-4 text-[19px] leading-snug"><Link href={`/courses/${c.slug}`} className="underline decoration-2 underline-offset-4">{c.title}</Link></th>)}</tr>
              </thead>
              <tbody>
                {rows.map(([k, get]) => <tr key={k} className="border-t border-line align-top"><th scope="row" className="py-4 pr-4 text-[16px] font-semibold text-soft">{k}</th>{picked.map((c, i) => <td key={i} className="p-4">{get(c)}</td>)}</tr>)}
                <tr className="border-t border-line"><td />{picked.map((c, i) => <td key={i} className="p-4"><Link href={enrolHref(c.slug)} className="btn btn-blue">Enrol</Link></td>)}</tr>
              </tbody>
            </table>
          </div>
          <div className="mt-8 md:hidden">
            {rows.map(([k, get]) => (
              <dl key={k} className="border-t border-line py-4">
                <dt className="mb-2 font-bold">{k}</dt>
                {picked.map((c, i) => <dd key={i} className="grid grid-cols-[1fr_1.2fr] gap-3 py-1 text-[16px] leading-snug"><span className="text-soft">{c.title}</span><span>{get(c)}</span></dd>)}
              </dl>
            ))}
          </div>
          <p className="mt-6 text-[15px] text-soft">*Salary figures are indicative and not a promise. What you earn depends on your experience, employer and location.</p>
        </div>
      </section>
    </>
  );
}
