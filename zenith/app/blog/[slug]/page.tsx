import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import BrochureCard from "@/components/BrochureCard";
import { Inline } from "@/components/Prose";
import { posts, getPost, fmtPostDate } from "@/data/posts";
import { getCourse } from "@/data/courses";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { title: post.title, description: post.description, type: "article", publishedTime: post.date },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = post.relatedCourses.map(getCourse).filter(Boolean);
  const morePosts = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: "Zenith Safety Solutions", url: "https://zss.co.in" },
    publisher: { "@type": "Organization", name: "Zenith Safety Solutions", logo: { "@type": "ImageObject", url: "https://www.zss.co.in/assets/images/logo/logo-dark.png" } },
    mainEntityOfPage: `https://zss.co.in/blog/${post.slug}`,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://zss.co.in/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://zss.co.in/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://zss.co.in/blog/${post.slug}` },
    ],
  };

  return (
    <>
      <main className="mx-auto max-w-[1080px] px-6 pb-24 pt-32">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

        <nav aria-label="Breadcrumb" className="text-[13px] text-3">
          <Link href="/" className="hover:text-app">Home</Link> <span className="mx-1.5">/</span>
          <Link href="/blog" className="hover:text-app">Blog</Link> <span className="mx-1.5">/</span>
          <span>{post.category}</span>
        </nav>

        <article className="mx-auto mt-8 grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="min-w-0">
            <header>
              <div className="flex flex-wrap items-center gap-3 text-[13px]">
                <span className="rounded-full px-3 py-1 font-semibold text-white" style={{ background: "#6E56CF" }}>{post.category}</span>
                <span className="text-2">{fmtPostDate(post.date)}</span>
                <span className="text-3">· {post.readMins} min read</span>
              </div>
              <h1 className="display mt-5 text-[clamp(28px,4.4vw,46px)] font-bold leading-[1.08] tracking-[-0.03em] text-app">
                {post.title}
              </h1>
              <p className="mt-4 text-[17px] leading-relaxed text-2">{post.description}</p>
              <div className="mt-6 h-px w-full" style={{ background: "var(--border)" }} />
            </header>

            {post.sections.map((s, i) => (
              <section key={i} className="mt-9">
                {s.h && <h2 className="display text-[clamp(20px,2.6vw,27px)] font-bold tracking-[-0.02em] text-app">{s.h}</h2>}
                {s.p?.map((para, j) => (
                  <p key={j} className="mt-4 text-[16px] leading-[1.75] text-2">
                    <Inline text={para} />
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-4 space-y-3">
                    {s.list.map((item, j) => (
                      <li key={j} className="flex gap-3 text-[15.5px] leading-[1.65] text-2">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--color-sky)" }} />
                        <span><Inline text={item} /></span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* bottom CTA */}
            <div className="mt-12 rounded-[22px] p-8 text-white" style={{ background: "linear-gradient(135deg, #3E63DD, #6E56CF)" }}>
              <div className="display text-[22px] font-bold">Ready to stop reading and start?</div>
              <p className="mt-2 max-w-[52ch] text-[14.5px] text-white/85">
                Free counselling, honest answers, and a plan matched to your education and budget — in one conversation.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/login" className="rounded-full bg-white px-6 py-3 text-[14.5px] font-semibold" style={{ color: "#6E56CF" }}>
                  Get my free career report
                </Link>
                <a href="https://wa.me/919585252099" className="rounded-full border border-white/40 px-6 py-3 text-[14.5px] font-medium text-white">
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>

          {/* sidebar */}
          <aside className="space-y-5 lg:pt-2">
            <div className="rounded-[22px] border bd bg-card p-6">
              <div className="mono text-[11px] tracking-[0.12em] text-3">COURSES MENTIONED</div>
              <div className="mt-4 space-y-3">
                {related.map((c) => c && (
                  <Link key={c.slug} href={`/courses/${c.slug}`} className="lift block rounded-xl border bd bg-cardAlt p-4">
                    <div className="text-[14.5px] font-semibold text-app">{c.title}</div>
                    <div className="mono mt-1 text-[12px] text-3">{c.duration} · {c.demand} demand</div>
                  </Link>
                ))}
              </div>
            </div>
            <BrochureCard compact />
          </aside>
        </article>

        {/* more posts */}
        <section className="mt-16">
          <h2 className="display text-[22px] font-bold tracking-[-0.02em] text-app">Keep reading</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {morePosts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="lift rounded-2xl border bd bg-card p-5">
                <div className="text-[12px] font-semibold" style={{ color: "var(--color-violet)" }}>{p.category}</div>
                <h3 className="mt-2 text-[15.5px] font-semibold leading-snug text-app">{p.title}</h3>
                <div className="mt-2.5 text-[12.5px] text-3">{p.readMins} min read</div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
