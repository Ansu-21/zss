"use client";

import { useState } from "react";
import { saveContact, sendLead, validPhone } from "@/lib/lead";
import { whatsapp } from "@/lib/site";

type Props = { source: string; course?: string; messageLabel?: string; button?: string };

export default function EnquiryForm({ source, course, messageLabel = "What would you like to know?", button = "Send enquiry" }: Props) {
  const [f, setF] = useState({ name: "", whatsapp: "", email: "", message: "" });
  const [error, setError] = useState<"name" | "whatsapp" | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const put = (k: keyof typeof f) => (e: { target: { value: string } }) => { setF({ ...f, [k]: e.target.value }); setError(null); };
  const id = (k: string) => `${source}-${k}`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const bad = !f.name.trim() ? "name" : !validPhone(f.whatsapp) ? "whatsapp" : null;
    if (bad) {
      setError(bad);
      document.getElementById(id(bad))?.focus();
      return;
    }
    setState("sending");
    saveContact(f);
    setState((await sendLead({ ...f, interest: course ?? f.message, source })) ? "sent" : "failed");
  };

  if (state === "sent") {
    return (
      <div role="status">
        <h2 className="h2">Thank you, {f.name.trim().split(" ")[0]}</h2>
        <p className="mt-3 text-soft">We have your enquiry and will reply on {f.whatsapp}. If you would rather not wait, message us now.</p>
        <a href={whatsapp(`Hi Zenith, I'm ${f.name}. I just sent an enquiry${course ? ` about ${course}` : ""}.`)} className="btn btn-blue mt-6">Chat on WhatsApp</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div>
        <label htmlFor={id("name")} className="label">Full name</label>
        <input id={id("name")} autoComplete="name" value={f.name} onChange={put("name")} aria-invalid={error === "name"} aria-describedby={error === "name" ? id("error") : undefined} className="input" />
        {error === "name" && <p id={id("error")} role="alert" className="mt-1.5 text-[15px] font-semibold">Please enter your name.</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("whatsapp")} className="label">WhatsApp number</label>
          <input id={id("whatsapp")} type="tel" autoComplete="tel" value={f.whatsapp} onChange={put("whatsapp")} aria-invalid={error === "whatsapp"} aria-describedby={error === "whatsapp" ? id("error") : undefined} className="input" />
          {error === "whatsapp" && <p id={id("error")} role="alert" className="mt-1.5 text-[15px] font-semibold">Please enter a full phone number.</p>}
        </div>
        <div>
          <label htmlFor={id("email")} className="label">Email (optional)</label>
          <input id={id("email")} type="email" autoComplete="email" value={f.email} onChange={put("email")} className="input" />
        </div>
      </div>
      <div>
        <label htmlFor={id("message")} className="label">{messageLabel}</label>
        <textarea id={id("message")} rows={4} value={f.message} onChange={put("message")} className="input resize-y" />
      </div>
      {state === "failed" ? (
        <div role="alert" className="rounded-xl bg-tint p-5">
          <p className="font-bold">Your enquiry did not reach us.</p>
          <p className="mt-1">Nothing is lost. Send it on WhatsApp instead; the message is already written.</p>
          <a href={whatsapp(`Hi Zenith, I'm ${f.name}.${course ? ` I'm asking about ${course}.` : ""} ${f.message}`)} className="btn btn-blue mt-4">Send on WhatsApp</a>
        </div>
      ) : (
        <button disabled={state === "sending"} className="btn btn-blue w-full sm:w-auto">{state === "sending" ? "Sending…" : button}</button>
      )}
    </form>
  );
}
