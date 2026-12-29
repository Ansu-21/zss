"use client";

import Link from "next/link";
import { enrolHref } from "@/lib/site";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { site, whatsapp } from "@/lib/site";

const links = [
  ["/courses", "Courses"],
  ["/plan", "Fees and eligibility"],
  ["/industrial-training", "For companies"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const current = (href: string) => (pathname.startsWith(href) ? "page" : undefined);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Zenith Safety Solutions home"><Logo /></Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-[16px] font-semibold lg:flex">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={current(href)} className="border-b-[3px] border-transparent pb-1 pt-2 hover:text-accent aria-[current=page]:border-accent">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {pathname !== "/enrol" && <Link href={enrolHref(pathname.match(/^\/courses\/([^/]+)/)?.[1])} className="btn btn-blue hidden lg:inline-flex">Enrol now</Link>}
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} className="grid h-11 w-11 place-items-center lg:hidden">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" aria-hidden="true"><path d={open ? "M18 6 6 18M6 6l12 12" : "M3 6h18M3 12h18M3 18h18"} /></svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="menu" className="fixed inset-x-0 bottom-0 top-[77px] overflow-y-auto bg-bg pb-28 lg:hidden">
          <nav aria-label="Mobile" className="wrap pt-3">
            {[...links, ["/gallery", "Gallery"], ["/login", "Get a career plan"], ["/quiz", "Safety quiz"]].map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={current(href)} className="block border-b border-line pb-3 pt-4 text-[22px] font-bold aria-[current=page]:text-accent">{label}</Link>
            ))}
            <div className="mt-7 grid gap-3">
              <Link href="/enrol" onClick={() => setOpen(false)} className="btn btn-blue">Enrol now</Link>
              <a href={whatsapp()} className="btn btn-line text-accent">WhatsApp {site.phoneLabel}</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
