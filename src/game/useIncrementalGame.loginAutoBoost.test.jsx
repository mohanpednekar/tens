import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createInitialGameState } from './engine'
import { saveGameState } from './storage'
import { useIncrementalGame } from './useIncrementalGame'

const setVisibility = value => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => value })
  document.dispatchEvent(new Event('visibilitychange'))
}

describe('useIncrementalGame login Auto Boost', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => {
    localStorage.clear()
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' })
  })

  it('starts an Eco boost on load, and again on returning to the tab once the first has ended', () => {
    const fresh = createInitialGameState()
    saveGameState({ ...fresh, intro: { ...fresh.intro, autoMergeCoresIntoNode: true, computeCores: 3 } })
    const { result, unmount } = renderHook(() => useIncrementalGame())
    expect(result.current.state.intro.computeBoosts.sustain.queue).toEqual([1])
    expect(result.current.state.intro.computeCores).toBe(2)

    // A return while the boost still runs spends nothing.
    act(() => { setVisibility('hidden') })
    act(() => { setVisibility('visible') })
    expect(result.current.state.intro.computeCores).toBe(2)

    // The boost ended while the tab was hidden but still ticking: coming back starts another.
    act(() => { result.current.actions.forfeitComputeBoost('sustain') })
    expect(result.current.state.intro.computeBoosts ?? {}).toEqual({})
    act(() => { setVisibility('hidden') })
    act(() => { setVisibility('visible') })
    expect(result.current.state.intro.computeBoosts.sustain.queue).toEqual([1])
    expect(result.current.state.intro.computeCores).toBe(1)
    unmount()
  })
})
