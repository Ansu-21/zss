"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import Sign from "./Sign";
import { getCourse } from "@/data/courses";
import { signOf } from "@/data/fields";
import { rawReport, type Report } from "@/lib/lead";
import { enrolHref, whatsapp } from "@/lib/site";

const subscribe = () => () => {};

export default function ReportView() {
  const raw = useSyncExternalStore(subscribe, rawReport, () => undefined);
  if (raw === undefined) return <div className="min-h-[60vh]" />;
  if (!raw) {
    return (
      <div className="wrap band !max-w-[720px]">
        <h1 className="h2">You have not made a plan yet</h1>
        <p className="mt-3 text-soft">Four short questions, then we show which courses to take first.</p>
        <Link href="/login" className="btn btn-blue mt-6">Make my plan</Link>
      </div>
    );
  }

  const r: Report = JSON.parse(raw);
  const picks = r.recommendedCourses.map(getCourse).filter((c) => c !== undefined);
  const message = `Hi Zenith, I'm ${r.name}. I made a career plan on your site. Education: ${r.education}. Experience: ${r.experience}. Interest: ${r.interest}.${r.gulfInterest ? " I want to work in the Gulf." : ""} It suggested ${picks.map((c) => c.title).join(", ")}.`;

  return (
    <>
      <section className="on-blue">
        <div className="wrap py-12 lg:py-16">
          <h1 className="h1 max-w-[18ch]">{r.name.trim().split(" ")[0]}, start with {picks[0]?.title}</h1>
          <p className="lead mt-5 text-white/90">Based on your education, experience and {r.gulfInterest ? "goal of working in the Gulf" : "the work you like"}. Take these in order, and stop whenever you have what you need.</p>
          {picks[0] && <Link href={enrolHref(picks[0].slug)} className="btn btn-hi mt-7">Enrol in {picks[0].title}</Link>}
        </div>
      </section>
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <ol className="space-y-3">
            {picks.map((c, i) => (
              <li key={c.slug}>
                <Link href={`/courses/${c.slug}`} className="panel flex items-center gap-5 p-5">
                  <Sign sign={signOf(c)} size={76} />
                  <span><span className="h3 block">{i + 1}. {c.title}</span><span className="mt-0.5 block leading-snug text-soft">{c.short}</span></span>
                </Link>
              </li>
            ))}
          </ol>
          <div>
            <h2 className="h3">{r.delivered ? "What happens next" : "One more step"}</h2>
            <p className="mt-2 text-soft">
              {r.delivered
                ? `An advisor will message ${r.whatsapp} to check that this plan fits you, and to give you fees and dates.`
                : "Your details did not reach our team. Send the plan on WhatsApp and an advisor will reply there. The message is already written."}
            </p>
            <a href={whatsapp(message)} className="btn btn-line mt-5">{r.delivered ? "Message us now" : "Send my plan on WhatsApp"}</a>
          </div>
        </div>
      </section>
    </>
  );
}
