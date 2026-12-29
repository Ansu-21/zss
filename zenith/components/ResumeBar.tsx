"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import Sign from "./Sign";
import { getCourse } from "@/data/courses";
import { signOf } from "@/data/fields";
import { getViewed } from "@/lib/lead";
import { enrolHref } from "@/lib/site";

const never = () => () => {};

// Shown only to someone who has already opened a course on this device.
export default function ResumeBar() {
  const slug = useSyncExternalStore(never, () => getViewed()[0] ?? "", () => "");
  const c = getCourse(slug);
  if (!c) return null;
  return (
    <section aria-label="Your last course" className="bg-tint">
      <div className="wrap flex flex-wrap items-center gap-x-5 gap-y-4 py-5">
        <Sign sign={signOf(c)} size={56} />
        <p className="min-w-0 flex-1 basis-[200px]"><span className="block text-[16px] text-soft">You were looking at</span><Link href={`/courses/${c.slug}`} className="h3 underline decoration-2 underline-offset-4">{c.title}</Link></p>
        <Link href={enrolHref(c.slug)} className="btn btn-blue max-sm:w-full">Enrol now</Link>
      </div>
    </section>
  );
}
