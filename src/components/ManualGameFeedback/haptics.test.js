import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getMinuteClockPulse, getMinuteOutcome, getMinuteResultPulse, getAcceptedTapControl, readHapticPreference, skipTapHaptic, trackTapHaptic } from './haptics'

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

describe('haptic preferences', () => {
  afterEach(() => localStorage.clear())

  it('inherits the old switch for both types unless individually overridden', () => {
    expect(readHapticPreference('taps')).toBe(true)
    expect(readHapticPreference('events')).toBe(true)
    localStorage.setItem('tens_game_haptics', 'off')
    expect(readHapticPreference('taps')).toBe(false)
    expect(readHapticPreference('events')).toBe(false)
    localStorage.setItem('tens_game_haptics_events', 'on')
    expect(readHapticPreference('taps')).toBe(false)
    expect(readHapticPreference('events')).toBe(true)
    localStorage.setItem('tens_game_haptics', 'on')
    localStorage.setItem('tens_game_haptics_events', 'off')
    expect(readHapticPreference('taps')).toBe(true)
    expect(readHapticPreference('events')).toBe(false)
  })
})

it('Min It clock opens with a start buzz, gives quiet ticks, then alternating stronger ticks, and stops at zero', () => {
  expect([60, 59, 25, 11, 10, 9, 2, 1, 0].map(getMinuteClockPulse))
    .toEqual(['start', 'tap', 'tap', 'tap', 'light', 'medium', 'light', 'medium', null])
})

it('Min It result buzz follows the outcome, and a solo round ends on the win buzz', () => {
  expect(['win', 'loss', 'tie', null, 'none'].map(getMinuteResultPulse)).toEqual(['win', 'loss', 'tie', 'win', null])
})

it('Min It outcome matches the result heading, with no buzz when nobody won', () => {
  expect(getMinuteOutcome({ winners: [1] }, 1)).toBe('win')
  expect(getMinuteOutcome({ winners: [0, 1] }, 1)).toBe('tie')
  expect(getMinuteOutcome({ winners: [0] }, 1)).toBe('loss')
  // The opponent left, so only one player finished: the heading reads "No winner".
  expect(getMinuteOutcome({ winners: [] }, 1)).toBe('none')
  expect(getMinuteResultPulse(getMinuteOutcome({ winners: [] }, 1))).toBeNull()
})
