// Forwards a submission to LEADS_WEBHOOK_URL and says whether it arrived.
// Without the variable, development logs it and production reports failure,
// so a missing setting can't silently swallow real enquiries.
export async function forward(payload: Record<string, unknown>): Promise<boolean> {
  const webhook = process.env.LEADS_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV === "production") {
      console.error("LEADS_WEBHOOK_URL is not set. An enquiry could not be delivered.");
      return false;
    }
    console.log("Enquiry (no webhook configured):", payload);
    return true;
  }
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("Enquiry webhook answered", res.status);
    return res.ok;
  } catch (e) {
    console.error("Enquiry webhook failed:", e);
    return false;
  }
}
