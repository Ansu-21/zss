"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { openChat } from "@/lib/chat";
import { whatsapp } from "@/lib/site";

const icon = (d: string) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const item = "flex h-16 w-full flex-col items-center justify-center gap-1 text-[13px] font-semibold leading-none text-soft aria-[current=page]:text-accent";

// Bottom bar for phones: two places to look, two ways to talk to someone.
export default function MobileTabBar() {
  const pathname = usePathname();
  const current = (href: string) => (pathname.startsWith(href) ? "page" : undefined);
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="mx-auto grid max-w-[520px] grid-cols-4">
        <Link href="/courses" aria-current={current("/courses")} className={item}>{icon("M4 5h16M4 12h16M4 19h10")}Courses</Link>
        <Link href="/plan" aria-current={current("/plan")} className={item}>{icon("M5 3h14v18H5zM8 7h8M8 12h2M14 12h2M8 16h2M14 16h2")}Fees</Link>
        <button onClick={openChat} className={item}>{icon("M4 4h16v12H10l-5 4v-4H4z")}Ask us</button>
        <a href={whatsapp()} className={item}>{icon("M21 11.500a8.500 8.500 0 0 1-12.600 7.400L3 21l2.100-5.400A8.500 8.500 0 1 1 21 11.500ZM9 8.500c0 4 2.500 6.500 6.500 6.500l.5-2-2-1-1 1c-1-.5-1.500-1-2-2l1-1-1-2z")}WhatsApp</a>
      </div>
    </nav>
  );
}
