import Link from "next/link";
import Sign from "./Sign";
import type { Course } from "@/data/courses";
import { signOf } from "@/data/fields";

export default function CourseList({ items }: { items: Course[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((c) => (
        <li key={c.slug} className="border-b border-line">
          <Link href={`/courses/${c.slug}`} className="group grid grid-cols-[56px_1fr] items-center gap-x-5 py-5 sm:grid-cols-[72px_1fr_170px] sm:gap-x-6">
            <Sign sign={signOf(c)} size={72} className="h-auto w-full" />
            <span>
              <span className="h3 block group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{c.title}</span>
              <span className="mt-0.5 block text-[16px] leading-snug text-soft">{c.short}</span>
            </span>
            <span className="col-start-2 mt-1.5 text-[16px] leading-snug sm:col-start-3 sm:mt-0">
              <span className="font-bold sm:block">{/contact/i.test(c.duration) ? "Ask for dates" : c.duration}</span>
              <span className="text-soft before:content-['\00a0·\00a0'] sm:block sm:before:content-none">{c.mode}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
