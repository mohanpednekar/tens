import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createInitialGameState, isBuyMaxUnlocked } from './engine'
import { MONEY_ID } from './layers'
import { saveGameState } from './storage'
import { useIncrementalGame } from './useIncrementalGame'

const seedBits = bits => {
  const fresh = createInitialGameState()
  saveGameState({ ...fresh, intro: { ...fresh.intro, mainGameUnlocked: true }, resources: { ...fresh.resources, [MONEY_ID]: bits } })
}

const seed = () => {
  const fresh = createInitialGameState()
  saveGameState({
    ...fresh,
    intro: { ...fresh.intro, mainGameUnlocked: true },
    resources: { ...fresh.resources, [MONEY_ID]: 1e12 },
    manualPurchaseThisCycle: false,
    buyMaxUnlocked: true,
  })
}

describe('useIncrementalGame manual purchase marking', () => {
  beforeEach(() => { localStorage.clear(); seed() })

  it.each([
    ['batched Buy', () => {}],
    ['unit-mode Buy', result => result.current.setBuyUnitMode(true)],
    ['Buy-max Buy', result => result.current.setBuyMaxMode(true)],
  ])('a manual %s sets manualPurchaseThisCycle', (_name, setup) => {
    const { result, unmount } = renderHook(() => useIncrementalGame())
    expect(result.current.state.manualPurchaseThisCycle).toBe(false)
    act(() => setup(result))
    act(() => result.current.actions.buyTierQuantity('tier01'))
    expect(result.current.state.owned.tier01).toBeGreaterThan(0)
    expect(result.current.state.manualPurchaseThisCycle).toBe(true)
    unmount()
  })
})

const click = (result, times, key = 'a') => {
  for (let i = 0; i < times; i += 1) act(() => result.current.actions.recordButtonClick(key))
}

describe('useIncrementalGame click-fast (Buy max) achievement', () => {
  beforeEach(() => localStorage.clear())

  it('10 clicks on one button unlock Buy max', () => {
    seedBits(0)
    const { result, unmount } = renderHook(() => useIncrementalGame())
    expect(isBuyMaxUnlocked(result.current.state)).toBe(false)
    click(result, 9)
    expect(isBuyMaxUnlocked(result.current.state)).toBe(false)
    click(result, 1)
    expect(result.current.state.achievements.earned.buyMaxRush).toBe(true)
    expect(isBuyMaxUnlocked(result.current.state)).toBe(true)
    unmount()
  })

  it('a click on a different button in between restarts the count', () => {
    seedBits(0)
    const { result, unmount } = renderHook(() => useIncrementalGame())
    click(result, 5)
    click(result, 1, 'b')
    click(result, 5)
    expect(isBuyMaxUnlocked(result.current.state)).toBe(false)
    unmount()
  })

  it('records the best run so far, even short of the target', () => {
    seedBits(0)
    const { result, unmount } = renderHook(() => useIncrementalGame())
    click(result, 6)
    click(result, 1, 'b')
    click(result, 3)
    expect(result.current.state.achievements.counters.maxRapidClicks).toBe(6)
    expect(isBuyMaxUnlocked(result.current.state)).toBe(false)
    unmount()
  })

  it('ignores clicks during the first-cycle Foundry gate', () => {
    const fresh = createInitialGameState()
    saveGameState({ ...fresh, intro: { ...fresh.intro, mainGameUnlocked: false } })
    const { result, unmount } = renderHook(() => useIncrementalGame())
    click(result, 12)
    expect(result.current.state.achievements.earned.buyMaxRush).toBeUndefined()
    unmount()
  })
})

describe('useIncrementalGame in a throttled tab', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
    const fresh = createInitialGameState()
    saveGameState({ ...fresh, intro: { ...fresh.intro, byteCreated: true, capacity: 800, bits: 0 } })
  })
  afterEach(() => vi.useRealTimers())

  it('credits the real time between timer calls that arrive a second apart', () => {
    const { result, unmount } = renderHook(() => useIncrementalGame())
    const before = result.current.state.intro.bits
    const rate = 8
    // Ten calls, each a full second after the last, as a hidden tab's timer fires.
    for (let call = 0; call < 10; call += 1) {
      vi.setSystemTime(Date.now() + 900)
      act(() => { vi.advanceTimersByTime(100) })
    }
    expect(result.current.state.intro.bits - before).toBeGreaterThan(rate * 8)
    unmount()
  })
})
