import { describe, expect, test } from 'vitest'
import { buyTier, buyTierQuantity, createInitialGameState, getPurchaseBlockSize, isScaleUpRevealed, restartPurge, scaleUpGame } from 'game/engine'
import { GUIDE_CATALOG, getPendingGuides, mergeGuides } from 'game/guides'

const beforeReveal = () => {
  const state = createInitialGameState()
  return {
    ...state,
    intro: { ...state.intro, mainGameUnlocked: true },
    resources: { ...state.resources, base: 1e6 },
    purchaseLevels: { ...state.purchaseLevels, tier01: 2 },
    purchaseLevelProgress: { ...state.purchaseLevelProgress, tier01: getPurchaseBlockSize(state) - 1 },
  }
}

describe('first Scale Up reveal', () => {
  test('the last purchase of KB level 2 reveals the guide without activating Scale Up', () => {
    const almost = beforeReveal()
    expect(isScaleUpRevealed(almost)).toBe(false)
    expect(getPendingGuides(almost).map(guide => guide.id)).not.toContain('scaleUp')
    const completed = buyTier('tier01')(almost)
    expect(completed.guides.scaleUpRevealed).toBe(true)
    expect(getPendingGuides(completed).map(guide => guide.id)).toContain('scaleUp')
    expect(scaleUpGame(completed)).toBe(completed)
    expect(buyTierQuantity('tier01', 1)(almost).guides.scaleUpRevealed).toBe(true)
  })

  test('a restart preserves an unacknowledged reveal; reload preserves it without sharing across fresh saves', () => {
    const completed = buyTier('tier01')(beforeReveal())
    const restarted = restartPurge(completed)
    expect(restarted.purchaseLevels.tier01).toBe(1)
    expect(restarted.guides.seen.scaleUp).toBeUndefined()
    expect(isScaleUpRevealed(restarted)).toBe(true)
    expect(isScaleUpRevealed(mergeGuides(createInitialGameState(), restarted.guides))).toBe(true)
    expect(isScaleUpRevealed(mergeGuides(createInitialGameState(), { catalog: GUIDE_CATALOG, seen: {} }))).toBe(false)
  })

  test('players who already saw or used Scale Up still keep it in a later cycle', () => {
    const fresh = createInitialGameState()
    expect(isScaleUpRevealed({ ...fresh, guides: { seen: { scaleUp: '0.41.0' } } })).toBe(true)
    expect(isScaleUpRevealed({ ...fresh, scaleUpCount: 1 })).toBe(true)
    expect(isScaleUpRevealed({ ...fresh, purge: { count: 1 } })).toBe(true)
    expect(isScaleUpRevealed({ ...fresh, era: { count: 1 } })).toBe(true)
  })
})
