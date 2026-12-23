import { afterEach, describe, expect, it, vi } from 'vitest'
import { createWebRewardedAdapter, loadH5 } from 'services/monetization/webRewardedAdapter'
import { setWebAdPlaying, webAdPauseState, isolateAppWhileAdPending } from 'services/monetization/webAdPause'

const placement = 'offline_full_speed'
const setup = async () => {
  const calls = [], pause = vi.fn(), load = vi.fn(async () => opts => calls.push(opts))
  const adapter = createWebRewardedAdapter({ load, pause, requestTimeoutMs: 15, shownTimeoutMs: 180 })
  await Promise.all([adapter.init(), adapter.init()])
  return { adapter, calls, pause, load }
}
afterEach(() => { vi.useRealTimers(); setWebAdPlaying(false) })

describe('Google H5 test rewarded placement', () => {
  it('injects only the test SDK and waits for provider readiness', async () => {
    const doc = document.implementation.createHTMLDocument('test'), win = {}
    const promise = loadH5({ publisher: 'ca-pub-8461267645140497', doc, win })
    const script = doc.querySelector('script')
    expect(script.src).toBe('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8461267645140497')
    expect(script.dataset.adbreakTest).toBe('on')
    expect(script.crossOrigin).toBe('anonymous')
    expect(win.adsbygoogle[0]).toMatchObject({ preloadAdBreaks: 'on', sound: 'off' })
    win.adsbygoogle[0].onReady()
    win.adsbygoogle = { push: vi.fn() }
    const adBreak = await promise
    adBreak({ type: 'reward' })
    expect(win.adsbygoogle.push).toHaveBeenCalledWith({ type: 'reward' })
  })

  it('rejects invalid publisher before touching the document', async () => {
    const doc = document.implementation.createHTMLDocument('test')
    await expect(loadH5({ publisher: 'wrong', doc, win: {} })).rejects.toThrow()
    expect(doc.querySelector('script')).toBeNull()
  })

  it('requests nothing until the explicit click and earns only on viewed terminal', async () => {
    const { adapter, calls, pause, load } = await setup()
    expect(load).toHaveBeenCalledTimes(1)
    expect(calls).toHaveLength(0)
    const result = adapter.showRewarded(placement)
    expect(calls).toHaveLength(1)
    const f = calls[0], show = vi.fn()
    expect(f.type).toBe('reward')
    f.beforeReward(show); f.beforeReward(show)
    expect(show).toHaveBeenCalledTimes(1)
    f.beforeAd()
    expect(pause).toHaveBeenLastCalledWith(true)
    f.adViewed(); f.afterAd(); f.adBreakDone({ breakStatus: 'viewed' })
    expect(await result).toEqual({ shown: true, rewarded: true })
    expect(pause).toHaveBeenLastCalledWith(false)
  })

  it('grants nothing on dismissal, not-ready, no fill or viewed without adViewed', async () => {
    const { adapter, calls } = await setup()
    for (const status of ['dismissed', 'notReady', 'noAdPreloaded', 'viewed']) {
      const result = adapter.showRewarded(placement), f = calls.at(-1)
      if (status === 'dismissed' || status === 'viewed') {
        f.beforeReward(() => {}); f.beforeAd()
        if (status === 'dismissed') { f.adDismissed(); f.adViewed() }
        f.afterAd()
      }
      f.adBreakDone({ breakStatus: status })
      expect((await result).rewarded).toBe(false)
    }
  })

  it('rejects unsupported placement and never initiates a cold SDK asynchronously', async () => {
    const load = vi.fn(), adapter = createWebRewardedAdapter({ load })
    expect((await adapter.showRewarded(placement)).rewarded).toBe(false)
    expect(load).not.toHaveBeenCalled()
    const ready = await setup()
    expect((await ready.adapter.showRewarded('other')).rewarded).toBe(false)
    expect(ready.calls).toHaveLength(0)
  })

  it('ignores stale callbacks and never releases a newer request', async () => {
    vi.useFakeTimers()
    const { adapter, calls } = await setup()
    const first = adapter.showRewarded(placement), stale = calls[0]
    await vi.advanceTimersByTimeAsync(15)
    expect(await first).toMatchObject({ rewarded: false, reason: 'load_failed' })
    const second = adapter.showRewarded(placement), current = calls[1], late = vi.fn()
    stale.beforeReward(late); stale.adBreakDone({ breakStatus: 'viewed' })
    expect(late).not.toHaveBeenCalled()
    expect((await adapter.showRewarded(placement)).reason).toBe('busy')
    current.adBreakDone({ breakStatus: 'noAdPreloaded' })
    expect((await second).rewarded).toBe(false)
  })

  it('times out accepted ads with no reward and prevents overlap until terminal', async () => {
    vi.useFakeTimers()
    const { adapter, calls, pause } = await setup()
    const first = adapter.showRewarded(placement), f = calls[0]
    f.beforeReward(() => {}); f.beforeAd()
    await vi.advanceTimersByTimeAsync(180)
    expect(await first).toMatchObject({ rewarded: false, reason: 'failed_to_show' })
    expect(pause).toHaveBeenLastCalledWith(false)
    expect((await adapter.showRewarded(placement)).reason).toBe('busy')
    f.adViewed(); f.adBreakDone({ breakStatus: 'viewed' })
    const next = adapter.showRewarded(placement)
    calls[1].adBreakDone({ breakStatus: 'noAdPreloaded' })
    expect((await next).rewarded).toBe(false)
  })

  it('records ad transitions even when no timer fires during the ad', () => {
    const before = webAdPauseState()
    setWebAdPlaying(true); setWebAdPlaying(true)
    expect(webAdPauseState()).toMatchObject({ playing: true, revision: before.revision + 1 })
    setWebAdPlaying(false)
    expect(webAdPauseState()).toMatchObject({ playing: false, revision: before.revision + 2 })
  })
})

it('isolates app siblings but not the provider overlay, restoring existing inert state', () => {
  const root = document.createElement('div')
  root.id = 'root'
  root.innerHTML = '<nav><button>Game control</button></nav><main><section inert>Already inert</section><div role="dialog"><button>Watch</button></div></main>'
  const sdk = document.createElement('div')
  document.body.append(root, sdk)
  try {
    const restore = isolateAppWhileAdPending(root.querySelector('[role="dialog"]'))
    expect(root.querySelector('nav').hasAttribute('inert')).toBe(true)
    expect(sdk.hasAttribute('inert')).toBe(false)
    expect(root.querySelector('[role="dialog"]').closest('[inert]')).toBeNull()
    restore()
    expect(root.querySelector('nav').hasAttribute('inert')).toBe(false)
    expect(root.querySelector('section').hasAttribute('inert')).toBe(true)
  } finally { root.remove(); sdk.remove() }
})

it('excludes multiple ad intervals and preserves active time after a clock rollback', () => {
  const before = webAdPauseState(1000).activeMs
  setWebAdPlaying(true, 1100)
  expect(webAdPauseState(1500).activeMs - before).toBe(100)
  setWebAdPlaying(false, 2000)
  setWebAdPlaying(true, 5000)
  setWebAdPlaying(false, 5500)
  expect(webAdPauseState(9000).activeMs - before).toBe(6600)
  // A backwards clock change while watching resets the anchor; real post-ad
  // time remains, instead of being erased by the old total wall gap.
  setWebAdPlaying(true, 10000)
  setWebAdPlaying(false, 8000)
  expect(webAdPauseState(9000).activeMs - before).toBe(8600)
})
