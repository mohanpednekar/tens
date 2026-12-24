import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createInitialGameState } from './engine'
import { saveGameState } from './storage'
import { useIncrementalGame } from './useIncrementalGame'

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
