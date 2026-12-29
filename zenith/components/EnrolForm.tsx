"use client";

import { QRCodeSVG } from "qrcode.react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Sign from "./Sign";
import { courses, getCourse, trackMeta, type Track } from "@/data/courses";
import { signOf } from "@/data/fields";
import { getContact, getCoupon, saveContact, sendLead, validPhone } from "@/lib/lead";
import { booking, site, whatsapp } from "@/lib/site";

const starts = ["As soon as possible", "Next month", "Later, I am planning"];
const tracks = Object.keys(trackMeta) as Track[];

export default function EnrolForm() {
  const params = useSearchParams();
  const [slug, setSlug] = useState(getCourse(params.get("course") ?? "")?.slug ?? "");
  const [mode, setMode] = useState("");
  const [start, setStart] = useState(starts[0]);
  const [f, setF] = useState({ name: "", whatsapp: "" });
  const [error, setError] = useState<"course" | "name" | "whatsapp" | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const done = useRef<HTMLHeadingElement>(null);

  // Someone who already gave their details on another form shouldn't retype them.
  useEffect(() => {
    const known = getContact();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- session storage is only readable after mount
    if (known) setF((now) => (now.name || now.whatsapp ? now : known));
  }, []);
  useEffect(() => {
    if (state === "sent" || state === "failed") {
      window.scrollTo({ top: 0 });
      done.current?.focus();
    }
  }, [state]);

  const course = getCourse(slug);
  const modes = course ? [/online/i.test(course.mode) && "Online", /classroom/i.test(course.mode) && "Classroom in Trichy"].filter((m) => m !== false) : [];
  const chosen = modes.includes(mode) ? mode : modes[0] ?? "";
  const put = (k: keyof typeof f) => (e: { target: { value: string } }) => { setF({ ...f, [k]: e.target.value }); setError(null); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const bad = !course ? "course" : !f.name.trim() ? "name" : !validPhone(f.whatsapp) ? "whatsapp" : null;
    if (bad) {
      setError(bad);
      document.getElementById(`enrol-${bad}`)?.focus();
      return;
    }
    setState("sending");
    saveContact(f);
    const ok = await sendLead({ ...f, interest: course!.title, message: `${chosen}. Start: ${start}.`, coupon: getCoupon(), source: "enrol" });
    setState(ok ? "sent" : "failed");
  };

  if (course && (state === "sent" || state === "failed")) {
    const coupon = getCoupon();
    const text = `Hi Zenith, I'm ${f.name.trim()} and I want to enrol in ${course.title}. Mode: ${chosen}. Start: ${start}.${coupon ? ` My quiz coupon is ${coupon}.` : ""}`;
    const upi = booking && `upi://pay?${new URLSearchParams({ pa: booking.upiId, pn: site.name, am: String(booking.fee), cu: "INR", tn: `Seat: ${course.title}`.slice(0, 50) }).toString().replace(/\+/g, "%20")}`;
    return (
      <div className="max-w-[760px]">
        <Sign sign={signOf(course)} size={96} />
        <h1 ref={done} tabIndex={-1} className="h2 mt-6 outline-none">
          {state === "sent" ? `${f.name.trim().split(" ")[0]}, your enrolment request is in` : "One tap left to enrol"}
        </h1>
        <p className="lead mt-4 text-soft">
          {state === "sent"
            ? `${course.title}, ${chosen.toLowerCase()}. An advisor will message ${f.whatsapp} with the fee and your batch date.`
            : `Send your request for ${course.title} on WhatsApp. It is already written, so just press send.`}
        </p>
        {booking && upi && state === "sent" && (
          <div className="panel mt-8 grid items-center gap-6 p-6 sm:grid-cols-[1fr_auto]">
            <div>
              <h2 className="h3">Hold your seat with ₹{booking.fee.toLocaleString("en-IN")}</h2>
              <p className="mt-2 text-soft">Pay by any UPI app to {booking.upiId}, then send us the screenshot on WhatsApp. We confirm your seat once we see the payment.</p>
              <a href={upi} className="btn btn-blue mt-5 sm:hidden">Pay with a UPI app</a>
            </div>
            <div className="hidden rounded-lg bg-white p-3 sm:block"><QRCodeSVG value={upi} size={152} title="UPI payment code" /></div>
          </div>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsapp(text)} className={`btn ${state === "failed" || !booking ? "btn-blue" : "btn-line"}`}>{state === "sent" ? "Continue on WhatsApp" : "Send on WhatsApp"}</a>
          <a href={`tel:${site.phone}`} className="btn btn-line">Call {site.phoneLabel}</a>
        </div>
      </div>
    );
  }

  const err = (k: typeof error, text: string) => error === k && <p id="enrol-error" role="alert" className="mt-1.5 text-[15px] font-semibold">{text}</p>;
  const described = (k: typeof error) => (error === k ? "enrol-error" : undefined);
  const radios = (name: string, legend: string, options: string[], value: string, set: (v: string) => void) => (
    <fieldset>
      <legend className="label">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="chip has-[:checked]:border-blue has-[:checked]:bg-blue has-[:checked]:text-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent">
            <input type="radio" name={name} checked={value === o} onChange={() => set(o)} className="sr-only" />{o}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
      <div>
        <h1 className="h2">{course ? `Enrol in ${course.title}` : "Enrol in a course"}</h1>
        <p className="mt-3 text-soft">It takes under a minute, and you pay nothing now.</p>
        <form onSubmit={submit} noValidate className="mt-8 space-y-6">
          <div>
            <label htmlFor="enrol-course" className="label">Course</label>
            <select id="enrol-course" value={slug} onChange={(e) => { setSlug(e.target.value); setError(null); }} aria-invalid={error === "course"} aria-describedby={described("course")} className="input">
              <option value="">Choose a course</option>
              {tracks.map((t) => <optgroup key={t} label={trackMeta[t].label}>{courses.filter((c) => c.track === t).map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}</optgroup>)}
            </select>
            {err("course", "Please choose a course.")}
          </div>
          {modes.length > 1 && radios("mode", "How do you want to study?", modes, chosen, setMode)}
          {radios("start", "When do you want to start?", starts, start, setStart)}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="enrol-name" className="label">Full name</label>
              <input id="enrol-name" autoComplete="name" value={f.name} onChange={put("name")} aria-invalid={error === "name"} aria-describedby={described("name")} className="input" />
              {err("name", "Please enter your name.")}
            </div>
            <div>
              <label htmlFor="enrol-whatsapp" className="label">WhatsApp number</label>
              <input id="enrol-whatsapp" type="tel" autoComplete="tel" value={f.whatsapp} onChange={put("whatsapp")} aria-invalid={error === "whatsapp"} aria-describedby={described("whatsapp")} className="input" />
              {err("whatsapp", "Please enter a full phone number.")}
            </div>
          </div>
          <button disabled={state === "sending"} className="btn btn-blue w-full !min-h-[58px] !text-[19px]">{state === "sending" ? "Sending…" : "Enrol now"}</button>
        </form>
      </div>
      <aside className="self-start rounded-2xl bg-alt p-7">
        {course && (
          <div className="mb-7 flex items-center gap-5">
            <Sign sign={signOf(course)} size={80} />
            <div><p className="h3">{course.title}</p><p className="mt-1 text-soft">{/contact/i.test(course.duration) ? "Ask for dates" : course.duration}, {course.mode.toLowerCase()}</p></div>
          </div>
        )}
        <h2 className="h3">What happens next</h2>
        <ol className="mt-3 space-y-3 text-soft">
          <li>1. We message you with the exact fee and the next batch date.</li>
          <li>2. You decide. There is no charge for asking.</li>
          <li>3. You confirm, and your seat is booked.</li>
        </ol>
        {course && <p className="mt-6 border-t border-line pt-5 text-soft"><b className="text-ink">Who can join:</b> {course.eligibility}</p>}
      </aside>
    </div>
  );
}
