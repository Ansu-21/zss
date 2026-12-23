import Image from "next/image";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="h2 max-w-[18ch]">What our students say</h2>
        <div className="mt-10 gap-6 md:columns-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="panel mb-6 break-inside-avoid p-7">
              <blockquote className="text-[18px] leading-relaxed">“{t.quote}”</blockquote>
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
