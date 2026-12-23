import { NextResponse } from "next/server";
import { forward } from "@/lib/forward";

const MAX_BODY = 10_000;

// Receives an enquiry and forwards it. See README for the Google Sheet setup.
export async function POST(req: Request) {
  const text = await req.text();
  if (text.length > MAX_BODY) return NextResponse.json({ ok: false }, { status: 413 });

  let lead: Record<string, unknown>;
  try {
    lead = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const filled = (v: unknown) => typeof v === "string" && v.trim().length > 0;
  if (!filled(lead?.name) || !filled(lead?.whatsapp)) {
    return NextResponse.json({ ok: false, error: "name and whatsapp are required" }, { status: 400 });
  }

  const ok = await forward(lead);
  return NextResponse.json({ ok }, { status: ok ? 200 : 502 });
}
