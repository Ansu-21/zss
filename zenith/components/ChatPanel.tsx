"use client";

import { useEffect, useRef, useState } from "react";
import { CHAT_EVENT, openChat } from "@/lib/chat";
import { sendLead, validPhone } from "@/lib/lead";
import { site, whatsapp } from "@/lib/site";

const interests = ["Diploma course", "IOSH, OSHA or ISO", "A job in the Gulf", "Training for my company", "Just exploring"];

const questions = [
  { key: "name", ask: "Hello. Four short questions and an advisor can take it from there. What is your name?", hint: "Your name" },
  { key: "interest", ask: "What are you interested in?", hint: "" },
  { key: "message", ask: "What are you hoping to do, in a line or two?", hint: "For example, move to a site job in Doha" },
  { key: "whatsapp", ask: "Which WhatsApp number should we reply to?", hint: "+91" },
] as const;

export default function ChatPanel() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState<"asking" | "sending" | "sent" | "failed">("asking");
  const end = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(CHAT_EVENT, show);
    return () => window.removeEventListener(CHAT_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    end.current?.scrollIntoView({ block: "nearest" });
    field.current?.focus();
  }, [open, step, state]);

  const answer = async (raw: string) => {
    const value = raw.trim();
    if (!value) return;
    const last = step === questions.length - 1;
    if (last && !validPhone(value)) return setError("Please enter a full phone number, digits only.");
    const all = [...answers, value];
    setAnswers(all);
    setInput("");
    setError("");
    if (!last) return setStep(step + 1);
    setState("sending");
    const [name, interest, message, phone] = all;
    setState((await sendLead({ name, interest, message, whatsapp: phone, source: "chat" })) ? "sent" : "failed");
  };

  const [name, interest, message] = answers;
  const handoff = whatsapp(`Hi Zenith, I'm ${name}. I'm interested in: ${interest}. ${message}`);
  const bubble = "max-w-[85%] rounded-xl px-4 pb-2 pt-3 text-[16px] leading-snug";

  return (
    <>
      {!open && (
        <button onClick={openChat} className="btn btn-blue fixed bottom-6 right-6 z-[60] !hidden shadow-[0_8px_24px_-8px_rgba(5,36,80,.6)] lg:!inline-flex">Ask an advisor</button>
      )}
      {open && (
        <section role="dialog" aria-label="Ask an advisor" className="fixed inset-x-3 bottom-[76px] z-[70] flex max-h-[min(560px,calc(100dvh-160px))] flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-[0_24px_60px_-20px_rgba(5,36,80,.6)] sm:left-auto sm:right-6 sm:w-[400px] lg:bottom-6">
          <header className="on-blue flex items-center justify-between py-2 pl-5 pr-2">
            <h2 className="pt-1 text-[18px] font-bold">Ask an advisor</h2>
            <button onClick={() => setOpen(false)} aria-label="Close" className="grid h-11 w-11 place-items-center">
              <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {questions.slice(0, step + 1).map((q, i) => (
              <div key={q.key} className="space-y-3">
                <p className={`${bubble} bg-alt`}>{q.ask}</p>
                {answers[i] && <p className={`${bubble} ml-auto w-fit bg-blue text-white`}>{answers[i]}</p>}
              </div>
            ))}
            {step === 1 && (
              <div className="flex flex-wrap gap-2">
                {interests.map((o) => <button key={o} onClick={() => answer(o)} className="chip">{o}</button>)}
              </div>
            )}
            {state === "sending" && <p className={`${bubble} bg-alt`}>Sending your details…</p>}
            {state === "sent" && <p className={`${bubble} bg-alt`}>Thank you. An advisor will message you on WhatsApp. If it is urgent, call {site.phoneLabel}.</p>}
            {state === "failed" && (
              <div className="space-y-3">
                <p className={`${bubble} bg-alt`}>Your details did not reach us. Send them on WhatsApp instead; the message is already written.</p>
                <a href={handoff} className="btn btn-blue w-full">Send on WhatsApp</a>
              </div>
            )}
            <div ref={end} />
          </div>

          {state === "asking" && step !== 1 && (
            <form onSubmit={(e) => { e.preventDefault(); answer(input); }} className="border-t border-line p-3">
              {error && <p role="alert" className="mb-2 text-[15px] font-semibold">{error}</p>}
              <div className="flex gap-2">
                <input ref={field} id="chat-input" aria-label={questions[step].ask} placeholder={questions[step].hint} type={step === 3 ? "tel" : "text"} autoComplete={step === 0 ? "name" : step === 3 ? "tel" : "off"} value={input} onChange={(e) => setInput(e.target.value)} className="input" />
                <button className="btn btn-blue !px-5">Send</button>
              </div>
            </form>
          )}
        </section>
      )}
    </>
  );
}
