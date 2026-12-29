import Link from "next/link";
import Logo from "./Logo";
import { fields } from "@/data/fields";
import { site, whatsapp } from "@/lib/site";

const pages = [["/courses", "All courses"], ["/enrol", "Enrol"], ["/plan", "Fees and eligibility"], ["/login", "Get a career plan"], ["/industrial-training", "Training for companies"], ["/about", "About Zenith"], ["/gallery", "Gallery"], ["/quiz", "Safety quiz"], ["/contact", "Contact"]];

export default function Footer() {
  return (
    <footer className="on-blue !bg-deep">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <address className="mt-6 not-italic leading-relaxed text-white/85">{site.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
          <ul className="mt-5 space-y-1.5 font-semibold">
            <li><a className="hover:underline" href={`tel:${site.phone}`}>{site.phoneLabel}</a></li>
            <li><a className="hover:underline" href={`tel:${site.landline}`}>{site.landlineLabel}</a></li>
            <li><a className="hover:underline" href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <a href={whatsapp()} className="btn btn-hi mt-7">Chat on WhatsApp</a>
        </div>
        <nav aria-label="Courses by field">
          <h2 className="text-[17px] font-bold">Courses</h2>
          <ul className="mt-4 space-y-3 text-white/85">{fields.map((f) => <li key={f.id}><Link className="hover:text-white hover:underline" href={`/courses?field=${f.id}`}>{f.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Site">
          <h2 className="text-[17px] font-bold">Zenith</h2>
          <ul className="mt-4 space-y-3 text-white/85">{pages.map(([href, label]) => <li key={href}><Link className="hover:text-white hover:underline" href={href}>{label}</Link></li>)}</ul>
        </nav>
      </div>
      <div className="border-t border-white/20">
        <p className="wrap py-6 text-[15px] text-white/80">© {new Date().getFullYear()} {site.name}, Trichy. Training since 2013.</p>
      </div>
    </footer>
  );
}
