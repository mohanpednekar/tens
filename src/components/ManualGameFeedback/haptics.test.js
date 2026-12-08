import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getAcceptedTapControl, skipTapHaptic, trackTapHaptic } from './haptics'

const tap = (target, detail = {}) => ({ target, isTrusted: true, button: 0, ...detail })

describe('gentle tap fallback', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
    document.body.replaceChildren()
  })

  it('ticks once for each accepted activation, including a child and an accessible control', () => {
    document.body.innerHTML = '<button><span>Ping</span></button><div role="tab">Arena</div>'
    const ping = document.querySelector('span')
    const arena = document.querySelector('[role="tab"]')
    const play = vi.fn()
    for (const target of [ping, ping, arena]) trackTapHaptic(tap(target), play)
    expect(play).not.toHaveBeenCalled()
    vi.runOnlyPendingTimers()
    expect(play).toHaveBeenCalledTimes(3)
  })

  it('ignores disabled controls, inert regions, blank space and synthetic or nonprimary clicks', () => {
    document.body.innerHTML = '<button disabled><span>Buy</span></button><div aria-disabled="true"><button>Off</button></div><div inert><a href="#">Hidden</a></div><button>Okay</button>'
    for (const target of [...document.querySelectorAll('span, [aria-disabled] button, a'), document.body]) {
      expect(getAcceptedTapControl(tap(target))).toBeNull()
    }
    const enabled = document.querySelector('button:last-child:not([disabled])')
    expect(getAcceptedTapControl(tap(enabled, { isTrusted: false }))).toBeNull()
    expect(getAcceptedTapControl(tap(enabled, { button: 2 }))).toBeNull()
  })

  it('leaves dedicated cues and deliberate silence alone, and skips rejected activations', () => {
    const control = document.createElement('button')
    const play = vi.fn()
    trackTapHaptic(tap(control), play)
    skipTapHaptic()
    const rejected = tap(control, { defaultPrevented: false })
    trackTapHaptic(rejected, play)
    rejected.defaultPrevented = true
    trackTapHaptic(tap(control), play)
    vi.runOnlyPendingTimers()
    expect(play).toHaveBeenCalledTimes(1)
  })
})
