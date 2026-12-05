// Trusted time for the Hackathon (epic #1374): the game's own host's clock, read from the `Date` header of an
// uncached HEAD request. The web build asks its own origin (allowed by the CSP's connect-src 'self'); the native apps
// ask the GitHub Pages site through Capacitor's native HTTP, since a cross-origin page can't read `Date`. The request
// carries no user data. Every Hackathon start syncs afresh (src/game/hackathon.js `recordHackathonTimeSync`).
import { IS_NATIVE_BUILD, SITE_URL } from 'services/config'

export const TIME_SYNC_TIMEOUT_MS = 5000
// Server dates outside this range are rejected as nonsense.
const MIN_SERVER_MS = Date.UTC(2020, 0, 1)
const MAX_SERVER_MS = Date.UTC(2100, 0, 1)

const readHeader = (headers, name) => {
  if (!headers) return null
  if (typeof headers.get === 'function') return headers.get(name)
  const key = Object.keys(headers).find(header => header.toLowerCase() === name)
  return key ? headers[key] : null
}

// The platform request: resolves to the response's `Date` header value (a string) or null.
const requestServerDate = async nowMs => {
  if (IS_NATIVE_BUILD) {
    const { CapacitorHttp } = await import('@capacitor/core')
    const response = await CapacitorHttp.request({ url: `${SITE_URL}?time-sync=${nowMs}`, method: 'HEAD', headers: { 'Cache-Control': 'no-store' } })
    return readHeader(response.headers, 'date')
  }
  const response = await fetch(`${import.meta.env.BASE_URL}?time-sync=${nowMs}`, { method: 'HEAD', cache: 'no-store' })
  return readHeader(response.headers, 'date')
}

// `{ ok: true, offsetMs, serverNowMs }` (offsetMs: add to the device clock for the host's time), or
// `{ ok: false, reason: 'offline' | 'timeout' | 'invalid' }`. The `Date` header has whole seconds: the estimate
// takes the middle of that second and of the round trip. `request` and `now` are injectable for tests.
export const syncTime = async ({ request = requestServerDate, now = Date.now, timeoutMs = TIME_SYNC_TIMEOUT_MS } = {}) => {
  const sentAt = now()
  let header
  let timer
  try {
    header = await Promise.race([
      request(sentAt),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timeout')), timeoutMs) }),
    ])
  } catch (error) {
    return { ok: false, reason: error?.message === 'timeout' ? 'timeout' : 'offline' }
  } finally {
    clearTimeout(timer)
  }
  const receivedAt = now()
  const serverMs = typeof header === 'string' ? Date.parse(header) : NaN
  if (!Number.isFinite(serverMs) || serverMs < MIN_SERVER_MS || serverMs >= MAX_SERVER_MS) return { ok: false, reason: 'invalid' }
  const serverNowMs = serverMs + 500 + (receivedAt - sentAt) / 2
  return { ok: true, offsetMs: Math.round(serverNowMs - receivedAt), serverNowMs: Math.round(serverNowMs) }
}
