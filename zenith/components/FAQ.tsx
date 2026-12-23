import { site } from "@/lib/site";

const faqs = [
  { q: "Who can join a safety course?", a: "Diplomas and certificates are open to 10th and 12th pass, ITI, diploma and degree holders. IOSH Managing Safely and OSHA 30 have no entry requirement either." },
  { q: "Are the courses online or in a classroom?", a: "Most are available both ways: online, or at our centre in Trichy. OSHA 30 and OTHM run online. Each course page shows its mode." },
  { q: "Are the certificates recognised in the Gulf?", a: "IOSH, OSHA, OTHM and ISO are international names that employers in the UAE, Qatar, Saudi Arabia, Oman and Kuwait know. Individual employers and projects set their own requirements, so check the job posting before you choose, or ask us to look at it with you." },
  { q: "How long does a course take?", a: "Short certificates take one to four days, IOSH Managing Safely takes three days, and diplomas take one month. Degree-level diplomas take longer; ask us for the current schedule." },
  { q: "Do you help with finding a job?", a: "Yes. We help with your résumé, interview preparation and placement guidance for India and the Gulf. We cannot promise a job, and you should be careful of anyone who does." },
  { q: "What does a course cost?", a: "Fees depend on the course and on whether you study online or in class. Message us for the exact figure, and use the instalment planner on the fees page to see what it means per month." },
  { q: "Where are you?", a: `${site.address.join(", ")}. We have trained here since 2013.` },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FAQ() {
  return (
    <section id="faq" className="band bg-alt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="h2 max-w-[14ch]">Questions people ask before joining</h2>
        <div>
          {faqs.map((f) => <details key={f.q} className="faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </div>
    </section>
  );
}
