import type { Metadata } from "next";
import Image from "next/image";
import Clients from "@/components/Clients";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import Sign from "@/components/Sign";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "About Us: Safety Training in Trichy Since 2013",
  description: "Zenith Safety Solutions opened in Trichy on 1 June 2013. Founded by a retired Indian Air Force officer, we train safety officers for industry in India and the Gulf.",
  alternates: { canonical: "/about" },
};

const mission = [
  ["Teach from experience", "Our trainers and assessors have worked in the fields they teach, and are qualified to train as well."],
  ["Fit the course to the learner", "People of all ages and backgrounds learn here. We listen first, then adapt the training."],
  ["Bring good practice home", "We bring international practice to construction and industry in and around Trichy."],
  ["Stay available", "Technical support from our experts continues through your career, after the course has ended."],
];

export default function AboutPage() {
  return (
    <main>
      <PageHead
        title="Training safety officers in Trichy since 2013"
        text="Zenith Safety Solutions opened on 1 June 2013 to give local industry good technical training in health, safety and environment."
        aside={<Sign sign={["must", "helmet"]} size={260} className="hidden justify-self-end lg:block" />}
      />

      <section className="band">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <h2 className="h2 max-w-[20ch]">An Air Force habit, brought to the classroom</h2>
            <div className="mt-5 max-w-[60ch] space-y-4 text-[18px] text-soft">
              <p>Our founder is a retired officer of the Indian Air Force, where safety is not paperwork. It is the discipline that decides who comes home.</p>
              <p>Zenith was built to carry that standard into every class. We keep reviewing our courses, using what students and employers tell us.</p>
              <p className="font-bold text-ink">Our aim is to lead the world in safety training, and to help create a world without accidents.</p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-tint">
            <Image src="/images/gallery/batch-2021-1.jpg" alt="Students in a Zenith classroom" fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="band bg-alt">
        <div className="wrap">
          <h2 className="h2">How we work</h2>
          <div className="mt-9 grid gap-x-14 sm:grid-cols-2">
            {mission.map(([h, t]) => <div key={h} className="border-t border-line py-6"><h3 className="h3">{h}</h3><p className="mt-2 max-w-[52ch] text-soft">{t}</p></div>)}
          </div>
        </div>
      </section>

      <Testimonials />
      <Clients />
      <Closing title="Come and see us" text="Visit the centre in Subramaniapuram, or message us first. Counselling is free." primary={["/contact", "Get directions"]} />
      <Footer />
    </main>
  );
}
