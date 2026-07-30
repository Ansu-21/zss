import Link from "next/link";
import Footer from "@/components/Footer";
import { posts, fmtPostDate } from "@/data/posts";

export const metadata = {
  title: "Safety Careers Blog — Salaries, Certifications & Gulf Jobs",
  description:
    "Honest guides from Zenith's careers desk: safety officer salaries in the Gulf, IOSH vs NEBOSH vs OSHA, career routes after 12th, and how to land a Gulf safety job from India.",
  alternates: { canonical: "/blog" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://zss.co.in/" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://zss.co.in/blog" },
  ],
};

export default function BlogPage() {
  const [lead, ...rest] = posts;

  return (
    <>
      <main className="mx-auto max-w-[1240px] px-6 pb-24 pt-32">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

        <header className="max-w-[640px]">
          <div className="mono text-[12px] tracking-[0.12em]" style={{ color: "var(--color-violet)" }}>THE CAREERS DESK</div>
          <h1 className="display mt-3 text-[clamp(32px,5vw,56px)] font-bold leading-[1.04] tracking-[-0.03em] text-app">
            The questions you Google at midnight, answered honestly.
          </h1>
          <p className="mt-5 text-[17px] leading-relaxed text-2">
            Salaries, certifications, Gulf routes — written by the same team that counsels students every day. No fluff, no false promises.
          </p>
        </header>

        {/* lead article */}
        <Link
          href={`/blog/${lead.slug}`}
          className="lift mt-12 grid gap-8 overflow-hidden rounded-[26px] border bd p-8 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center"
          style={{ background: "linear-gradient(135deg, var(--color-violet-soft), var(--color-sky-soft))" }}
        >
          <div>
            <div className="flex items-center gap-3 text-[12.5px]">
              <span className="rounded-full px-3 py-1 font-semibold text-white" style={{ background: "#6E56CF" }}>{lead.category}</span>
              <span className="text-2">{fmtPostDate(lead.date)} · {lead.readMins} min read</span>
            </div>
            <h2 className="display mt-4 text-[clamp(24px,3.4vw,38px)] font-bold leading-[1.1] tracking-[-0.02em] text-app">{lead.title}</h2>
            <p className="mt-3 max-w-[60ch] text-[15.5px] leading-relaxed text-2">{lead.description}</p>
            <div className="mt-5 text-[15px] font-semibold" style={{ color: "var(--color-sky)" }}>Read the guide →</div>
          </div>
          <div className="photo hidden aspect-[4/3] rounded-2xl lg:block" aria-hidden />
        </Link>

        {/* the rest */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="lift flex flex-col rounded-[22px] border bd bg-card p-7">
              <div className="flex items-center gap-2.5 text-[12px]">
                <span className="rounded-full border bd px-2.5 py-0.5 font-semibold" style={{ color: "var(--color-violet)" }}>{p.category}</span>
                <span className="text-3">{p.readMins} min</span>
              </div>
              <h2 className="display mt-3.5 text-[19px] font-bold leading-snug text-app">{p.title}</h2>
              <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-2">{p.description.length > 140 ? p.description.slice(0, 137) + "…" : p.description}</p>
              <div className="mt-4 text-[13px] text-3">{fmtPostDate(p.date)}</div>
            </Link>
          ))}
        </div>

        <div className="mt-14 rounded-[26px] border bd bg-card p-9 text-center" data-reveal>
          <h2 className="display mx-auto max-w-[26ch] text-[clamp(20px,2.8vw,28px)] font-bold tracking-[-0.02em] text-app">
            Reading is research. Talking to us is progress.
          </h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/login" className="rounded-full px-7 py-3.5 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5" style={{ background: "var(--color-coral)", boxShadow: "0 18px 40px -14px var(--color-coral)" }}>
              Get my free career report
            </Link>
            <a href="https://wa.me/919585252099" className="rounded-full border bd bg-card px-6 py-3.5 text-[15px] font-medium text-app transition-colors hover:border-[var(--color-violet)]">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
