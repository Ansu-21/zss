// The course suggestions shown on the homepage and the fees page.
export const eduLevels = ["10th or 12th pass", "ITI", "Diploma", "Engineering or degree"] as const;
export const goals = ["A job in India", "A job in the Gulf", "Move into HSE management"] as const;
export type Edu = (typeof eduLevels)[number];
export type Goal = (typeof goals)[number];

export function recommend(edu: Edu, goal: Goal): { verdict: string; slugs: string[] } {
  const degree = edu === "Engineering or degree";
  if (goal === "Move into HSE management") {
    return degree
      ? { verdict: "Look at the degree-level diplomas and a lead auditor course. They suit people who already have some safety experience.", slugs: ["othm-level-6", "iosh-level-6", "iso-45001"] }
      : { verdict: "Start with an international certificate, then step up to a degree-level diploma as you gain experience.", slugs: ["iosh-managing-safely", "iosh-level-3", "othm-level-6"] };
  }
  if (goal === "A job in the Gulf") {
    return { verdict: "IOSH and OSHA have no entry requirement, and Gulf employers know both names. Pair one with a diploma for a stronger profile.", slugs: ["iosh-managing-safely", "osha-30-construction", "diploma-oil-gas-safety"] };
  }
  return degree
    ? { verdict: "A one-month diploma plus one international certificate gives you both the grounding and the recognised name.", slugs: ["diploma-industrial-safety", "iosh-managing-safely", "iso-45001"] }
    : { verdict: "Start with a one-month diploma. It is open to you now and leads to entry-level safety roles.", slugs: ["diploma-industrial-safety", "diploma-fire-safety", "cert-first-aid"] };
}
