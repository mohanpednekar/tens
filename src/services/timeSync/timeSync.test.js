import { describe, expect, it, vi } from 'vitest'
import { syncTime } from 'services/timeSync'

const clock = times => { let i = 0; return () => times[Math.min(i++, times.length - 1)] }

describe('syncTime', () => {
  it('offsets the device clock to the host Date header, mid-second and mid-round-trip', async () => {
    const device = Date.parse('2026-11-14T12:00:00Z')
    const result = await syncTime({ request: async () => 'Sat, 14 Nov 2026 13:00:00 GMT', now: clock([device, device + 200]) })
    expect(result).toEqual({ ok: true, offsetMs: 3600000 + 500 + 100 - 200, serverNowMs: Date.parse('2026-11-14T13:00:00Z') + 600 })
  })

  it.each([
    ['a missing header', async () => null, 'invalid'],
    ['an unparseable header', async () => 'soon', 'invalid'],
    ['a nonsense year', async () => 'Mon, 01 Jan 2199 00:00:00 GMT', 'invalid'],
    ['a network error', async () => { throw new TypeError('Failed to fetch') }, 'offline'],
  ])('fails on %s', async (_name, request, reason) => {
    expect(await syncTime({ request })).toEqual({ ok: false, reason })
  })

  it('times out', async () => {
    vi.useFakeTimers()
    const pending = syncTime({ request: () => new Promise(() => {}), timeoutMs: 1000 })
    await vi.advanceTimersByTimeAsync(1000)
    expect(await pending).toEqual({ ok: false, reason: 'timeout' })
    vi.useRealTimers()
  })

  it('asks its own origin with an uncached HEAD on the web', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ headers: new Headers({ date: 'Sat, 14 Nov 2026 13:00:00 GMT' }) })
    const result = await syncTime()
    expect(result.ok).toBe(true)
    expect(fetchSpy).toHaveBeenCalledWith(expect.stringMatching(/\?time-sync=\d+$/), { method: 'HEAD', cache: 'no-store' })
    fetchSpy.mockRestore()
  })
})
