import type { Metadata } from "next";
import Clients from "@/components/Clients";
import EnquiryForm from "@/components/EnquiryForm";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import Sign from "@/components/Sign";
import type { Glyph, SignKind } from "@/data/fields";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Safety Training for Companies: On-site HSE, Drills and Audits",
  description: "On-site safety training, fire and mock drills, safety audits, compliance programmes and first aid training for factories, plants and construction sites in Tamil Nadu and beyond.",
  alternates: { canonical: "/industrial-training" },
};

const services: [string, string, [SignKind, Glyph]][] = [
  ["On-site safety training", "Practical HSE training at your factory, plant or site, built around your own hazards and processes.", ["must", "helmet"]],
  ["Fire and mock drills", "Emergency response and evacuation practice, so your team has done it before it matters.", ["safe", "exit"]],
  ["Safety audits", "An independent check of your workplace against safety standards, with a clear action report.", ["must", "check"]],
  ["Compliance programmes", "A structured plan to meet statutory requirements and stay ready for inspection.", ["warn", "eye"]],
  ["First aid training", "First aid and emergency care training for your workforce.", ["safe", "cross"]],
  ["Consultancy", "Continuing advice from people who have run safety on working sites.", ["must", "gear"]],
];

const steps = [["We visit", "and look at your workplace, hazards and goals."], ["We plan", "a programme for your industry and your team."], ["We train", "on your site or in our classroom."], ["We follow up", "with audits and advice."]];

export default function IndustrialTrainingPage() {
  return (
    <main>
      <PageHead title="Safety training at your workplace" text="We come to your factory, plant or site and train your people on the hazards they actually face.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#proposal" className="btn btn-hi">Request a proposal</a>
          <a href={`tel:${site.phone}`} className="btn btn-line">Call {site.phoneLabel}</a>
        </div>
      </PageHead>

      <section className="band">
        <div className="wrap">
          <h2 className="h2">What we do for companies</h2>
          <ul className="mt-9 grid gap-x-14 sm:grid-cols-2">
            {services.map(([h, t, sign]) => (
              <li key={h} className="flex items-start gap-6 border-t border-line py-7">
                <Sign sign={sign} size={88} />
                <div><h3 className="h3">{h}</h3><p className="mt-1.5 text-soft">{t}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band bg-alt">
        <div className="wrap">
          <h2 className="h2">How it runs</h2>
          <ol className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([a, b], i) => <li key={a} className="border-t-4 border-blue pt-5"><h3 className="h3">{i + 1}. {a}</h3><p className="mt-1 text-soft">{b.charAt(0).toUpperCase() + b.slice(1)}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="proposal" className="band">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="h2">Request a proposal</h2>
            <p className="mt-4 max-w-[40ch] text-soft">Tell us your company, where the site is, how many people need training and by when.</p>
          </div>
          <EnquiryForm source="company" course="Company training" messageLabel="Company, location, number of people and dates" button="Request a proposal" />
        </div>
      </section>

      <Clients />
      <Footer />
    </main>
  );
}
