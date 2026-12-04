import { randomUUID } from "node:crypto";
import { LEADS_COLLECTION } from "@/lib/leads-store";
import { validateLead, type LeadDoc } from "@/lib/leads";
import { getDb } from "@/lib/mongo";
import { createRateLimiter } from "@/lib/ratelimit";

export const runtime = "nodejs";

const MAX_PER_WINDOW = 5;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_BODY_BYTES = 10_000;
const allow = createRateLimiter(MAX_PER_WINDOW, WINDOW_MS);

const json = (body: Record<string, unknown>, status: number, headers?: HeadersInit) =>
  Response.json(body, { status, headers });

const clientIp = (req: Request): string =>
  req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!allow(ip)) {
    return json({ ok: false, error: "Too many requests. Please try again later." }, 429, { "Retry-After": "600" });
  }

  let body: unknown;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) return json({ ok: false, error: "Request too large." }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: bots fill the hidden field. Pretend success, store nothing.
  const honeypot = (body as { company_website?: unknown } | null)?.company_website;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return json({ ok: true, eventId: randomUUID() }, 200);
  }

  const result = validateLead(body);
  if (!result.ok) return json({ ok: false, errors: result.errors }, 400);

  const db = getDb();
  if (!db) {
    console.error("MONGODB_URI is not set: lead was not stored.");
    return json({ ok: false, error: "Lead storage is not configured." }, 503);
  }

  const eventId = randomUUID();
  const doc: LeadDoc = {
    ...result.data,
    source: "landing",
    userAgent: (req.headers.get("user-agent") ?? "").slice(0, 300),
    ip,
    eventId,
    createdAt: new Date(),
  };

  try {
    await (await db).collection<LeadDoc>(LEADS_COLLECTION).insertOne(doc);
  } catch (error) {
    console.error("Failed to store lead", error);
    return json({ ok: false, error: "Could not save your request." }, 500);
  }
  return json({ ok: true, eventId }, 200);
}
