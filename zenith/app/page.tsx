import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import ResumeBar from "@/components/ResumeBar";
import SpotHazards from "@/components/SpotHazards";
import CourseFinder from "@/components/CourseFinder";
import Testimonials from "@/components/Testimonials";
import Clients from "@/components/Clients";
import Closing from "@/components/Closing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Sign from "@/components/Sign";
import { courses } from "@/data/courses";
import { countIn, fields } from "@/data/fields";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const count = (track: string) => courses.filter((c) => c.track === track).length;

const levels = [
  { name: "Certificate", time: "1 to 4 days", text: "One skill at a time: first aid, working at height, scaffolding, confined space.", n: count("certificate"), href: "/courses?track=certificate", h: "lg:pt-6" },
  { name: "Diploma", time: "1 month", text: "The usual first step into a safety officer role in India. Open from 10th pass.", n: count("diploma"), href: "/courses?track=diploma", h: "lg:pt-20" },
  { name: "International", time: "3 days and up", text: "IOSH, OSHA, OTHM and ISO lead auditor, for the Gulf and for senior roles.", n: count("international"), href: "/courses?track=international", h: "lg:pt-36" },
];

// Straight-line distances from Trichy.
const roads = [["Muscat", "2,590"], ["Dubai", "2,940"], ["Doha", "3,280"], ["Dammam", "3,500"], ["Kuwait City", "3,790"]];

const steps = [
  ["Talk to us", "Free counselling. Tell us your education, budget and goal, and we tell you which course fits."],
  ["Train", "Online or in Trichy, with practical sessions and drills."],
  ["Get certified", "Pass the assessment and receive your certificate."],
  ["Prepare for the job", "Résumé, interview practice and placement guidance for India and the Gulf."],
];

export default function Home() {
  return (
    <main>
      <Hero />
      <ResumeBar />

      <section id="find" className="band">
        <div className="wrap">
          <h2 className="h2">Find where to start</h2>
          <p className="lead mb-10 mt-3 text-soft">Answer two questions and see three courses that fit.</p>
          <CourseFinder />
        </div>
      </section>

      <section id="spot" className="on-blue band">
        <div className="wrap">
          <h2 className="h2 mb-8 max-w-[22ch]">Five things on this site could hurt someone. Can you spot them?</h2>
          <SpotHazards />
        </div>
      </section>

      <section className="band bg-alt">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="h2 max-w-[16ch]">Choose the hazard you want to control</h2>
            <Link href="/courses" className="link">All {courses.length} courses</Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 sm:gap-x-10 lg:mt-10 lg:grid-cols-3">
            {fields.map((f) => (
              <li key={f.id} className="border-t border-line">
                <Link href={`/courses?field=${f.id}`} className="group flex h-full flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-6 sm:py-7">
                  <Sign sign={f.sign} size={104} className="max-sm:h-[72px] max-sm:w-[72px]" />
                  <span>
                    <span className="h3 block group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{f.name}</span>
                    <span className="mt-1 block text-[16px] leading-snug text-soft max-sm:hidden">{f.line}</span>
                    <span className="mt-2 block text-[16px] font-bold text-accent">{countIn(f.id)} courses</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="h2 max-w-[20ch]">Three levels, and you can enter at any of them</h2>
          <div className="mt-10 grid items-end gap-3 lg:grid-cols-3">
            {levels.map((l, i) => (
              <Link key={l.name} href={l.href} className={`group flex h-full flex-col rounded-2xl p-7 text-white lg:h-auto ${l.h} ${["bg-[#1b6cc4]", "bg-blue", "bg-deep"][i]}`}>
                <span className="text-[clamp(30px,3.2vw,42px)] font-extrabold leading-none tracking-tight">{l.time}</span>
                <span className="h3 mt-5">{l.name}</span>
                <span className="mt-1 max-w-[38ch] text-white/90">{l.text}</span>
                <span className="mt-5 font-bold text-hi group-hover:underline">{l.n} courses</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="gulf" className="on-blue !bg-deep">
        <div className="wrap band grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <h2 className="h2 max-w-[15ch]">Headed for the Gulf? Take a name they know.</h2>
            <p className="lead mt-5 text-white/90">
              Employers across the Gulf know IOSH, OSHA and OTHM. Take one of those first, add a diploma in the field you want, then let us help you with the paperwork and the interview.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/courses/iosh-managing-safely" className="btn btn-hi">IOSH Managing Safely</Link>
              <Link href="/courses?gulf=1" className="btn btn-line">All Gulf courses</Link>
            </div>
          </div>
          <div className="rounded-[22px] bg-safe p-2.5">
            <div className="rounded-[14px] border-[3px] border-white px-5 pb-4 pt-5 sm:px-8">
              <p className="flex items-center justify-between border-b-[3px] border-white pb-3 text-[18px] font-bold"><span>From Trichy</span><span>km by air</span></p>
              <ul>
                {roads.map(([place, km]) => (
                  <li key={place} className="flex items-center gap-3 pt-3 text-[clamp(22px,7vw,30px)] sm:gap-4 lg:text-[clamp(30px,3.6vw,44px)] font-bold leading-tight tracking-[-0.01em]">
                    <svg viewBox="0 0 24 24" className="mb-1 h-[.7em] w-[.7em] shrink-0" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true"><path d="M20 20 5 5M5 17V5h12" /></svg>
                    {place}<span className="ml-auto tabular-nums">{km}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-tint">
            <Image src="/images/gallery/batch-2021-3.jpg" alt="The February 2021 diploma and IOSH batch with their trainer in the Trichy classroom" fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="h2 max-w-[18ch]">Started by an Air Force veteran, run the same way</h2>
            <p className="lead mt-5 text-soft">
              In the Air Force, safety is the discipline that decides who comes home. Our founder, a retired Indian Air Force officer, opened Zenith in Trichy on 1 June 2013 to bring that standard to local industry.
            </p>
            <dl className="mt-9 grid gap-x-10 border-t border-line sm:grid-cols-2">
              {[["Trainers", "Working safety professionals"], ["After the course", "Technical support stays open"]].map(([k, v]) => (
                <div key={k} className="border-b border-line py-4"><dt className="text-[16px] text-soft">{k}</dt><dd className="text-[19px] font-bold">{v}</dd></div>
              ))}
            </dl>
            <Link href="/about" className="link mt-7 inline-block">More about Zenith</Link>
          </div>
        </div>
      </section>

      <section className="band bg-alt">
        <div className="wrap">
          <h2 className="h2">From first call to first site</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([h, t], i) => (
              <li key={h} className="border-t-4 border-blue pt-5">
                <h3 className="h3">{i + 1}. {h}</h3>
                <p className="mt-2 text-soft">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials />
      <Clients />
      <FAQ />
      <Closing title="Start with a conversation" text="Tell us where you stand. We will tell you honestly whether this is your route, and which course to take first." />
      <Footer />
    </main>
  );
}
