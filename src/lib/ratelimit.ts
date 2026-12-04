/** Fixed-window in-memory limiter. Good enough for a single instance (see README). */
export function createRateLimiter(max: number, windowMs: number, now: () => number = Date.now) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return function allow(key: string): boolean {
    const t = now();
    for (const [k, v] of hits) if (v.resetAt <= t) hits.delete(k);

    const entry = hits.get(key);
    if (!entry) {
      hits.set(key, { count: 1, resetAt: t + windowMs });
      return true;
    }
    if (entry.count >= max) return false;
    entry.count += 1;
    return true;
  };
}
