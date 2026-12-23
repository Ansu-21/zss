import Link from "next/link";
import { whatsapp } from "@/lib/site";

// The last band on most pages: one sentence and two ways forward.
export default function Closing({ title, text, message, primary = ["/login", "Get a career plan"] }: { title: string; text: string; message?: string; primary?: [string, string] }) {
  return (
    <section className="on-blue">
      <div className="wrap band grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="h1 max-w-[17ch]">{title}</h2>
          <p className="lead mt-5 text-white/90">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <a href={whatsapp(message)} className="btn btn-hi">Chat on WhatsApp</a>
          <Link href={primary[0]} className="btn btn-line">{primary[1]}</Link>
        </div>
      </div>
    </section>
  );
}
