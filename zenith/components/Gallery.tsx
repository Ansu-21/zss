"use client";

import { useRef, useState } from "react";
import { image, whatsapp } from "@/lib/site";

const photos = [
  ["about/1.jpg", "Training"], ["about/2.jpg", "Training"], ["about/3.jpg", "Training"],
  ["about/4.jpg", "Centre"], ["about/about-03.webp", "Centre"],
  ["course/course-01.jpg", "Courses"], ["course/course-02.jpg", "Courses"], ["course/course-03.jpg", "Courses"],
  ["banner/1.jpg", "Events"], ["banner/2.jpg", "Events"],
  ["offers/chirsmas-2025/1.jpeg", "Events"], ["offers/chirsmas-2025/2.jpeg", "Events"],
];
const groups = ["All", "Training", "Courses", "Centre", "Events"];

export default function Gallery() {
  const [group, setGroup] = useState("All");
  const [missing, setMissing] = useState<string[]>([]);
  const [open, setOpen] = useState<string[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const drop = (src: string) => setMissing((m) => (m.includes(src) ? m : [...m, src]));
  const shown = photos.filter(([src, g]) => !missing.includes(src) && (group === "All" || g === group));

  return (
    <>
      <div role="group" aria-label="Show photos of" className="mb-8 flex flex-wrap gap-2">
        {groups.map((g) => <button key={g} aria-pressed={group === g} onClick={() => setGroup(g)} className="chip">{g}</button>)}
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(([src, g], i) => (
          <li key={src}>
            <button onClick={() => { setOpen([src, g]); dialog.current?.showModal(); }} aria-label={`Open photo ${i + 1}, ${g}`} className="block aspect-[4/3] w-full overflow-hidden rounded-xl bg-tint">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img ref={(el) => { if (el?.complete && !el.naturalWidth) drop(src); }} src={image(src)} alt={`${g} at Zenith`} onError={() => drop(src)} className="h-full w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
      {!shown.length && (
        <div className="panel p-8">
          <h2 className="h3">These photos are not available right now</h2>
          <p className="mt-2 text-soft">Ask us and we will send you some of the centre and recent classes.</p>
          <a href={whatsapp("Hi Zenith, could you send me some photos of the centre?")} className="btn btn-blue mt-5">Ask on WhatsApp</a>
        </div>
      )}
      <dialog ref={dialog} onClick={() => dialog.current?.close()} aria-label="Photo" className="m-auto max-h-[92vh] max-w-[94vw] rounded-xl bg-card p-3 text-ink backdrop:bg-black/80">
        {open && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image(open[0])} alt={`${open[1]} at Zenith`} className="max-h-[78vh] w-auto rounded-lg" />
            <button className="btn btn-blue mt-3 w-full">Close</button>
          </>
        )}
      </dialog>
    </>
  );
}
