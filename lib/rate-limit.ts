/**
 * Best-effort, in-memory rate limiter for the contact route.
 *
 * Limitation: on serverless platforms each instance keeps its own memory, so this slows
 * casual abuse but is not a hard guarantee. For strict limits, add Vercel's firewall rules
 * or a shared store later (no database is required for the initial release).
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED_KEYS = 1000;

const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();

  if (hits.size > MAX_TRACKED_KEYS) {
    for (const [storedKey, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(storedKey);
    }
  }

  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (entry.count >= MAX_REQUESTS) {
    return { allowed: false, retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000) };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}
