import type { LeadInput } from "./leads";

/**
 * TODO: Meta Conversions API (server-side Lead event). Not wired up on purpose:
 * it needs a secret access token. When added, send `eventId` (returned by /api/leads)
 * as `event_id` so Meta de-duplicates it against the browser Pixel `Lead` event.
 * This function is intentionally not called anywhere yet.
 */
export async function sendCapiLead(_lead: LeadInput, _eventId: string): Promise<void> {
  throw new Error("sendCapiLead is not implemented yet");
}
