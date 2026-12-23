import { courses, type Course } from "./courses";

// Each course carries a safety sign. Shape and colour follow the ISO 7010
// convention: red square = fire equipment, yellow triangle = warning,
// green square = safe condition, blue circle = mandatory action.
export type SignKind = "fire" | "warn" | "safe" | "must";
export type Glyph =
  | "flame" | "bell" | "extinguisher" | "helmet" | "bolt" | "fall" | "scaffold" | "confined" | "load"
  | "flask" | "cross" | "exit" | "leaf" | "check" | "lock" | "gear" | "rig" | "truck" | "eye" | "crane";

export type FieldId = "fire" | "construction" | "industrial" | "oil-gas" | "hse" | "audit";

export const fields: { id: FieldId; name: string; line: string; sign: [SignKind, Glyph] }[] = [
  { id: "fire", name: "Fire and emergency", line: "Prevention, detection, firefighting and evacuation.", sign: ["fire", "flame"] },
  { id: "construction", name: "Construction and height", line: "Scaffolding, lifting and working above ground.", sign: ["warn", "crane"] },
  { id: "industrial", name: "Industrial and electrical", line: "Factories, plants, machinery and live equipment.", sign: ["warn", "bolt"] },
  { id: "oil-gas", name: "Oil and gas", line: "Exploration, production and high-hazard sites.", sign: ["warn", "rig"] },
  { id: "hse", name: "General HSE", line: "The all-round route to a safety officer role.", sign: ["must", "helmet"] },
  { id: "audit", name: "Auditing and management", line: "ISO lead auditor and degree-level diplomas.", sign: ["must", "check"] },
];

const map: Record<string, [FieldId, SignKind, Glyph]> = {
  "iosh-managing-safely": ["hse", "must", "helmet"],
  "iosh-level-3": ["hse", "must", "helmet"],
  "iosh-level-6": ["audit", "must", "helmet"],
  "osha-30-general": ["industrial", "must", "gear"],
  "osha-30-construction": ["construction", "warn", "crane"],
  "othm-level-6": ["audit", "must", "check"],
  "othm-level-7-env": ["audit", "safe", "leaf"],
  "iso-45001": ["audit", "must", "check"],
  "iso-14001": ["audit", "safe", "leaf"],
  "iso-9001": ["audit", "must", "check"],
  "iso-27001": ["audit", "must", "lock"],
  "diploma-fire-safety": ["fire", "fire", "flame"],
  "diploma-fire-safety-engineering": ["fire", "fire", "extinguisher"],
  "diploma-fire-industrial-safety-mgmt": ["fire", "fire", "flame"],
  "diploma-fireman-technician": ["fire", "fire", "extinguisher"],
  "diploma-fire-alarm-technician": ["fire", "fire", "bell"],
  "diploma-fire-safety-engineering-techniques": ["fire", "fire", "extinguisher"],
  "diploma-industrial-safety": ["industrial", "must", "gear"],
  "diploma-industrial-environmental-safety": ["industrial", "safe", "leaf"],
  "diploma-hse": ["hse", "must", "helmet"],
  "diploma-construction-safety": ["construction", "warn", "crane"],
  "diploma-electrical-safety": ["industrial", "warn", "bolt"],
  "diploma-disaster-management": ["fire", "safe", "exit"],
  "diploma-oil-exploration": ["oil-gas", "warn", "rig"],
  "diploma-oil-gas-safety": ["oil-gas", "warn", "rig"],
  "diploma-fire-emergency-plan": ["fire", "safe", "exit"],
  "diploma-osh-environment": ["hse", "safe", "leaf"],
  "cert-fire-technician": ["fire", "fire", "extinguisher"],
  "cert-industrial-safety": ["industrial", "must", "gear"],
  "cert-construction-safety": ["construction", "warn", "crane"],
  "cert-electrical-safety": ["industrial", "warn", "bolt"],
  "cert-confined-space": ["oil-gas", "warn", "confined"],
  "cert-manual-mechanical-handling": ["construction", "warn", "load"],
  "cert-scaffolding-inspector": ["construction", "warn", "scaffold"],
  "cert-scaffolding-technician": ["construction", "warn", "scaffold"],
  "cert-hira": ["hse", "warn", "eye"],
  "cert-working-at-height": ["construction", "warn", "fall"],
  "cert-chemical-handling": ["industrial", "warn", "flask"],
  "cert-road-safety": ["hse", "warn", "truck"],
  "cert-first-aid": ["fire", "safe", "cross"],
};

export const fieldOf = (c: Course): FieldId => map[c.slug]?.[0] ?? "hse";
export const signOf = (c: Course): [SignKind, Glyph] => {
  const m = map[c.slug];
  return m ? [m[1], m[2]] : ["must", "helmet"];
};
export const countIn = (id: FieldId) => courses.filter((c) => fieldOf(c) === id).length;
