import type { LeadDoc } from "./leads";
import { getDb } from "./mongo";

export const LEADS_COLLECTION = "leads";
const ADMIN_LIMIT = 200;

export type LeadsResult =
  | { ok: true; leads: LeadDoc[] }
  | { ok: false; reason: "not-configured" | "error" };

export async function fetchLatestLeads(): Promise<LeadsResult> {
  const db = getDb();
  if (!db) return { ok: false, reason: "not-configured" };
  try {
    const leads = await (await db)
      .collection<LeadDoc>(LEADS_COLLECTION)
      .find({}, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .limit(ADMIN_LIMIT)
      .toArray();
    return { ok: true, leads };
  } catch (error) {
    console.error("Failed to read leads", error);
    return { ok: false, reason: "error" };
  }
}
