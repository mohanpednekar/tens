import { describe, expect, test } from 'vitest'
import {
  applyCacheWarm, buyTierQuantity, createInitialGameState, getDiskLadderSizeBits, getMissionUses, getOverclockRequirement, getScaleUpRequirement, getTierCost, isTierUnlocked, latchMainGameUnlocked,
  overclockGame, queueIntroCapacityUpgrade, queueIntroSpeedUpgrade, scaleUpGame, tickDiskLevelOneCachePull, tickDiskPull, tickGame,
} from 'game/engine'
import { markGuideSeen, mergeGuides, OPENING_GUIDE_ID } from 'game/guides'
import { INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, INTRO_DISK_UNLOCK_CAPACITY, MONEY_ID, PURGE_THRESHOLD, TIER_DEFINITIONS } from 'game/layers'
import { getProgressionMission, isMissionDone, recordMissionShown } from 'game/missions'

const fresh = () => createInitialGameState()
const firstTier = TIER_DEFINITIONS[0]
const secondTier = TIER_DEFINITIONS[1]
const tierSteps = current => ({ current, target: 10, unit: 'tiers open now', label: 'Factory tier roadmap' })
const lastTier = TIER_DEFINITIONS.at(-1)
const seen = (state, ...ids) => ids.reduce((game, id) => markGuideSeen(id)(game), state)
const foundry = (capacity = 8) => {
  const state = fresh()
  return seen({ ...state, intro: { ...state.intro, capacity, byteCreated: true } }, OPENING_GUIDE_ID, 'byteFoundry')
}
const builtFirstDisk = () => {
  const state = foundry(INTRO_DISK_UNLOCK_CAPACITY)
  return latchMainGameUnlocked({ ...state, intro: { ...state.intro, disksBuiltTotal: { 8000: 1 } } })
}
const factory = () => seen(builtFirstDisk(), 'factory')

describe('progression missions', () => {
  test('routes an eligible Reboot mission to Hyperscale', () => {
    const state = factory()
    const ready = { ...state, purge: { ...state.purge, points: 1e100 } }
    expect(getProgressionMission(ready)).toMatchObject({
      page: 'hyperscale', now: { title: 'Make your first Reboot', action: 'Go to Hyperscale' },
    })
  })

  test('starts after Ping and advances from bit collection directly through Compile', () => {
    expect(getProgressionMission(fresh())).toBeNull()
    const state = seen(fresh(), OPENING_GUIDE_ID)
    const pinged = { ...state, intro: { ...state.intro, bits: 1 } }
    expect(getProgressionMission(pinged).now).toMatchObject({ title: 'Collect 8 bits', progress: { current: 1, target: 8 } })
    expect(getProgressionMission({ ...pinged, intro: { ...pinged.intro, bits: 8 } }).now.title).toBe('Compile your first Byte')
    expect(getProgressionMission({ ...pinged, intro: { ...pinged.intro, byteCreated: true } }).now.title).toBe('Grow the Data Stream to 10 B')
  })

  test('keeps the next reachable doubling but counts only finished Capacity upgrades toward 1 KB', () => {
    const first = foundry()
    const steps = current => ({ current, target: 3, unit: 'steps to 1 KB' })
    expect(getProgressionMission(first)).toMatchObject({
      page: 'foundry', now: { title: 'Grow the Data Stream to 10 B', progress: steps(0) },
      next: { title: 'Reach 1 KB to unlock Storage Pools' },
    })
    const queued = queueIntroCapacityUpgrade(first)
    expect(getProgressionMission(queued).now.hint).toBe('Capacity upgrade running.')
    const inFlight = { ...queued, intro: { ...queued.intro, capacityUpgradeProgress: 4 } }
    expect(getProgressionMission(inFlight).now.progress).toEqual(steps(0))
    for (let completed = 1; completed < 3; completed++) {
      expect(getProgressionMission(foundry(8 * 10 ** completed)).now.progress).toEqual(steps(completed))
    }
    const almost = foundry(INTRO_DISK_UNLOCK_CAPACITY / 10)
    expect(getProgressionMission(almost)).toMatchObject({
      now: { title: 'Grow the Data Stream to 1 KB', progress: steps(2) },
      next: { title: 'Add your first disk' },
    })
    // Legacy off-ladder capacities report the upgrades still needed.
    expect(getProgressionMission(foundry(4096)).now.progress).toEqual(steps(2))
    const storage = foundry(INTRO_DISK_UNLOCK_CAPACITY)
    expect(getProgressionMission(storage)).toMatchObject({
      page: 'foundry', now: { title: 'Add your first disk', hint: 'Tap Install 1 KB disk. It’s free.' },
    })
    expect(getProgressionMission(builtFirstDisk())).toMatchObject({
      page: 'game', now: { action: 'Open the Factory' },
    })
  })

  test('points at Upgrade Bitrate while the Capacity button is held', () => {
    const state = foundry(80)
    const held = { ...state, intro: { ...state.intro, speedCapacity: 8 } }
    expect(getProgressionMission(held).now.hint).toBe('Tap Upgrade Bitrate first. Then Capacity fills much sooner.')
  })

  test('recommends Bitrate only when its separate purchase is actionable', () => {
    expect(getProgressionMission(foundry()).now.tip).toBeUndefined()
    const expanded = foundry(80)
    const ready = { ...expanded, intro: { ...expanded.intro, speedCapacity: 40, bits: 0 } }
    expect(getProgressionMission(ready).now.tip).toBe('Upgrade Bitrate makes bits arrive faster.')
    const upgrading = queueIntroSpeedUpgrade(ready)
    expect(getProgressionMission(upgrading).now.tip).toBeUndefined()
    expect(getProgressionMission(upgrading).now.hint).toContain('Bitrate upgrade')
    expect(getProgressionMission(upgrading).now.progress.current).toBe(1)
    const caughtUp = { ...ready, intro: { ...ready.intro, speedCapacity: 80 } }
    expect(getProgressionMission(caughtUp).now.tip).toBeUndefined()
    const synced = { ...ready, intro: { ...ready.intro, poolExponentBonuses: Object.fromEntries(Array.from({ length: 10 }, (_, i) => [i + 1, 1])) } }
    expect(getProgressionMission(synced).now.tip).toBeUndefined()
  })

  test('the first Factory mission does not preview Scale Up before two completed KB levels', () => {
    const initial = factory()
    expect(getProgressionMission(initial).now.hint).toBe('Each KB makes Bytes. Tap Buy on the KB row for more.')
    expect(getProgressionMission(initial).next).toEqual({ title: 'Complete 2 KB levels' })
    const almost = { ...initial, purchaseLevels: { tier01: 2 }, purchaseLevelProgress: { tier01: 7 } }
    expect(getProgressionMission(almost).now.hint).toBe('Buy more KB. Disks also complete levels for free.')
    expect(getProgressionMission(almost).next).toEqual({ title: 'Complete 2 KB levels' })
    const ready = { ...almost, purchaseLevels: { tier01: 3 } }
    expect(getProgressionMission(ready).next).toEqual({ title: 'Scale Up' })
  })

  test('counts each visible tier once, not purchases or completed levels', () => {
    const state = factory()
    expect(getProgressionMission(state).now.progress).toEqual(tierSteps(1))
    const mid = {
      ...state,
      purchaseLevels: { ...state.purchaseLevels, [firstTier.id]: 3 },
      purchaseLevelProgress: { ...state.purchaseLevelProgress, [firstTier.id]: 2 },
    }
    expect(getProgressionMission(mid)).toMatchObject({
      now: { title: 'Unlock the MB tier', progress: tierSteps(1) },
      next: { title: 'Scale Up' },
    })
    expect(getProgressionMission(mid).later).toBeUndefined()
    const ready = { ...mid, purchaseLevels: { ...mid.purchaseLevels, [firstTier.id]: 4 } }
    expect(getProgressionMission(ready).now).toMatchObject({
      title: 'Unlock the MB tier', hint: 'Scale Up restarts the Factory. Rebuild KB to open MB.', progress: tierSteps(1),
    })
    const scaled = scaleUpGame(ready)
    expect(getProgressionMission(scaled)).toMatchObject({
      now: { title: 'Unlock the MB tier', hint: 'Rebuild 2 KB levels to open MB.', progress: tierSteps(1) },
    })
    const reOpened = { ...scaled, purchaseLevels: { ...scaled.purchaseLevels, [firstTier.id]: 3 } }
    expect(getProgressionMission(reOpened).now).toMatchObject({
      title: 'Unlock the GB tier', progress: tierSteps(2),
    })
  })

  test('counts all ten steps when every tier is visible', () => {
    const state = factory()
    const purchaseLevels = Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 3]))
    const progress = { ...state, scaleUpTargetTierIndex: 9, purchaseLevels }
    expect(getProgressionMission(progress).now.progress).toEqual(tierSteps(10))
  })

  test('does not turn a hidden tier into a Now mission', () => {
    const state = { ...factory(), scaleUpTargetTierIndex: 2, scaleUpCount: 2, everUnlockedTierIds: { [secondTier.id]: true } }
    expect(getProgressionMission(state)).toMatchObject({
      now: { title: 'Unlock the MB tier', hint: 'Rebuild KB to open MB.' },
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
    expect(getProgressionMission(close)).toMatchObject({ id: 'googol', now: { title: 'Reach a googol' } })
    const reached = { ...close, resources: { ...close.resources, [MONEY_ID]: PURGE_THRESHOLD } }
    expect(getProgressionMission(reached).now.title).toBe('Make your first Purge')
    const restarted = { ...state, purge: { ...state.purge, count: 10, points: 12 } }
    expect(getProgressionMission(restarted).later).toEqual({ title: 'Unlock Compute', value: '12 / 100 PP' })
  })
})

describe('onboarding and repeatable mission history', () => {
  const show = state => {
    const current = getProgressionMission(state)
    return current ? recordMissionShown(current.id)(state) : state
  }

  test('a shown mission stays until another takes its place, then never returns', () => {
    const start = show(factory())
    expect(getProgressionMission(start).now.title).toBe('Grow the Factory')
    expect(show(start)).toBe(start)
    const moved = recordMissionShown('unlock:tier02')(start)
    expect(isMissionDone(moved, 'growFactory')).toBe(true)
    expect(getProgressionMission(moved)).toBeNull()
  })

  test('a mission that was never shown is not marked done', () => {
    const state = recordMissionShown('unlock:tier02')(factory())
    expect(isMissionDone(state, 'growFactory')).toBe(false)
    expect(getProgressionMission(state).now.title).toBe('Grow the Factory')
  })

  test('an interrupted goal comes back until it is reached', () => {
    const climbing = show(factory())
    const interrupted = recordMissionShown('firstPurge')(recordMissionShown('reboot')(climbing))
    expect(interrupted).toBe(climbing)
    expect(isMissionDone(interrupted, 'growFactory')).toBe(false)
    expect(getProgressionMission(interrupted).id).toBe('growFactory')
    expect(recordMissionShown('unlock:tier04')(factory())).toEqual(factory())
  })

  test('the first Purge has its own mission; Purge guidance ends after ten', () => {
    const state = factory()
    const final = { ...state, scaleUpTargetTierIndex: 9, owned: { ...state.owned, [lastTier.id]: 1 } }
    const frozen = { ...final, resources: { ...final.resources, [MONEY_ID]: PURGE_THRESHOLD } }
    expect(getProgressionMission(frozen).now.title).toBe('Make your first Purge')
    const repeat = { ...frozen, purge: { ...frozen.purge, count: 1, points: 1 } }
    expect(getProgressionMission(repeat)).toMatchObject({ id: 'purge', page: 'game', now: { title: 'Purge' } })
    // Purge interrupts like Reboot: showing it never retires it or the mission it covers.
    const climbing = recordMissionShown('scaleUp')(factory())
    expect(recordMissionShown('purge')(climbing)).toBe(climbing)
    expect(getProgressionMission(recordMissionShown('purge')(repeat))?.id).toBe('purge')
    expect(getProgressionMission({ ...repeat, purge: { ...repeat.purge, count: 9 } })?.id).toBe('purge')
    expect(getProgressionMission({ ...repeat, achievements: { counters: { purges: 10 } } })).toBeNull()
  })

  test('near a googol, Purge replaces a ready Scale Up or Overclock', () => {
    // As reported: every tier open, Scale Up ready, balance at 10^99 Bytes after an earlier Purge.
    const state = factory()
    const ready = {
      ...state,
      scaleUpTargetTierIndex: 9,
      purchaseLevels: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 4])),
      owned: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 1])),
      purge: { ...state.purge, count: 1, points: 1 },
    }
    const below = { ...ready, resources: { ...ready.resources, [MONEY_ID]: PURGE_THRESHOLD / 1e6 } }
    expect(['scaleUp', 'overclock']).toContain(getProgressionMission(below).id)
    const near = { ...ready, resources: { ...ready.resources, [MONEY_ID]: PURGE_THRESHOLD / 1e5 } }
    expect(getProgressionMission(near)).toMatchObject({
      id: 'purge', now: { title: 'Reach a googol to Purge', progress: { current: 95, target: 100, unit: 'powers of ten' } }, next: { title: 'Purge' },
    })
    const close = { ...ready, resources: { ...ready.resources, [MONEY_ID]: 1.272e99 * 8 } }
    expect(getProgressionMission(close).now.progress.current).toBe(99)
    // Overflow mode keeps production running past a googol, so Purge stays the player's own call.
    const overflow = { ...close, purge: { ...close.purge, unboundedUnlocked: true } }
    expect(getProgressionMission(overflow)?.id).not.toBe('purge')
  })

  test('the record survives loading and drops malformed entries', () => {
    const shown = recordMissionShown('unlock:tier02')(recordMissionShown('growFactory')(factory()))
    const saved = { ...shown.guides, missions: { ...shown.guides.missions, done: { ...shown.guides.missions.done, bogus: 'yes' } } }
    const loaded = mergeGuides(factory(), { ...saved, missionUses: { scaleUp: 8, overclock: 50, 'unlock:tier99': 3, 'unlock:tier02': -1 } })
    expect(loaded.guides.missions).toEqual({ done: { growFactory: true } })
    expect(loaded.guides.missionUses).toEqual({ scaleUp: 8, overclock: 10 })
    expect(mergeGuides(factory(), { ...shown.guides, missions: undefined }).guides.missions).toBeUndefined()
  })
})

describe('feature uses retire guidance, not the game action', () => {
  test('a tier reveal counts only when a purchase opens it, independently of other tiers', () => {
    const state = factory()
    const ready = {
      ...state,
      guides: { ...state.guides, missionUses: { 'unlock:tier02': 9 } },
      everUnlockedTierIds: { tier01: true, tier02: true },
      scaleUpTargetTierIndex: 1,
      scaleUpCount: 1,
      resources: { ...state.resources, [MONEY_ID]: 1e12 },
      purchaseLevels: { tier01: 2 },
    }
    expect(getProgressionMission(ready)?.id).toBe('unlock:tier02')
    expect(getMissionUses(recordMissionShown('unlock:tier02')(ready), 'unlock:tier02')).toBe(9)
    const partial = buyTierQuantity('tier01', 1)(ready)
    expect(getMissionUses(partial, 'unlock:tier02')).toBe(9)
    const revealed = buyTierQuantity('tier01', Number.MAX_SAFE_INTEGER)(partial)
    expect(getMissionUses(revealed, 'unlock:tier02')).toBe(10)
    expect(getMissionUses(revealed, 'unlock:tier03')).toBe(0)
    expect(isMissionDone(revealed, 'unlock:tier02')).toBe(true)
    expect(getProgressionMission(revealed)?.id).toBe('unlock:tier03')
  })

  test.each(['disk', 'cache'])('a tier’s own level-one %s pull counts its reveal once', source => {
    const state = factory()
    const size = getDiskLadderSizeBits(4) // The first MB disk funds the MB tier itself.
    const pull = source === 'disk' ? tickDiskPull : tickDiskLevelOneCachePull
    const ready = {
      ...state,
      everUnlockedTierIds: { tier01: true, tier02: true },
      purchaseLevels: { tier01: 2, tier02: 1 },
      resources: { ...state.resources, [MONEY_ID]: 1e12 },
      intro: {
        ...state.intro,
        disksBuiltTotal: { ...state.intro.disksBuiltTotal, [size]: 1 },
        disks: source === 'disk' ? { [size]: 1 } : {},
        diskCache: source === 'cache' ? { [size]: getTierCost(secondTier, 1) } : {},
      },
    }
    expect(isTierUnlocked(ready)(secondTier)).toBe(false)
    for (const previousUses of [8, 9]) {
      const tracked = { ...ready, guides: { ...ready.guides, missionUses: { 'unlock:tier02': previousUses } } }
      const opened = pull(tracked)
      expect(isTierUnlocked(opened)(secondTier)).toBe(true)
      expect(opened.purchaseLevels[secondTier.id]).toBe(source === 'disk' ? 2 : 1)
      expect(getMissionUses(opened, 'unlock:tier02')).toBe(previousUses + 1)
      expect(getMissionUses(opened, 'unlock:tier03')).toBe(0)
      expect(isMissionDone(opened, 'unlock:tier02')).toBe(previousUses === 9)

      // Revisit the real predecessor unlock path after the own-tier pull. At
      // 9 (below the cap) a duplicate would be detectable as 10.
      const afterPredecessor = buyTierQuantity('tier01', Number.MAX_SAFE_INTEGER)(pull(opened))
      expect(afterPredecessor.purchaseLevels.tier01).toBe(3)
      expect(getMissionUses(afterPredecessor, 'unlock:tier02')).toBe(previousUses + 1)
    }
  })

  test.each([8, 9])('Cache Warm counts a real MB reveal from %i uses only once', previousUses => {
    const state = factory()
    const locked = {
      ...state,
      cacheWarmUnlocked: true,
      intro: { ...state.intro, capacity: 8 * 1024 ** 2 },
      guides: { ...state.guides, missionUses: { 'unlock:tier02': previousUses } },
      everUnlockedTierIds: { tier01: true, tier02: true },
      purchaseLevels: { tier01: 2, tier02: 1 },
    }
    expect(isTierUnlocked(locked)(secondTier)).toBe(false)
    const opened = applyCacheWarm(locked)
    expect(isTierUnlocked(opened)(secondTier)).toBe(true)
    expect(opened.purchaseLevels[secondTier.id]).toBe(2)
    expect(getMissionUses(opened, 'unlock:tier02')).toBe(previousUses + 1)
    expect(isMissionDone(opened, 'unlock:tier02')).toBe(previousUses === 9)
    expect(applyCacheWarm(opened)).toBe(opened)

    const alreadyVisible = { ...locked, purchaseLevels: { ...locked.purchaseLevels, tier01: 3 } }
    expect(isTierUnlocked(alreadyVisible)(secondTier)).toBe(true)
    expect(getMissionUses(applyCacheWarm(alreadyVisible), 'unlock:tier02')).toBe(previousUses)
  })

  test.each([8, 9])('GB production counts the hidden MB reveal from %i uses only once', previousUses => {
    const state = factory()
    const ready = applyCacheWarm({
      ...state,
      cacheWarmUnlocked: true,
      intro: { ...state.intro, capacity: 8 * 1024 ** 3 },
      guides: { ...state.guides, missionUses: { 'unlock:tier02': previousUses } },
      everUnlockedTierIds: { tier01: true, tier02: true },
      purchaseLevels: { tier01: 2, tier02: 1 },
      resources: { ...state.resources, [MONEY_ID]: 1e12 },
    })
    expect(isTierUnlocked(ready)(TIER_DEFINITIONS[2])).toBe(true)
    expect(isTierUnlocked(ready)(secondTier)).toBe(false)
    // Suspend Byte generation so Foundry auto-invest cannot earn the same reveal via KB levels.
    const produce = tickGame(10, 1, { productionPause: 'compile' })
    const produced = produce(ready)
    expect(produced.purchaseLevels[firstTier.id]).toBe(2)
    expect(isTierUnlocked(produced)(secondTier)).toBe(true)
    expect(produced.purchaseLevels[secondTier.id]).toBe(1)
    expect(getMissionUses(produced, 'unlock:tier02')).toBe(previousUses + 1)
    expect(isMissionDone(produced, 'unlock:tier02')).toBe(previousUses === 9)
    const repeated = produce(produced)
    const bought = buyTierQuantity(firstTier.id, Number.MAX_SAFE_INTEGER)(repeated)
    expect(bought.purchaseLevels[firstTier.id]).toBe(3)
    expect(getMissionUses(bought, 'unlock:tier02')).toBe(previousUses + 1)
  })

  test('a paid Scale Up Head Start seeds the ladder without consuming a mission use', () => {
    const state = factory()
    const ready = {
      ...state,
      scaleUpHeadStartLevel: 1,
      guides: { ...state.guides, missionUses: { scaleUp: 8, 'unlock:tier02': 9 } },
      owned: { ...state.owned, [lastTier.id]: 1 },
      purchaseLevels: { ...state.purchaseLevels, [lastTier.id]: getOverclockRequirement(state) + 1 },
    }
    const restarted = overclockGame(ready)
    expect(restarted.scaleUpCount).toBe(1)
    expect(restarted.everUnlockedTierIds[secondTier.id]).toBe(true)
    expect(isTierUnlocked(restarted)(secondTier)).toBe(false)
    expect(getMissionUses(restarted, 'scaleUp')).toBe(8)
    expect(getMissionUses(restarted, 'unlock:tier02')).toBe(9)
  })

  test('the tenth Scale Up and tenth Overclock succeed but retire their own guidance', () => {
    const state = factory()
    const tracked = { ...state, guides: { ...state.guides, missionUses: { scaleUp: 9, overclock: 9 } } }
    expect(scaleUpGame(tracked)).toBe(tracked)
    const scaled = scaleUpGame({ ...tracked, purchaseLevels: { tier01: 4 } })
    expect(scaled.scaleUpCount).toBe(1)
    expect(isMissionDone(scaled, 'prepareScaleUp')).toBe(true)
    expect(isMissionDone(scaled, 'prepareOverclock')).toBe(false)

    const ready = {
      ...scaled,
      scaleUpTargetTierIndex: 9,
      owned: { ...scaled.owned, [lastTier.id]: 1 },
      purchaseLevels: { [lastTier.id]: getOverclockRequirement(scaled) + 1 },
    }
    expect(getProgressionMission(ready)?.id).toBe('overclock')
    const clocked = overclockGame(ready)
    expect(getMissionUses(clocked, 'overclock')).toBe(10)
    expect(getMissionUses(clocked, 'scaleUp')).toBe(10)
    expect(isMissionDone(clocked, 'prepareOverclock')).toBe(true)
    expect(mergeGuides(factory(), clocked.guides).guides.missionUses).toEqual({ scaleUp: 10, overclock: 10 })
  })

  test('retired Scale Up does not hide Overclock prep as QB levels make Scale Up ready', () => {
    const state = factory()
    const climbing = {
      ...state,
      purge: { ...state.purge, count: 1 },
      guides: { ...state.guides, scaleUpRevealed: true, missionUses: { scaleUp: 10 } },
      scaleUpCount: 9,
      scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 1,
      owned: { ...state.owned, [lastTier.id]: 1 },
    }
    expect(getScaleUpRequirement(climbing)).toBe(3)
    expect(getOverclockRequirement(climbing)).toBe(5)
    const levels = raw => ({ ...climbing, purchaseLevels: { ...climbing.purchaseLevels, [lastTier.id]: raw } })
    expect(getProgressionMission(levels(3))?.id).toBe('prepareOverclock')
    const scaleReady = levels(4)
    const uncapped = { ...scaleReady, guides: { ...scaleReady.guides, missionUses: { scaleUp: 9 } } }
    expect(getProgressionMission(uncapped)?.id).toBe('scaleUp')
    expect(getProgressionMission(scaleReady)).toMatchObject({
      id: 'prepareOverclock', next: { title: 'Overclock', value: '3 / 5 QB levels' },
    })
    const bothRetired = { ...scaleReady, guides: { ...scaleReady.guides, missionUses: { scaleUp: 10, overclock: 10 } } }
    expect(getProgressionMission(bothRetired)).toBeNull()
    expect(getProgressionMission(levels(6))?.id).toBe('overclock')
  })

  test('retired Scale Up guidance falls through to the next Overclock after a previous claim', () => {
    const state = factory()
    const rebuilding = {
      ...state,
      guides: { ...state.guides, scaleUpRevealed: true, missionUses: { scaleUp: 10, overclock: 1 } },
      scaleUpCount: 9,
      scaleUpTargetTierIndex: TIER_DEFINITIONS.length - 1,
      overclockLastClaimCompletedLevels: 7,
      owned: { ...state.owned, [lastTier.id]: 1 },
    }
    const levels = raw => ({ ...rebuilding, purchaseLevels: { ...rebuilding.purchaseLevels, [lastTier.id]: raw } })
    expect(getOverclockRequirement(rebuilding)).toBe(11)
    expect(getProgressionMission(levels(3))).toMatchObject({
      id: 'prepareOverclock', next: { title: 'Overclock', value: '2 / 11 QB levels' },
    })
    expect(getProgressionMission(levels(6))).toMatchObject({
      id: 'prepareOverclock', next: { title: 'Overclock', value: '5 / 11 QB levels' },
    })
    expect(getProgressionMission(levels(12))?.id).toBe('overclock')
    const bothRetired = { ...levels(3), guides: { ...rebuilding.guides, missionUses: { scaleUp: 10, overclock: 10 } } }
    expect(getProgressionMission(bothRetired)).toBeNull()
  })

  test('after ten Reboots, their prompt does not take precedence over other missions', () => {
    const state = factory()
    const ready = { ...state, purge: { ...state.purge, points: 1e100 }, era: { ...state.era, count: 9 } }
    expect(getProgressionMission(ready)?.id).toBe('reboot')
    const done = { ...ready, era: { ...ready.era, count: 10 } }
    expect(getProgressionMission(done)?.id).not.toBe('reboot')
  })
})
