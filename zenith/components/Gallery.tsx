"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const albums: { title: string; photos: [string, string, number, number][] }[] = [
  { title: "Diploma and IOSH batch, February 2021", photos: [
    ["batch-2021-3", "The February 2021 batch with their trainer", 1024, 768],
    ["batch-2021-1", "Students in the classroom", 1024, 768],
    ["batch-2021-4", "A class in session, seen from the front row", 1024, 768],
    ["batch-2021-2", "Students and trainer in the classroom", 1024, 768],
  ] },
  { title: "First aid practice", photos: [
    ["first-aid-1", "A student practises chest compressions on a training manikin", 1000, 786],
    ["first-aid-3", "The first aid class after their session", 1000, 786],
    ["first-aid-2", "A trainer watches a student practise chest compressions", 675, 1200],
  ] },
  { title: "NEBOSH group, 2020", photos: [["nebosh-2020-1", "The 2020 NEBOSH group at the centre", 1024, 576]] },
  { title: "IOSH class, 2019", photos: [
    ["iosh-2019-1", "A trainer presents to the IOSH class", 448, 356],
    ["iosh-2019-2", "Students share a laugh in class", 448, 356],
    ["iosh-2019-3", "Students listen to the trainer", 448, 356],
  ] },
  { title: "Teachers' Day", photos: [
    ["teachers-day-2", "Students gather for Teachers' Day", 1000, 786],
    ["teachers-day-1", "Cutting the Teachers' Day cake", 1000, 786],
  ] },
];

export default function Gallery() {
  const [open, setOpen] = useState<[string, string, number, number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <div className="space-y-14">
      {albums.map((a) => (
        <section key={a.title}>
          <h2 className="h3 !text-[24px]">{a.title}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {a.photos.map((p) => (
              <li key={p[0]}>
                <button onClick={() => { setOpen(p); dialog.current?.showModal(); }} className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-tint">
                  <Image src={`/images/gallery/${p[0]}.jpg`} alt={p[1]} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <dialog ref={dialog} onClick={() => dialog.current?.close()} aria-label="Photo" className="m-auto max-h-[92vh] max-w-[94vw] rounded-xl bg-card p-3 text-ink backdrop:bg-black/80">
        {open && (
          <>
            <Image src={`/images/gallery/${open[0]}.jpg`} alt="" width={open[2]} height={open[3]} className="max-h-[74vh] w-auto rounded-lg" />
            <p className="mt-3 font-semibold">{open[1]}</p>
            <button className="btn btn-blue mt-3 w-full">Close</button>
          </>
        )}
      </dialog>
    </div>
  );
}
