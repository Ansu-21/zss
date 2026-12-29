import Link from "next/link";
import { whatsapp } from "@/lib/site";

// The last band on most pages: one sentence and two ways forward.
export default function Closing({ title, text, message, primary = ["/enrol", "Enrol now"] }: { title: string; text: string; message?: string; primary?: [string, string] }) {
  return (
    <section className="on-blue">
      <div className="wrap band grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="h1 max-w-[17ch]">{title}</h2>
          <p className="lead mt-5 text-white/90">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link href={primary[0]} className="btn btn-hi">{primary[1]}</Link>
          <a href={whatsapp(message)} className="btn btn-line">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
