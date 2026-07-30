"use client";

import { useEffect, useState } from "react";

// WhatsApp-gated brochure download. The number goes to /api/leads
// (source: "brochure") and the PDF opens immediately — no email dance.
// Returning visitors who already unlocked it skip the form.
export default function BrochureCard({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    try { if (localStorage.getItem("zenith-brochure")) setUnlocked(true); } catch {}
  }, []);

  const download = () => {
    const a = document.createElement("a");
    a.href = "/brochure/zenith-brochure.pdf";
    a.download = "Zenith-Safety-Solutions-Brochure.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const submit = () => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) { setErr("Please enter a valid WhatsApp number."); return; }
    setErr("");
    fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), whatsapp: digits, source: "brochure", capturedAt: new Date().toISOString() }),
    }).catch(() => {});
    try { localStorage.setItem("zenith-brochure", "1"); } catch {}
    setUnlocked(true);
    download();
  };

  const inputCls =
    "w-full rounded-xl border bd px-4 py-3 text-[14.5px] text-app outline-none focus:border-[var(--color-violet)]";

  return (
    <div
      className={`rounded-[22px] border bd ${compact ? "p-6" : "p-7 sm:p-9"}`}
      style={{ background: "var(--card)" }}
    >
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white" style={{ background: "var(--color-coral)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3" /></svg>
        </div>
        <div className="min-w-0">
          <div className="display text-[19px] font-bold text-app">Download the brochure</div>
          <p className="mt-1 text-[13.5px] leading-relaxed text-2">
            Every course, the journey, accreditations and contacts — a 2-page PDF made to be forwarded to parents.
          </p>
        </div>
      </div>

      {unlocked ? (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            onClick={download}
            className="rounded-full px-6 py-3 text-[14.5px] font-semibold text-white transition-transform hover:-translate-y-px"
            style={{ background: "var(--color-coral)", boxShadow: "0 14px 30px -12px var(--color-coral)" }}
          >
            Download PDF ↓
          </button>
          <span className="text-[13px] text-3">Saved to your downloads · share it on WhatsApp</span>
        </div>
      ) : (
        <div className="mt-5">
          <div className={`grid gap-3 ${compact ? "" : "sm:grid-cols-[1fr_1.2fr_auto]"}`}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name (optional)"
              autoComplete="name"
              className={inputCls}
              style={{ background: "var(--bg)" }}
            />
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder="WhatsApp number"
              inputMode="tel"
              autoComplete="tel"
              aria-label="WhatsApp number"
              className={inputCls}
              style={{ background: "var(--bg)" }}
            />
            <button
              onClick={submit}
              className="rounded-full px-6 py-3 text-[14.5px] font-semibold text-white transition-transform hover:-translate-y-px"
              style={{ background: "var(--color-coral)", boxShadow: "0 14px 30px -12px var(--color-coral)" }}
            >
              Get the PDF ↓
            </button>
          </div>
          {err && <p className="mt-2 text-[13px]" style={{ color: "var(--color-coral)" }} role="alert">{err}</p>}
          <p className="mt-2.5 text-[12px] text-3">
            We&apos;ll send batch dates and any fee offers to this number — no spam, unsubscribe with one message.
          </p>
        </div>
      )}
    </div>
  );
}
