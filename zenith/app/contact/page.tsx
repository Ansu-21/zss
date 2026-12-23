import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import { site, whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and Directions",
  description: `Call or WhatsApp ${site.phoneLabel}, email ${site.email}, or visit Zenith Safety Solutions on Pudukottai Main Road, Subramaniapuram, Trichy.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const rows = [["Phone and WhatsApp", site.phoneLabel, `tel:${site.phone}`], ["Landline", site.landlineLabel, `tel:${site.landline}`], ["Email", site.email, `mailto:${site.email}`]];
  return (
    <main>
      <PageHead title="Talk to us" text="WhatsApp is the quickest way to reach us. You can also call, visit, or send the form and we will write back.">
        <div className="mt-8"><a href={whatsapp()} className="btn btn-hi">Chat on WhatsApp</a></div>
      </PageHead>
      <section className="band">
        <div className="wrap grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <h2 className="h2 mb-7">Send an enquiry</h2>
            <EnquiryForm source="contact" messageLabel="Which course or career are you interested in?" />
          </div>
          <div>
            <dl>
              {rows.map(([k, v, href]) => (
                <div key={k} className="border-b border-line py-4 first:pt-0"><dt className="text-[16px] text-soft">{k}</dt><dd><a href={href} className="text-[20px] font-bold hover:underline">{v}</a></dd></div>
              ))}
              <div className="py-4"><dt className="text-[16px] text-soft">Address</dt><dd className="text-[18px] font-semibold leading-normal">{site.address.map((l) => <span key={l} className="block">{l}</span>)}</dd></div>
            </dl>
            <iframe title="Map to Zenith Safety Solutions" src={site.map} loading="lazy" className="mt-2 h-72 w-full rounded-2xl border border-line bg-alt" />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
