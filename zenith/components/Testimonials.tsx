import Image from "next/image";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="h2 max-w-[18ch]">What our students say</h2>
        <div tabIndex={0} role="group" aria-label="Student reviews" className="mt-8 flex snap-x gap-4 max-md:-mx-[18px] max-md:overflow-x-auto max-md:px-[18px] max-md:pb-3 md:mt-10 md:block md:columns-2 md:gap-6">
          {testimonials.map((t) => (
            <figure key={t.name} className="panel flex shrink-0 snap-center flex-col justify-between break-inside-avoid p-6 max-md:w-[84vw] md:mb-6 md:block md:p-7">
              <blockquote className="text-[17px] leading-relaxed md:text-[18px]">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                {t.photo ? <Image src={t.photo} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" /> : <span className="grid h-14 w-14 place-items-center rounded-full bg-tint pt-1 text-[22px] font-bold text-accent" aria-hidden="true">{t.name[0]}</span>}
                <span>
                  <span className="block font-bold">{t.name}</span>
                  <span className="block text-[16px] text-soft">{t.role}, {t.location}. {t.course}.</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
