import { courses, getCourse, trackMeta } from "@/data/courses";
import { notFound } from "next/navigation";
import Link from "next/link";
import CourseTracker from "@/components/CourseTracker";
import EnquiryForm from "@/components/EnquiryForm";
import Footer from "@/components/Footer";
import Sign from "@/components/Sign";
import { signOf } from "@/data/fields";
import { enrolHref, whatsapp } from "@/lib/site";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCourse(slug);
  if (!c) return {};
  return {
    title: `${c.title} Course in Trichy and Online`,
    description: `${c.title}: ${c.short} See duration, eligibility, syllabus and the jobs it leads to, including ${c.outcomes.slice(0, 2).join(" and ")}.`,
    alternates: { canonical: `/courses/${slug}` },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCourse(slug);
  if (!c) notFound();

  const related = c.related.map(getCourse).filter(Boolean);
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.title,
    description: c.blurb,
    url: `https://zss.co.in/courses/${c.slug}`,
    provider: { "@type": "EducationalOrganization", name: "Zenith Safety Solutions", sameAs: "https://zss.co.in" },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: [/online/i.test(c.mode) && "online", /classroom/i.test(c.mode) && "onsite"].filter(Boolean),
      location: { "@type": "Place", name: "Zenith Safety Solutions, Trichy", address: "Trichy, Tamil Nadu, India" },
    },
    occupationalCredentialAwarded: c.level || c.title,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://zss.co.in/" },
      { "@type": "ListItem", position: 2, name: "Courses", item: "https://zss.co.in/courses" },
      { "@type": "ListItem", position: 3, name: c.title, item: `https://zss.co.in/courses/${c.slug}` },
    ],
  };
  const faqSchema = c.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  const askDates = /contact/i.test(c.duration);
  const facts = [
    ["Duration", askDates ? "Ask for dates" : c.duration],
    ["Mode", c.mode],
    ["Level", c.level || trackMeta[c.track].label],
    ["Indicative salary*", `₹${c.salaryLow} to ${c.salaryHigh} lakh a year`],
  ];
  const ask = `Hi Zenith, I'd like the fee and next batch date for ${c.title}.`;

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <CourseTracker slug={c.slug} />

      <section className="on-blue">
        <div className="wrap grid items-center gap-8 py-10 lg:grid-cols-[1fr_320px] lg:gap-16 lg:py-16">
          <div>
            <nav aria-label="Breadcrumb" className="mb-6 text-[16px] text-white/85">
              <Link href="/courses" className="underline underline-offset-4">Courses</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href={`/courses?track=${c.track}`} className="underline underline-offset-4">{trackMeta[c.track].label}</Link>
            </nav>
            <Sign sign={signOf(c)} size={88} className="mb-5 lg:hidden" />
            <h1 className="h1 max-w-[17ch]">{c.title}</h1>
            <p className="lead mt-5 text-white/90">{c.short}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={enrolHref(c.slug)} className="btn btn-hi">Enrol now</Link>
              <a href={whatsapp(ask)} className="btn btn-line">Ask for the fee</a>
            </div>
          </div>
          <Sign sign={signOf(c)} size={320} className="hidden lg:block" />
        </div>
      </section>

      <section className="bg-alt">
        <dl className="wrap grid grid-cols-2 gap-x-8 gap-y-6 py-8 lg:grid-cols-4">
          {facts.map(([k, v]) => <div key={k}><dt className="text-[16px] text-soft">{k}</dt><dd className="text-[19px] font-bold leading-snug">{v}</dd></div>)}
        </dl>
      </section>

      <div className="wrap band grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="space-y-14">
          <section>
            <h2 className="h2">About this course</h2>
            <p className="lead mt-4 text-soft">{c.blurb}</p>
          </section>
          <section>
            <h2 className="h2">What you will learn</h2>
            <ul className="mt-5 border-t border-line">{c.curriculum.map((x) => <li key={x} className="border-b border-line pb-3 pt-4 text-[19px] font-semibold">{x}</li>)}</ul>
          </section>
          <section>
            <h2 className="h2">Common questions</h2>
            <div className="mt-5">{c.faqs.map((f) => <details key={f.q} className="faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
          </section>
        </div>
        <aside className="space-y-10 lg:pt-2">
          <section>
            <h2 className="h3">Who can join</h2>
            <p className="mt-2 text-soft">{c.eligibility}</p>
          </section>
          <section>
            <h2 className="h3">Jobs it leads to</h2>
            <ul className="mt-2 space-y-1 text-soft">{c.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
          </section>
          <section>
            <h2 className="h3">Our advice</h2>
            <p className="mt-2 text-soft">
              {c.gulf
                ? "A good choice if you are aiming for the Gulf. Check the job postings you want first, and talk to us about placement early."
                : "A solid start for work in India. Add an international certificate when you are ready to look abroad."}
            </p>
            <Link href="/plan#compare" className="link mt-3 inline-block">Compare with other courses</Link>
          </section>
          <Link href={enrolHref(c.slug)} className="btn btn-blue w-full">Enrol in this course</Link>
        </aside>
      </div>

      <section id="enquire" className="band bg-alt">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="h2">Ask about this course</h2>
            <p className="mt-4 max-w-[40ch] text-soft">Fees, batch dates, or whether it suits you. We reply on WhatsApp.</p>
          </div>
          <EnquiryForm source={`course-${c.slug}`} course={c.title} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="band">
          <div className="wrap">
            <h2 className="h2">Related courses</h2>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {related.map((r) => r && (
                <Link key={r.slug} href={`/courses/${r.slug}`} className="panel flex items-center gap-5 p-5">
                  <Sign sign={signOf(r)} size={64} />
                  <span><span className="h3 block">{r.title}</span><span className="mt-0.5 block text-[16px] leading-snug text-soft">{r.short}</span></span>
                </Link>
              ))}
            </div>
            <p className="mt-10 text-[15px] text-soft">*Salary figures are indicative and not a promise. What you earn depends on your experience, employer and location.</p>
          </div>
        </section>
      )}
      <Footer />
    </main>
  );
}
