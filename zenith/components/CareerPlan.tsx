"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { saveContact, saveReport, sendLead, validPhone } from "@/lib/lead";
import { recommend, type Edu, eduLevels } from "@/lib/recommend";

const steps = [
  { key: "education", q: "What have you completed?", opts: [...eduLevels] as string[] },
  { key: "experience", q: "How much work experience do you have?", opts: ["None yet", "Up to 2 years", "2 to 5 years", "More than 5 years"] },
  { key: "interest", q: "Which kind of work interests you?", opts: ["Fire and safety", "Factories, oil and gas", "Construction", "Not sure yet"] },
  { key: "abroad", q: "Do you want to work abroad?", opts: ["Yes, that is the goal", "Maybe later", "India only"] },
];

function suggest(a: Record<string, string>): string[] {
  if (a.abroad === "Yes, that is the goal") return recommend(a.education as Edu, "A job in the Gulf").slugs;
  if (a.education === "Engineering or degree" && a.experience === "More than 5 years") return recommend("Engineering or degree", "Move into HSE management").slugs;
  if (a.interest === "Construction") return ["diploma-construction-safety", "osha-30-construction", "cert-scaffolding-inspector"];
  if (a.interest === "Fire and safety") return ["diploma-fire-safety", "iosh-managing-safely", "cert-fire-technician"];
  return ["diploma-industrial-safety", "iosh-managing-safely", "osha-30-general"];
}

export default function CareerPlan() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState<Record<string, string>>({});
  const [f, setF] = useState({ name: "", whatsapp: "", email: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const asking = step < steps.length;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim()) return setError("Please enter your name.");
    if (!validPhone(f.whatsapp)) return setError("Please enter a full phone number.");
    setBusy(true);
    saveContact(f);
    const lead = {
      ...f,
      education: ans.education,
      experience: ans.experience,
      interest: ans.interest,
      gulfInterest: ans.abroad === "Yes, that is the goal",
      recommendedCourses: suggest(ans),
    };
    const delivered = await sendLead({ ...lead, source: "career-plan" });
    saveReport({ ...lead, delivered });
    router.push("/report");
  };

  return (
    <div className="wrap !max-w-[720px] py-14 lg:py-20">
      <p className="font-bold text-soft">Step {step + 1} of {steps.length + 1}</p>
      <div className="mt-3 grid grid-cols-5 gap-1.5" aria-hidden="true">
        {[...steps, 0].map((_, i) => <span key={i} className={`h-2 rounded-full ${i <= step ? "bg-blue dark:bg-accent" : "bg-line"}`} />)}
      </div>

      {asking ? (
        <div className="mt-10">
          <h1 className="h2">{steps[step].q}</h1>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {steps[step].opts.map((o) => (
              <button key={o} aria-pressed={ans[steps[step].key] === o} onClick={() => { setAns({ ...ans, [steps[step].key]: o }); setStep(step + 1); }} className="chip !min-h-[68px] !px-5 text-left !text-[18px]">{o}</button>
            ))}
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-10 space-y-5">
          <h1 className="h2">Who is this plan for?</h1>
          <p className="text-soft">We show your plan on the next page and send these details to an advisor, who will follow up on WhatsApp.</p>
          {([["name", "Full name", "text", "name"], ["whatsapp", "WhatsApp number", "tel", "tel"], ["email", "Email (optional)", "email", "email"]] as const).map(([k, label, type, auto]) => (
            <div key={k}>
              <label htmlFor={`plan-${k}`} className="label">{label}</label>
              <input id={`plan-${k}`} type={type} autoComplete={auto} value={f[k]} onChange={(e) => { setF({ ...f, [k]: e.target.value }); setError(""); }} className="input" />
            </div>
          ))}
          {error && <p role="alert" className="font-bold">{error}</p>}
          <button disabled={busy} className="btn btn-blue w-full">{busy ? "Preparing…" : "Show my plan"}</button>
        </form>
      )}
      {step > 0 && <button onClick={() => setStep(step - 1)} className="link mt-8">Back</button>}
    </div>
  );
}
