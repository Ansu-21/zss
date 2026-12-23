"use client";

// Everything that leaves the site as an enquiry goes through sendLead, so
// every form reports a failed delivery instead of claiming success.

export type LeadPayload = { name: string; whatsapp: string; source: string } & Record<string, unknown>;

export async function sendLead(lead: LeadPayload): Promise<boolean> {
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ viewedCourses: getViewed(), capturedAt: new Date().toISOString(), ...lead }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// Indian numbers are 10 digits; Gulf numbers with a country code run to 13.
export const validPhone = (v: string) => /^\+?[\d\s-]+$/.test(v.trim()) && v.replace(/\D/g, "").length >= 8 && v.replace(/\D/g, "").length <= 15;

export type Report = {
  name: string;
  whatsapp: string;
  education: string;
  experience: string;
  interest: string;
  gulfInterest: boolean;
  recommendedCourses: string[];
  delivered: boolean;
};

const KEY = "zenith_report";
const VIEWED = "zenith_viewed";

const read = (key: string) => {
  try { return sessionStorage.getItem(key); } catch { return null; }
};
const write = (key: string, value: unknown) => {
  try { sessionStorage.setItem(key, JSON.stringify(value)); } catch {}
};

export const saveReport = (r: Report) => write(KEY, r);
export const rawReport = () => read(KEY);

export function getViewed(): string[] {
  const raw = read(VIEWED);
  return raw ? JSON.parse(raw) : [];
}

export function trackView(slug: string) {
  const list = getViewed();
  if (!list.includes(slug)) write(VIEWED, [...list, slug]);
}
