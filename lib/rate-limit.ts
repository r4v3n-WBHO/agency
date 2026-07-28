/**
 * Best-effort, client-side submission throttle backed by localStorage.
 *
 * IMPORTANT: this is a deterrent, not enforcement. A static site has no
 * server, so it can be bypassed (clear storage / incognito). Real rate
 * limiting and spam protection live server-side (e.g. Formspree, Cloudflare)
 * once a form endpoint is configured. This just stops casual flooding and
 * accidental double-submits from a single browser.
 */

const HOUR_MS = 60 * 60 * 1000

type Options = { cooldownMs?: number; maxPerHour?: number }
export type RateResult = { ok: true } | { ok: false; reason: 'cooldown' | 'hourly'; retryMs: number }

function read(key: string): number[] {
  try {
    const now = Date.now()
    const arr = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(arr) ? arr.filter((t: unknown) => typeof t === 'number' && now - t < HOUR_MS) : []
  } catch {
    return []
  }
}

/** Check whether a submit is allowed for `key`, without recording it. */
export function checkRateLimit(key: string, { cooldownMs = 30_000, maxPerHour = 5 }: Options = {}): RateResult {
  if (typeof window === 'undefined') return { ok: true }
  const now = Date.now()
  const hits = read(key)
  const last = hits[hits.length - 1]
  if (last !== undefined && now - last < cooldownMs) {
    return { ok: false, reason: 'cooldown', retryMs: cooldownMs - (now - last) }
  }
  if (hits.length >= maxPerHour) {
    return { ok: false, reason: 'hourly', retryMs: HOUR_MS - (now - hits[0]) }
  }
  return { ok: true }
}

/** Record a successful submit against `key`. */
export function recordHit(key: string): void {
  if (typeof window === 'undefined') return
  try {
    const hits = read(key)
    hits.push(Date.now())
    localStorage.setItem(key, JSON.stringify(hits))
  } catch {
    /* storage unavailable — nothing to record */
  }
}
