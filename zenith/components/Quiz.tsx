"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { saveCoupon } from "@/lib/lead";
import { enrolHref, site, whatsapp } from "@/lib/site";
import Sign from "./Sign";

type Q = { q: string; options: string[]; answer: number };

const questions: Q[] = [
  { q: "What does the 'S' in HSE stand for?", options: ["Standard", "Safety", "System", "Site"], answer: 1 },
  { q: "What should you do first when you discover a fire?", options: ["Run", "Raise the alarm", "Take a photo", "Open windows"], answer: 1 },
  { q: "Which document identifies workplace hazards and their risks?", options: ["Invoice", "HIRA / Risk Assessment", "Resume", "Timesheet"], answer: 1 },
  { q: "What does PPE stand for?", options: ["Process Plant Engineering", "Public Power Energy", "Personal Protective Equipment", "Primary Permit Entry"], answer: 2 },
  { q: "What does a confined space permit mainly control?", options: ["The air inside and who enters", "Noise", "Lighting", "Parking"], answer: 0 },
];

const prizes = [
  { label: "20% OFF", weight: 30, color: "#0b5cbd" },
  { label: "Free study kit", weight: 25, color: "#00794a" },
  { label: "10% OFF", weight: 30, color: "#c4122f" },
  { label: "Free 1:1 counselling", weight: 15, color: "#07336d" },
];

function makeCoupon(name: string) {
  const initials = name.trim().split(/\s+/).map((w) => w[0]?.toUpperCase() || "").join("").slice(0, 3) || "ZSS";
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ZSS-${initials}-${rand}`;
}

export default function Quiz() {
  const [stage, setStage] = useState<"intro" | "name" | "quiz" | "wheel" | "done" | "blocked">("intro");
  const [name, setName] = useState("");
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [coupon, setCoupon] = useState("");
  const [prize, setPrize] = useState<typeof prizes[number] | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [rot, setRot] = useState(0);

  useEffect(() => {
    fetch("/api/quiz").then((r) => r.json()).then((d) => { if (d.played) setStage("blocked"); }).catch(() => {});
  }, []);

  const answer = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    const correct = i === questions[qi].answer;
    if (correct) setScore((s) => s + 1);
    setTimeout(() => {
      if (qi < questions.length - 1) { setQi(qi + 1); setPicked(null); }
      else {
        const finalScore = score + (correct ? 1 : 0);
        if (finalScore >= 3) setStage("wheel");
        else {
          const c = makeCoupon(name);
          setCoupon(c);
          fetch("/api/quiz", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, score: finalScore, prize: "none", coupon: c }) }).catch(() => {});
          setStage("done");
        }
      }
    }, 900);
  };

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    // weighted pick
    const total = prizes.reduce((a, p) => a + p.weight, 0);
    let r = Math.random() * total, idx = 0;
    for (let i = 0; i < prizes.length; i++) { if (r < prizes[i].weight) { idx = i; break; } r -= prizes[i].weight; }
    const seg = 360 / prizes.length;
    const target = 360 * 5 + (360 - (idx * seg + seg / 2));
    setRot(target);
    setTimeout(() => {
      const c = makeCoupon(name);
      setPrize(prizes[idx]); setCoupon(c); saveCoupon(c); setSpinning(false); setStage("done");
      fetch("/api/quiz", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, score: score, prize: prizes[idx].label, coupon: c }) }).catch(() => {});
    }, 4200);
  };


  const first = name.trim().split(" ")[0];
  const q = questions[qi];

  return (
    <div className="wrap !max-w-[760px] min-h-[70vh] py-14 lg:py-20">
      {stage === "intro" && (
        <>
          <Sign sign={["warn", "eye"]} size={150} />
          <h1 className="h1 mt-7">Can you spot the hazard?</h1>
          <p className="lead mt-5 text-soft">Five questions. Get three right and spin the wheel for a course discount, a study kit or a counselling session. One try per person.</p>
          <button onClick={() => setStage("name")} className="btn btn-blue mt-8">Start the quiz</button>
        </>
      )}

      {stage === "blocked" && (
        <>
          <h1 className="h2">You have already played</h1>
          <p className="lead mt-4 text-soft">It is one try per person. If you have a question about a course, we are happy to help.</p>
          <a href={whatsapp()} className="btn btn-blue mt-7">Chat on WhatsApp</a>
        </>
      )}

      {stage === "name" && (
        <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) setStage("quiz"); }}>
          <h1 className="h2">First, your name</h1>
          <p className="mt-3 text-soft">We print it on your coupon if you win.</p>
          <label htmlFor="quiz-name" className="label mt-7">Full name</label>
          <input id="quiz-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="input" />
          <button disabled={!name.trim()} className="btn btn-blue mt-5">Begin</button>
        </form>
      )}

      {stage === "quiz" && (
        <>
          <p className="font-bold text-soft">Question {qi + 1} of {questions.length}, {score} right so far</p>
          <h1 className="h2 mt-4">{q.q}</h1>
          <div className="mt-8 grid gap-3">
            {q.options.map((o, i) => {
              const right = picked !== null && i === q.answer;
              const wrong = picked === i && i !== q.answer;
              return (
                <button key={o} onClick={() => answer(i)} disabled={picked !== null} className={`chip flex !min-h-[64px] items-center justify-between !px-5 text-left !text-[18px] ${right ? "!border-safe !bg-safe !text-white" : wrong ? "!border-[var(--sign-red)] !bg-[var(--sign-red)] !text-white" : ""}`}>
                  {o}{right && <span>Right</span>}{wrong && <span>Not this one</span>}
                </button>
              );
            })}
          </div>
        </>
      )}

      {stage === "wheel" && (
        <div className="text-center">
          <h1 className="h2">Well done, {first}</h1>
          <p className="mt-3 text-soft">You got {score} out of {questions.length}. Spin for your reward.</p>
          <div className="relative mx-auto mt-10 h-[300px] w-[300px]">
            <svg viewBox="0 0 24 20" className="absolute -top-3 left-1/2 z-10 h-7 w-8 -translate-x-1/2" aria-hidden="true"><path d="M1 1h22L12 19Z" fill="var(--hi)" stroke="var(--hi-ink)" strokeWidth="2" /></svg>
            <div className="relative h-full w-full rounded-full transition-transform duration-[4000ms] ease-out" style={{ transform: `rotate(${rot}deg)`, background: `conic-gradient(${prizes.map((p, i) => `${p.color} ${i * 90}deg ${(i + 1) * 90}deg`).join(", ")})` }}>
              {prizes.map((p, i) => (
                <div key={p.label} className="pointer-events-none absolute inset-0 flex justify-center pt-9" style={{ transform: `rotate(${i * 90 + 45}deg)` }}><span className="h-fit max-w-[110px] text-[16px] font-bold leading-tight text-white">{p.label}</span></div>
              ))}
            </div>
          </div>
          <button onClick={spin} disabled={spinning} className="btn btn-blue mt-9">{spinning ? "Spinning…" : "Spin the wheel"}</button>
        </div>
      )}

      {stage === "done" && (prize ? (
        <>
          <h1 className="h2">You won: {prize.label}</h1>
          <p className="lead mt-4 text-soft">Show this coupon when you enrol.</p>
          <p className="my-8 w-fit rounded-xl border-[3px] border-dashed border-accent px-8 pb-4 pt-6 text-[clamp(26px,5vw,40px)] font-extrabold leading-none tracking-wide">{coupon}</p>
          <div className="flex flex-wrap gap-3">
          <Link href={enrolHref()} className="btn btn-blue">Enrol and use it</Link>
          <a href={whatsapp(`Hi Zenith, I won "${prize.label}" in the safety quiz. My coupon is ${coupon} and my name is ${name}.`)} className="btn btn-line">Claim on WhatsApp</a>
          </div>
        </>
      ) : (
        <>
          <h1 className="h2">Good try, {first}</h1>
          <p className="lead mt-4 text-soft">You got {score} out of {questions.length}, and three wins a reward. Everything in this quiz is covered in the first days of a course.</p>
          <a href={whatsapp("Hi Zenith, I took the safety quiz and would like to know which course to start with.")} className="btn btn-blue mt-7">Ask where to start</a>
          <p className="mt-5 text-soft">Or call {site.phoneLabel}.</p>
        </>
      ))}
    </div>
  );
}
