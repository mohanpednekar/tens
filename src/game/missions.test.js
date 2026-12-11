import { describe, expect, test } from 'vitest'
import {
  createInitialGameState, getPurchaseBlockSize, getTimedCapacityUpgradeCostBits, latchMainGameUnlocked, queueIntroCapacityUpgrade, queueIntroSpeedUpgrade, scaleUpGame,
} from 'game/engine'
import { markGuideSeen, OPENING_GUIDE_ID } from 'game/guides'
import { INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, INTRO_DISK_UNLOCK_CAPACITY, MONEY_ID, PURGE_THRESHOLD, TIER_DEFINITIONS } from 'game/layers'
import { getProgressionMission } from 'game/missions'

const fresh = () => createInitialGameState()
const firstTier = TIER_DEFINITIONS[0]
const secondTier = TIER_DEFINITIONS[1]
const lastTier = TIER_DEFINITIONS.at(-1)
const seen = (state, ...ids) => ids.reduce((game, id) => markGuideSeen(id)(game), state)
const foundry = (capacity = 8) => {
  const state = fresh()
  return seen({ ...state, intro: { ...state.intro, capacity, byteCreated: true } }, OPENING_GUIDE_ID, 'byteFoundry')
}
const factory = () => seen(latchMainGameUnlocked(foundry(INTRO_DISK_UNLOCK_CAPACITY)), 'factory')

describe('progression missions', () => {
  test('starts after Ping and advances from bit collection directly through Compile', () => {
    expect(getProgressionMission(fresh())).toBeNull()
    const state = seen(fresh(), OPENING_GUIDE_ID)
    const pinged = { ...state, intro: { ...state.intro, bits: 1 } }
    expect(getProgressionMission(pinged).now).toMatchObject({ title: 'Collect 8 bits', progress: { current: 1, target: 8 } })
    expect(getProgressionMission({ ...pinged, intro: { ...pinged.intro, bits: 8 } }).now.title).toBe('Compile your first Byte')
    expect(getProgressionMission({ ...pinged, intro: { ...pinged.intro, byteCreated: true } }).now.title).toBe('Grow the Data Stream to 2 B')
  })

  test('starts one doubling away, follows the real queued upgrade, and offers Factory at 1 KiB', () => {
    const first = foundry()
    expect(getProgressionMission(first)).toMatchObject({
      page: 'foundry', now: { title: 'Grow the Data Stream to 2 B', progress: { current: 1, target: 2 } },
      next: { title: 'Reach 1 KiB to unlock the Factory' },
    })
    const queued = queueIntroCapacityUpgrade(first)
    expect(getProgressionMission(queued).now.hint).toBe('Capacity upgrade running.')
    const cost = getTimedCapacityUpgradeCostBits(queued.intro)
    const inFlight = { ...queued, intro: { ...queued.intro, capacityUpgradeProgress: 4 } }
    expect(getProgressionMission(inFlight).now.progress).toEqual({ current: 4, target: cost, unit: 'bits invested' })
    const almost = foundry(INTRO_DISK_UNLOCK_CAPACITY / 2)
    expect(getProgressionMission(almost)).toMatchObject({
      now: { title: 'Grow the Data Stream to 1 KiB', progress: { current: 512, target: 1024 } },
      next: { title: 'Open the Factory' },
    })
    const unlocked = latchMainGameUnlocked(foundry(INTRO_DISK_UNLOCK_CAPACITY))
    expect(getProgressionMission(unlocked)).toMatchObject({ page: 'game', now: { action: 'Open the Factory' } })
  })

  test('recommends Bitrate only when its separate purchase is actionable', () => {
    expect(getProgressionMission(foundry()).now.tip).toBeUndefined()
    const expanded = foundry(16)
    const ready = { ...expanded, intro: { ...expanded.intro, speedCapacity: 8 } }
    expect(getProgressionMission(ready).now.tip).toBe('Upgrade Bitrate to finish Capacity upgrades faster.')
    const upgrading = queueIntroSpeedUpgrade(ready)
    expect(getProgressionMission(upgrading).now.tip).toBeUndefined()
    expect(getProgressionMission(upgrading).now.hint).toContain('Bitrate upgrade')
    const caughtUp = { ...ready, intro: { ...ready.intro, speedCapacity: 16 } }
    expect(getProgressionMission(caughtUp).now.tip).toBeUndefined()
    const synced = { ...ready, intro: { ...ready.intro, poolExponentBonuses: Object.fromEntries(Array.from({ length: 10 }, (_, i) => [i + 1, 1])) } }
    expect(getProgressionMission(synced).now.tip).toBeUndefined()
  })

  test('tracks actual purchase and Scale Up progress, then offers the next unlocked tier', () => {
    const state = factory()
    const mid = {
      ...state,
      purchaseLevels: { ...state.purchaseLevels, [firstTier.id]: 3 },
      purchaseLevelProgress: { ...state.purchaseLevelProgress, [firstTier.id]: 2 },
    }
    expect(getProgressionMission(mid)).toMatchObject({
      now: { title: 'Complete the next KB level', progress: { current: 2, target: getPurchaseBlockSize(mid) } },
      next: { title: 'Scale Up', value: '2 / 3 KB levels' },
    })
    expect(getProgressionMission(mid).later).toBeUndefined()
    const ready = { ...mid, purchaseLevels: { ...mid.purchaseLevels, [firstTier.id]: 4 } }
    expect(getProgressionMission(ready).now.title).toBe('Scale Up')
    const scaled = scaleUpGame(ready)
    expect(getProgressionMission(scaled)).toMatchObject({
      now: { title: 'Complete the next KB level' },
      next: { title: 'Open the MB tier', value: '0 / 2 KB levels' },
    })
    const reOpened = { ...scaled, purchaseLevels: { ...scaled.purchaseLevels, [firstTier.id]: 3 } }
    expect(getProgressionMission(reOpened).now.title).toBe(`Complete the next ${secondTier.symbol} level`)
  })

  test('does not turn a hidden tier into a Now mission', () => {
    const state = { ...factory(), scaleUpTargetTierIndex: 2, scaleUpCount: 2, everUnlockedTierIds: { [secondTier.id]: true } }
    expect(getProgressionMission(state)).toMatchObject({
      now: { title: 'Complete the next KB level' }, next: { title: 'Open the MB tier' },
    })
  })

  test('never offers to unlock retained Power after Reformat', () => {
    const state = factory()
    const near = { ...state, intro: { ...state.intro, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY / 2 } }
    expect(getProgressionMission(near).later?.title).toMatch(/Unlock Power/)
    const rebuilding = { ...near, intro: { ...near.intro, foundryResetCaps: { capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY } } }
    expect(getProgressionMission(rebuilding).later).toBeUndefined()
  })

  test('shows Overclock only after the final tier, and switches from Googol to Purge', () => {
    const state = factory()
    const final = { ...state, scaleUpTargetTierIndex: 9, owned: { ...state.owned, [lastTier.id]: 1 } }
    expect(getProgressionMission(final).next.title).toBe('Overclock')
    expect(getProgressionMission(final).later).toBeUndefined()
    const close = { ...final, resources: { ...state.resources, [MONEY_ID]: PURGE_THRESHOLD / 1e3 } }
    expect(getProgressionMission(close).now.title).toBe('Reach a googol')
    const reached = { ...close, resources: { ...close.resources, [MONEY_ID]: PURGE_THRESHOLD } }
    expect(getProgressionMission(reached).now.title).toBe('Make your first Purge')
    const restarted = { ...state, purge: { ...state.purge, count: 10, points: 12 } }
    expect(getProgressionMission(restarted).later).toEqual({ title: 'Unlock Compute', value: '12 / 100 PP' })
  })
})
