// Blog content. Paragraphs support two inline marks:
//   [text](href)  → link (internal or external)
//   **text**      → bold
// Keep answers honest: salary figures are indicative ranges, not promises.

export type PostSection = {
  h?: string;            // h2 heading
  p?: string[];          // paragraphs
  list?: string[];       // bullet list (rendered after paragraphs)
};

export type Post = {
  slug: string;
  title: string;
  description: string;   // meta description + card excerpt
  category: string;
  date: string;          // ISO date
  readMins: number;
  relatedCourses: string[]; // course slugs for the CTA box
  sections: PostSection[];
};

export const posts: Post[] = [
  {
    slug: "safety-officer-salary-gulf-2026",
    title: "Safety Officer Salary in the Gulf (2026): Qatar, UAE & Saudi Arabia",
    description:
      "What safety officers actually earn in Qatar, UAE and Saudi Arabia in 2026 — realistic ranges in QAR, AED, SAR and INR, what moves the number, and the certifications that unlock the higher band.",
    category: "Gulf careers",
    date: "2026-07-14",
    readMins: 7,
    relatedCourses: ["iosh-managing-safely", "osha-30-construction", "diploma-oil-gas-safety"],
    sections: [
      {
        p: [
          "The most common question in our counselling room is not \"which course?\" — it's **\"what will I actually earn there?\"** So here is the honest answer, from placements we've supported and offers our alumni share with us.",
          "One rule before the numbers: Gulf salaries are usually quoted **tax-free**, and many packages include accommodation, transport and an annual flight home. A smaller headline number with full benefits often beats a bigger one without them. Always compare the whole package.",
        ],
      },
      {
        h: "Realistic 2026 ranges by role",
        list: [
          "**Safety Steward / Assistant** (entry, diploma holder): QAR 2,500–4,000 · AED 2,500–4,000 · SAR 2,500–4,500 per month — roughly ₹55k–₹95k.",
          "**Safety Officer** (diploma + IOSH/OSHA, 1–3 yrs): QAR 4,000–7,000 · AED 4,000–7,500 · SAR 4,500–8,000 — roughly ₹90k–₹1.7L.",
          "**HSE Supervisor** (3–6 yrs + international certs): QAR 7,000–12,000 and up — roughly ₹1.6L–₹2.7L.",
          "**HSE Manager** (degree-level diploma, e.g. OTHM L6/IOSH L6): QAR 12,000–20,000+ — ₹2.7L–₹4.5L+.",
        ],
        p: ["These are indicative market ranges, not guarantees — company size, sector (oil & gas pays most), and interview performance move the number significantly."],
      },
      {
        h: "What actually moves your salary band",
        list: [
          "**The certification employers name.** Gulf job posts frequently say \"IOSH/OSHA certified\" outright. Holding [IOSH Managing Safely](/courses/iosh-managing-safely) or [OSHA 30](/courses/osha-30-construction) gets your CV past the first filter.",
          "**Sector.** Oil & gas and large infrastructure pay 30–50% above general construction for the same title. A specialised diploma like [Oil & Gas Safety](/courses/diploma-oil-gas-safety) signals you belong there.",
          "**Verified experience.** Even 12 months of documented site experience in India lifts you a full band. Take the supervisor duties; keep the letters.",
          "**English + reporting skills.** The officer who can write the incident report becomes the supervisor.",
        ],
      },
      {
        h: "The path we recommend",
        p: [
          "Start with the one-month diploma for the recognised base qualification, add IOSH or OSHA for the international signal, then let a placement team work the recruiter network — that combination is what most of our Gulf-placed alumni ran. Want a plan matched to your education and budget? [Check your eligibility and plan fees here](/plan), or get a [free personalised career report](/login).",
        ],
      },
    ],
  },
  {
    slug: "iosh-vs-nebosh-vs-osha",
    title: "IOSH vs NEBOSH vs OSHA: Which Safety Certification Should You Choose?",
    description:
      "The honest comparison Indian safety aspirants need: what IOSH, NEBOSH and OSHA each actually are, what they cost in time and money, and which one fits your career stage.",
    category: "Certifications",
    date: "2026-06-20",
    readMins: 6,
    relatedCourses: ["iosh-managing-safely", "osha-30-general", "othm-level-6"],
    sections: [
      {
        p: [
          "These three names dominate every safety-career conversation, and they're constantly confused with each other. They are **not competitors on one ladder** — they're different tools for different moments in your career.",
        ],
      },
      {
        h: "What each one actually is",
        list: [
          "**IOSH** (UK) — a professional body whose *Managing Safely* course is a [3-day entry credential](/courses/iosh-managing-safely) recognised across the Gulf. Fastest respected signal you can add to a CV.",
          "**NEBOSH** (UK) — an examination board. Its International General Certificate (IGC) is deeper (weeks of study, formal exams) and is often listed for dedicated safety-officer roles.",
          "**OSHA** (US) — the American regulator; the [30-hour outreach courses](/courses/osha-30-general) teach US-standard hazard control, widely requested by American and multinational contractors, especially in construction and oil & gas.",
        ],
      },
      {
        h: "So which one first?",
        p: [
          "**Starting from zero?** IOSH Managing Safely — three days, no prerequisite, instantly recognisable. Pair it with a one-month diploma for the strongest entry profile.",
          "**Targeting US-linked contractors or construction?** Add [OSHA 30 — Construction](/courses/osha-30-construction). Many of our Gulf-placed students carry both IOSH and OSHA; together they cover both hiring cultures.",
          "**Already working in safety and aiming at officer/management roles?** That's when NEBOSH IGC or a degree-level route like [OTHM Level 6](/courses/othm-level-6) earns its cost — OTHM is Ofqual-regulated and maps to HSE-manager positions.",
        ],
      },
      {
        h: "The mistake to avoid",
        p: [
          "Don't spend months and serious money on the heaviest certificate before your first job. Employers hire the person, then fund the next credential. Get employable fast, get on site, and upgrade from a salary — not from savings. Unsure where you fit? [Compare the courses side by side](/plan) or ask us on [WhatsApp](https://wa.me/919585252099).",
        ],
      },
    ],
  },
  {
    slug: "gulf-safety-job-from-india",
    title: "How to Get a Gulf Safety Job from India: The Complete 2026 Roadmap",
    description:
      "Certification, CV, recruiters, visa paperwork — the step-by-step route Indian candidates actually follow to land safety jobs in the UAE, Qatar and Saudi Arabia.",
    category: "Gulf careers",
    date: "2026-05-28",
    readMins: 8,
    relatedCourses: ["iosh-managing-safely", "diploma-oil-gas-safety", "osha-30-construction"],
    sections: [
      {
        p: [
          "Every week someone walks into our Trichy office and says: **\"I want to go to the Gulf. What do I do first?\"** This is the roadmap we give them — no agents' rumours, no shortcuts that don't exist.",
        ],
      },
      {
        h: "Step 1 — Get the credentials employers filter for",
        p: [
          "Gulf HR teams screen CVs by keyword. The combination that passes the filter: a recognised diploma (the base qualification) plus an international certificate — [IOSH Managing Safely](/courses/iosh-managing-safely) or [OSHA 30](/courses/osha-30-construction). Budget one to two months total. If oil & gas is the target, a [specialised diploma](/courses/diploma-oil-gas-safety) sharpens the signal.",
        ],
      },
      {
        h: "Step 2 — Build a CV that survives 8 seconds",
        list: [
          "Certifications at the top, with issuing body and year — not buried under hobbies.",
          "Site exposure in numbers: \"conducted 40+ toolbox talks\", \"maintained zero-LTI record over 6 months\".",
          "One page if you're under 5 years' experience. PDF, professional photo, WhatsApp number with country code.",
        ],
      },
      {
        h: "Step 3 — Work every legitimate channel at once",
        list: [
          "**Institute placement cells** — ours works recruiter relationships across the UAE, Qatar, Saudi, Oman and Kuwait; that's the warm channel.",
          "**Portals**: Naukrigulf, GulfTalent, Bayt, LinkedIn with location set to target city.",
          "**Licensed recruiting agents only** — verify the licence, and never pay the inflated \"visa fee plus service charge plus...\" stack. Legitimate employers fund most of the visa cost.",
        ],
      },
      {
        h: "Step 4 — Paperwork, without the panic",
        p: [
          "Typical sequence once you're selected: offer letter → employment visa application by the employer → medical (GAMCA/authorised centre) → police clearance → attestation of certificates → ticket. Keep originals of everything, and get every certificate verified — Gulf employers do check. Our placement team walks students through each document; that guidance is part of why [the journey doesn't end at the certificate](/#journey).",
        ],
      },
      {
        h: "The honest timeline",
        p: [
          "Certification: 1–2 months. Serious job search: 2–6 months. Rushing it with unlicensed agents is how people lose money. Building the profile properly is how our alumni ended up in Doha and Dubai. Start with a [free counselling conversation](https://wa.me/919585252099?text=Hi%20Zenith%2C%20I%20want%20to%20plan%20my%20Gulf%20route.) — we'll tell you honestly where you stand.",
        ],
      },
    ],
  },
  {
    slug: "safety-officer-career-after-12th",
    title: "Safety Officer Career After 12th: Eligibility, Courses, Salary & Growth",
    description:
      "Yes, you can start a safety career straight after 12th. The eligibility rules, the one-month diploma route, realistic starting salaries in India, and how the ladder actually climbs.",
    category: "Career guides",
    date: "2026-04-15",
    readMins: 6,
    relatedCourses: ["diploma-industrial-safety", "diploma-fire-safety", "cert-first-aid"],
    sections: [
      {
        p: [
          "No engineering degree. No science stream requirement. The safety profession is one of the few careers with a **genuine entry door at 12th pass** — because what employers need is trained, certified, responsible people on site, and that's exactly what the qualification system produces.",
        ],
      },
      {
        h: "Your eligibility, plainly",
        p: [
          "10th/12th pass, ITI, diploma and degree holders can all join a safety diploma. The classic first step is the one-month [Diploma in Industrial Safety](/courses/diploma-industrial-safety) or [Fire & Safety](/courses/diploma-fire-safety) — a recognised qualification plus the practical grounding (risk assessment, emergency procedures, real drills) that entry roles require. Not sure? [Run the two-question eligibility check](/plan).",
        ],
      },
      {
        h: "What you'll earn, honestly",
        list: [
          "**First role in India** (Safety Steward / HSE Assistant): typically ₹15k–₹25k per month while you bank site experience.",
          "**Safety Officer** after 1–2 years + an international certificate: ₹25k–₹50k in India — or a Gulf move where the same profile earns ₹90k+.",
          "**Supervisor and beyond** (3–6 years): the ladder keeps going — every rung is a certification plus documented experience.",
        ],
        p: ["Indicative ranges — location and industry move them. The pattern that doesn't change: each credential unlocks the next band."],
      },
      {
        h: "The 12-month plan we'd give our own younger sibling",
        list: [
          "Month 1: one-month diploma (online or at our Trichy campus).",
          "Month 2: add short certificates that stack — [First Aid](/courses/cert-first-aid), Fire Technician, HIRA.",
          "Months 3–12: first job, bank experience, save for IOSH/OSHA.",
          "Year 2: international certificate + placement push — India promotion or the Gulf route.",
        ],
        p: ["Parents want to see the full picture? [Download the two-page brochure](/#brochure) — it's made to be forwarded."],
      },
    ],
  },
  {
    slug: "what-does-a-safety-officer-do",
    title: "What Does a Safety Officer Actually Do All Day?",
    description:
      "Toolbox talks, permits, inspections, incident reports — a realistic day in the life of a site safety officer, the skills that matter, and the misconceptions worth dropping.",
    category: "Career guides",
    date: "2026-03-10",
    readMins: 5,
    relatedCourses: ["diploma-hse", "cert-hira", "iosh-managing-safely"],
    sections: [
      {
        p: [
          "The job title sounds abstract until you've stood on a site at 7am. Here's what the work actually looks like — because choosing a career you understand beats choosing a salary figure.",
        ],
      },
      {
        h: "A realistic site day",
        list: [
          "**07:00 — Toolbox talk.** Ten minutes with the crew on today's specific hazards. Done well, this is where accidents get prevented.",
          "**08:00 — Permit-to-work checks.** Hot work, confined space, work at height — nothing high-risk starts without the officer's sign-off.",
          "**Through the day — Inspections.** Scaffolds, lifting gear, PPE compliance, housekeeping. Finding the problem before it finds a person.",
          "**Incidents & near-misses — Investigate and write.** The report you write changes procedures. This is where [HIRA skills](/courses/cert-hira) earn their keep daily.",
          "**Evening — Records.** Training registers, observation logs, statistics. The paperwork is the profession's memory.",
        ],
      },
      {
        h: "The skills that actually matter",
        p: [
          "Hazard recognition you can only build through [practical training](/courses/diploma-hse), the confidence to stop work when something's wrong — even when a manager is watching the clock — and communication. A safety officer who can explain *why* gets compliance; one who only quotes rules gets ignored.",
        ],
      },
      {
        h: "Misconceptions worth dropping",
        list: [
          "\"It's a checklist job.\" The checklist is 20% of it; judgement is the rest.",
          "\"You're the site police.\" The best officers are trusted advisors the crew *wants* around.",
          "\"It's only construction.\" Factories, hospitals, ports, refineries, events — [every industry needs the role](/courses).",
        ],
        p: ["Sound like you? [Take the two-minute career quiz](/login) and see which route fits."],
      },
    ],
  },
  {
    slug: "osha-30-general-vs-construction",
    title: "OSHA 30 General Industry vs Construction: Pick the Right One",
    description:
      "The two OSHA 30-hour courses cover different worlds. A plain-language guide to choosing between General Industry and Construction — and when it's worth holding both.",
    category: "Certifications",
    date: "2026-02-05",
    readMins: 4,
    relatedCourses: ["osha-30-general", "osha-30-construction", "diploma-industrial-safety"],
    sections: [
      {
        p: [
          "OSHA's 30-hour outreach training comes in two flavours, and picking the wrong one means holding a respected certificate that doesn't match your job applications. The split is simple once you see it.",
        ],
      },
      {
        h: "The one-line rule",
        p: [
          "**Building or infrastructure work → [Construction](/courses/osha-30-construction).** **Plant, factory, warehouse or process environment → [General Industry](/courses/osha-30-general).** The syllabi differ exactly where the hazards differ: Construction goes deep on falls, scaffolding, excavation and struck-by hazards; General Industry covers machine guarding, lockout/tagout, electrical safety and materials handling.",
        ],
      },
      {
        h: "Which do Gulf employers want?",
        p: [
          "Large Gulf contractors in construction and oil & gas most often specify **Construction** — the mega-project sites are construction environments. Manufacturing and facility-management employers lean **General Industry**. If your target is broad, hold Construction first (bigger Gulf hiring volume), and add General Industry when a specific employer asks.",
        ],
      },
      {
        h: "Where OSHA fits in your stack",
        p: [
          "OSHA 30 is an international signal, not a base qualification. The strong profile is a recognised diploma — e.g. [Industrial Safety](/courses/diploma-industrial-safety) — plus IOSH or OSHA on top. [Compare all three side by side](/plan) before you commit.",
        ],
      },
    ],
  },
  {
    slug: "fire-and-safety-course-trichy",
    title: "Fire & Safety Course in Trichy: Fees, Eligibility and Careers (2026 Guide)",
    description:
      "Looking for a fire and safety course in Trichy? What the diploma covers, who can join, how fees and EMIs work, and the career doors it opens in India and the Gulf.",
    category: "Courses",
    date: "2026-01-18",
    readMins: 5,
    relatedCourses: ["diploma-fire-safety", "cert-fire-technician", "diploma-industrial-safety"],
    sections: [
      {
        p: [
          "Trichy sits in the middle of an industrial belt — BHEL, refineries and fabrication yards within commuting distance, and a steady pipeline of workers heading to the Gulf. That's exactly why fire & safety training took root here, and why Zenith has run it **since 2013** from Subramaniapuram.",
        ],
      },
      {
        h: "What the diploma covers",
        p: [
          "The one-month [Diploma in Fire & Safety](/courses/diploma-fire-safety) covers fire prevention and detection, emergency response planning, hazard identification and practical drills on real equipment — online or classroom. Short add-ons like [Fire Technician](/courses/cert-fire-technician) stack on top in days.",
        ],
      },
      {
        h: "Eligibility and fees",
        p: [
          "Open to 10th/12th pass, ITI, diploma and degree holders — the door is genuinely wide. Fees vary by course and mode, and instalment plans are available; use the [fee & EMI planner](/plan) to see what a monthly number looks like, then confirm the exact figure with an advisor (counselling is free).",
        ],
      },
      {
        h: "Where it leads",
        p: [
          "Fire safety officers work everywhere flammable risk exists: industrial plants, high-rises, hospitals, malls, refineries. In India the entry route typically starts around ₹15k–₹25k monthly and climbs with experience; internationally certified fire-safety professionals are a steady Gulf demand category. Pair the diploma with [Industrial Safety](/courses/diploma-industrial-safety) or IOSH later, and both the India and Gulf ladders open.",
          "Visit us — 1st Floor, Canara Bank ATM Upstairs, Pudukottai Main Road, Subramaniapuram, Trichy — or [start on WhatsApp](https://wa.me/919585252099).",
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const fmtPostDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
