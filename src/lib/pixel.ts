type Fbq = (...args: unknown[]) => void;

/** Sends a Meta Pixel event. Safe no-op when the pixel is not loaded (no ID configured, blocked, etc.). */
export function track(event: string, params: Record<string, unknown> = {}, eventId?: string): void {
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (!fbq) return;
  if (eventId) fbq("track", event, params, { eventID: eventId });
  else fbq("track", event, params);
}
