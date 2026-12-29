"use client";

import Link from "next/link";
import { useState } from "react";
import Sign from "./Sign";
import { getCourse } from "@/data/courses";
import { signOf } from "@/data/fields";
import { enrolHref } from "@/lib/site";
import { eduLevels, goals, recommend, type Edu, type Goal } from "@/lib/recommend";

function Choice<T extends string>({ name, legend, options, value, set }: { name: string; legend: string; options: readonly T[]; value: T; set: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="label !text-[17px]">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="chip has-[:checked]:border-blue has-[:checked]:bg-blue has-[:checked]:text-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => set(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// Two answers in, three courses out. Nothing to fill in or hand over.
export default function CourseFinder() {
  const [edu, setEdu] = useState<Edu>("10th or 12th pass");
  const [goal, setGoal] = useState<Goal>("A job in the Gulf");
  const { verdict, slugs } = recommend(edu, goal);
  const first = getCourse(slugs[0]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
      <div className="space-y-7">
        <Choice name="edu" legend="What have you completed?" options={eduLevels} value={edu} set={setEdu} />
        <Choice name="goal" legend="Where do you want to get to?" options={goals} value={goal} set={setGoal} />
        <p className="max-w-[48ch] text-soft" aria-live="polite">{verdict}</p>
        {first && <Link href={enrolHref(first.slug)} className="btn btn-blue">Enrol in {first.title}</Link>}
      </div>
      <ol className="grid content-start gap-3">
        {slugs.map((slug) => {
          const c = getCourse(slug);
          return c && (
            <li key={slug}>
              <Link href={`/courses/${slug}`} className="panel flex items-center gap-5 p-4 pr-6 sm:p-5">
                <Sign sign={signOf(c)} size={68} />
                <span className="min-w-0">
                  <span className="h3 block">{c.title}</span>
                  <span className="mt-0.5 block text-[16px] leading-snug text-soft">{c.short}</span>
                </span>
                <span className="ml-auto hidden shrink-0 text-right text-[16px] font-bold sm:block">{c.duration.length < 12 ? c.duration : "Ask for dates"}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
