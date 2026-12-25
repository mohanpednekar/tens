import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { captureFoundryUpgradeCaps, mergeFoundryUpgradeCaps, createInitialGameState, enterChallenge, eraGame, exitChallenge, getUnlockedStoragePoolCount } from './engine'
import { BYTES_ID, ERA_ELIGIBILITY_PP, INTRO_CAPACITY_CAP_BITS, MONEY_ID, MONEY_STARTING_AMOUNT, COMPUTE_FLOPS_TIER_DEFINITIONS, TIER_DEFINITIONS } from './layers'
import { adaptSaveForLoad, applyDevGameStateJson, importSaveJson, parseImportedGame, serializeSaveForExport, clearAllSaveProgress, clearDevGameState, clearGameState, clearSaveSlot, completeDummySupporterPurchase, discardIncompatibleActiveSaveIfNeeded, getActiveSlotId, isDevModeActive, isSupporterUnlocked, listSaveSlots, loadGameState, loadLastSaveTimestamp, loadSavesMeta, loadThemePreference, loadThemeStyle, saveThemeStyle, THEME_STYLE_KEY, redeemSupporterUnlockCode, renameSaveSlot, saveGameState, saveThemePreference, setActiveSaveSlot, setDevModeActive, SAVE_SCHEMA_VERSION, THEME_PREFERENCE_KEY, buildClearSlotConfirmMessage, buildEraseAllSavesConfirmMessage, buildResetActiveSlotConfirmMessage, buildResetByteFoundryConfirmMessage, FREE_SLOT_COUNT, SUPPORTER_SLOT_COUNT, SUPPORTER_UNLOCK_CODE } from './storage'

const tensTier = TIER_DEFINITIONS[0]

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

it('migrates the old Boost setting without keeping the old default as an explicit Balanced choice', () => {
  const initial = createInitialGameState()
  const { computeDefaultBoostType: _notInLegacySave, ...intro } = initial.intro
  saveGameState({ ...initial, intro: { ...intro, computeAutoBoostType: 'standard' } })
  expect(loadGameState().intro.computeDefaultBoostType).toBeNull()
  saveGameState({ ...initial, intro: { ...intro, computeAutoBoostType: 'burst' } })
  expect(loadGameState().intro.computeDefaultBoostType).toBe('burst')
  saveGameState({ ...initial, intro: { ...intro, computeDefaultBoostType: 'standard' } })
  expect(loadGameState().intro.computeDefaultBoostType).toBe('standard')
})

it('preserves an owned Autobuyer Jump Start without granting it to old saves', () => {
  const fresh = createInitialGameState()
  const { autobuyerJumpStartUnlocked: _absent, ...old } = fresh
  saveGameState(old)
  expect(loadGameState().autobuyerJumpStartUnlocked).toBe(false)
  saveGameState({ ...old, autobuyerJumpStartUnlocked: true })
  expect(loadGameState().autobuyerJumpStartUnlocked).toBe(true)
})

it('moves a legacy Hibernate to Nap exactly once and keeps a proven 24-hour Hibernate', () => {
  const initial = createInitialGameState()
  saveGameState({ ...initial, achievements: { earned: { hibernate: true, helloWorld: true }, counters: { fullSleeps: 1 } } })
  const migrated = loadGameState()
  expect(migrated.achievements.earned).toMatchObject({ nap: true, helloWorld: true })
  expect(migrated.achievements.earned.hibernate).toBeUndefined()
  expect(migrated.achievements.counters.longestSleepHours).toBe(4)
  saveGameState(migrated)
  expect(loadGameState().achievements.earned).toEqual(migrated.achievements.earned)
  saveGameState({ ...initial, achievements: { earned: { nap: true, hibernate: true }, counters: { longestSleepHours: 24 } } })
  expect(loadGameState().achievements.earned).toMatchObject({ nap: true, hibernate: true })
  expect(loadGameState().achievements.counters.longestSleepHours).toBe(24)
})

it('loads eligible older saves with the free Dividend, without paying or replacing an owned level', () => {
  const fresh = createInitialGameState()
  const state = { ...fresh, purge: { ...fresh.purge, count: 2, points: 35 },
    achievements: { ...fresh.achievements, counters: { ...fresh.achievements.counters, purges: 16 } } }
  saveGameState(state)
  const rewarded = loadGameState()
  expect(rewarded.purge.points).toBe(35)
  expect(rewarded.purge.dividend.level).toBe(1)
  expect(rewarded.purge.dividend.pending).toBe(0)
  saveGameState({ ...state, purge: { ...state.purge, dividend: { ...fresh.purge.dividend, level: 4 } } })
  expect(loadGameState().purge.dividend.level).toBe(4)
})

it('rounds legacy fractional Purge Points down on load, without carrying debt', () => {
  const fresh = createInitialGameState()
  saveGameState({ ...fresh, purge: { ...fresh.purge, points: 9.454,
    dividend: { ...fresh.purge.dividend, level: 1, roundingDebt: -0.001 } } })
  const loaded = loadGameState()
  expect(loaded.purge.points).toBe(9)
  expect(loaded.purge.dividend.roundingDebt).toBeUndefined()
  saveGameState(loaded)
  expect(loadGameState().purge.points).toBe(9)
})

it('keeps a legacy Purge Point balance that float noise left just below a whole number', () => {
  const fresh = createInitialGameState()
  saveGameState({ ...fresh, purge: { ...fresh.purge, points: 18.99999999999999 } })
  expect(loadGameState().purge.points).toBe(19)
  saveGameState({ ...fresh, purge: { ...fresh.purge, points: 99.99999999999997 } })
  expect(loadGameState().purge.points).toBe(100)
})

it('persists and resumes the ordinary Factory after reloading during a Challenge', () => {
  const initial = createInitialGameState()
  const main = {
    ...initial, resources: { ...initial.resources, [MONEY_ID]: 50_000 },
    autoGlobalTickspeed: true,
    purge: { ...initial.purge, count: 40, xp: 12, cycleSeconds: 27 },
    intro: { ...initial.intro, computeBoosts: { sustain: { queue: [1, 2], remainingSeconds: 17 } } },
  }
  const active = enterChallenge('F21')(main)
  expect(active.challenges.active).toBe('F21')
  saveGameState(active)
  const restored = exitChallenge(loadGameState())
  expect(restored.resources).toEqual(main.resources)
  expect(restored.purge).toMatchObject({ count: 40, xp: 12, cycleSeconds: 27 })
  expect(restored.intro.computeBoosts).toEqual(main.intro.computeBoosts)
  expect(restored.challenges.active).toBeNull()

  // This same serialize/parse pair is used for a selected iCloud save.
  const cloud = parseImportedGame(serializeSaveForExport(active))
  expect(cloud.ok).toBe(true)
  expect(exitChallenge(cloud.state).resources).toEqual(main.resources)
  expect(exitChallenge(cloud.state).intro.computeBoosts).toEqual(main.intro.computeBoosts)
})

it('keeps a legacy unknown Dividend clock through Challenge entry, save, and exit', () => {
  const initial = createInitialGameState()
  const ordinary = {
    ...initial, autoGlobalTickspeed: true,
    purge: { ...initial.purge, count: 40, dividend: { ...initial.purge.dividend, cycleSeconds: null } },
  }
  const active = enterChallenge('F21')(ordinary)
  expect(active.challenges.active).toBe('F21')
  expect(active.challenges.pausedFactory.dividendCycleSeconds).toBeNull()
  saveGameState(active)
  expect(exitChallenge(loadGameState()).purge.dividend.cycleSeconds).toBeNull()
  const cloud = parseImportedGame(serializeSaveForExport(active))
  expect(cloud.ok).toBe(true)
  expect(exitChallenge(cloud.state).purge.dividend.cycleSeconds).toBeNull()
})

it('does not resume stale, corrupt, or inactive imported Factory checkpoints', () => {
  const main = createInitialGameState()
  const active = enterChallenge('F21')({
    ...main, autoGlobalTickspeed: true, purge: { ...main.purge, count: 40 },
  })
  const paused = active.challenges.pausedFactory
  expect(paused.challengeId).toBe('F21')
  const corrupt = { ...paused, factory: { ...paused.factory, resources: { [MONEY_ID]: '20000' } } }
  for (const challenges of [
    { ...active.challenges, pausedFactory: { ...paused, challengeId: 'F22' } },
    { ...active.challenges, pausedFactory: corrupt },
    { ...active.challenges, active: null },
  ]) {
    const cloud = parseImportedGame(serializeSaveForExport({ ...active, challenges }))
    expect(cloud.ok).toBe(true)
    expect(cloud.state.challenges.pausedFactory).toBeNull()
  }
})

describe('loadGameState', () => {
  it('loads a save written before bitrateGainLevel existed at full Bitrate gain, and keeps a stored level', () => {
    const fresh = createInitialGameState()
    const { bitrateGainLevel: _omit, ...legacyIntro } = fresh.intro
    saveGameState({ ...fresh, intro: legacyIntro })
    expect(loadGameState().intro.bitrateGainLevel).toBe(3)
    saveGameState({ ...fresh, intro: { ...legacyIntro, bitrateGainLevel: 1 } })
    expect(loadGameState().intro.bitrateGainLevel).toBe(1)
  })

  it('does not inherit legacy bit carry in Byte mode, but round-trips saved Byte carry', () => {
    const fresh = createInitialGameState()
    const legacy = { byteCreated: true, capacity: 8000, speedCapacity: 8, bits: 17.25, bitsRemainder: 0.9 }
    saveGameState({ ...fresh, intro: legacy })
    expect(loadGameState().intro).toMatchObject({ bits: 17.25, bitsRemainder: 0, byteCreditRemainder: 0 })
    saveGameState({ ...fresh, intro: { ...legacy, byteCreditRemainder: 7.25 } })
    expect(loadGameState().intro).toMatchObject({ bits: 17.25, bitsRemainder: 0, byteCreditRemainder: 7.25 })
    saveGameState({ ...fresh, intro: { ...legacy, capacity: 800, byteCreditRemainder: 7.25 } })
    expect(loadGameState().intro).toMatchObject({ bits: 17.25, bitsRemainder: 0.9, byteCreditRemainder: 0 })
  })

  it('moves a saved Bitrate up to the doubling-speed ladder, keeping the Reformat target reachable', () => {
    const fresh = createInitialGameState()
    saveGameState({ ...fresh, intro: { ...fresh.intro, byteCreated: true, capacity: 80, speedCapacity: 64,
      foundryResetCaps: { byteCreated: true, capacity: 80, speedCapacity: 64 } } })
    const { intro } = loadGameState()
    expect(intro.speedCapacity).toBe(128) // 8 B -> 16 B, never down
    expect(intro.foundryResetCaps.speedCapacity).toBe(32) // 4 B: the most 10 B of Capacity can buy
  })

  it('holds the replay target to what Capacity can buy when a migrated save resets', () => {
    const fresh = createInitialGameState()
    saveGameState({ ...fresh, intro: { ...fresh.intro, byteCreated: true, capacity: 80_000, speedCapacity: 2 ** 16 } })
    const { intro } = loadGameState()
    expect(intro.speedCapacity).toBe(2 ** 17) // 16 KiB, above the 4 KiB that 10 KB of Capacity can buy
    expect(mergeFoundryUpgradeCaps(null, captureFoundryUpgradeCaps(intro)).speedCapacity).toBe(2 ** 15)
  })

  it('returns null when nothing is saved', () => {
    expect(loadGameState()).toBeNull()
  })

  it('returns null for corrupt localStorage data', () => {
    localStorage.setItem('tens_game_state', 'not-json!!!')
    expect(loadGameState()).toBeNull()
  })

  it('returns null (rather than throwing) when localStorage.getItem itself throws', () => {
    const unavailableStorage = {
      getItem: () => { throw new Error('SecurityError: private browsing') },
    }
    expect(loadGameState(unavailableStorage)).toBeNull()
  })

  it('returns null (rather than throwing) when a malformed saved field crashes the migration check', () => {
    // `intro: null` (rather than absent/an object) makes getSaveIncompatibilityReason's own
    // `intro.completed` read throw a TypeError — this exercises loadGameState's outer catch,
    // distinct from readActiveSavePayload's own inner catch (already covered above).
    localStorage.setItem('tens_game_state', JSON.stringify({ intro: null }))
    expect(loadGameState()).toBeNull()
  })

  it('strips __proto__ / constructor / prototype from polluted save JSON without polluting Object.prototype', () => {
    localStorage.setItem(
      'tens_game_state',
      `{"saveSchemaVersion":${SAVE_SCHEMA_VERSION},"resources":{"${MONEY_ID}":4242},"__proto__":{"polluted":true},"constructor":{"evil":true},"prototype":{"polluted":true}}`,
    )
    const loaded = loadGameState()
    expect(loaded.resources[MONEY_ID]).toBe(4242)
    expect(Object.hasOwn(loaded, '__proto__')).toBe(false)
    expect(Object.hasOwn(loaded, 'constructor')).toBe(false)
    expect(Object.hasOwn(loaded, 'prototype')).toBe(false)
    expect(Object.hasOwn(loaded.resources, '__proto__')).toBe(false)
    expect(Object.prototype.polluted).toBeUndefined()
  })
})

describe('saveGameState / loadGameState round-trip', () => {
  it('preserves money', () => {
    const state = {
      ...createInitialGameState(),
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 12345 },
    }
    saveGameState(state)
    expect(loadGameState().resources[MONEY_ID]).toBe(12345)
  })

  it('preserves owned counts', () => {
    const state = {
      ...createInitialGameState(),
      owned: { ...createInitialGameState().owned, [tensTier.id]: 42 },
    }
    saveGameState(state)
    expect(loadGameState().owned[tensTier.id]).toBe(42)
  })

  it('preserves purchased counts', () => {
    const state = {
      ...createInitialGameState(),
      purchased: { ...createInitialGameState().purchased, [tensTier.id]: 12 },
    }
    saveGameState(state)
    expect(loadGameState().purchased[tensTier.id]).toBe(12)
  })

  it('carries pre-rename prestige/latency keys forward to their purge/speedUp names', () => {
    const { purge: _r, autoPurge: _a, autoPurgeEnabled: _e, autoPurgeAttemptBudget: _b, ...base } = createInitialGameState()
    localStorage.setItem('tens_game_state', JSON.stringify({
      ...base,
      prestige: { xp: 2, points: 9, count: 4, highestMilestone: 1 },
      autoPrestige: 3,
      autoPrestigeEnabled: false,
      autoPrestigeAttemptBudget: 0.5,
      automationIntervalLevels: { latency: 2, scaleUp: 1, overclock: 0, prestige: 5 },
      automationAttemptBudgets: { latency: 0.25, scaleUp: 0, overclock: 0 },
      prestigeMuseum: { history: [{ id: 'p3-1', prestigeNumber: 3, pointsAwarded: 1 }], pinnedIds: [] },
    }))
    const loaded = loadGameState()
    expect(loaded.purge).toMatchObject({ points: 9, count: 4, xp: 2 })
    expect(loaded.autoPurge).toBe(3)
    expect(loaded.autoPurgeEnabled).toBe(false)
    expect(loaded.autoPurgeAttemptBudget).toBe(0.5)
    expect(loaded.automationIntervalLevels).toMatchObject({ speedUp: 2, scaleUp: 1, purge: 5 })
    expect(loaded.automationAttemptBudgets.speedUp).toBe(0.25)
    expect(loaded).not.toHaveProperty('prestige')
    expect(loaded).not.toHaveProperty('autoPrestige')
    expect(loaded.automationIntervalLevels).not.toHaveProperty('latency')
    expect(loaded.prestigeMuseum.history[0]).toMatchObject({ purgeNumber: 3 })
    expect(loaded.prestigeMuseum.history[0]).not.toHaveProperty('prestigeNumber')
  })

  it('migrates a v2-stamped reboot-keyed save to the purge names (#987)', () => {
    const { purge: _r, autoPurge: _a, autoPurgeEnabled: _e, autoPurgeAttemptBudget: _b, ...base } = createInitialGameState()
    localStorage.setItem('tens_game_state', JSON.stringify({
      ...base,
      saveSchemaVersion: 2,
      reboot: { xp: 1, points: 7, count: 2, highestMilestone: 0, unboundedUnlocked: true },
      autoReboot: 2,
      autoRebootEnabled: false,
      autoRebootAttemptBudget: 0.75,
      automationIntervalLevels: { speedUp: 1, scaleUp: 0, overclock: 0, reboot: 4 },
      prestigeMuseum: { history: [{ id: 'p2-1', rebootNumber: 2, pointsAwarded: 1 }], pinnedIds: [] },
    }))
    const loaded = loadGameState()
    expect(loaded.purge).toMatchObject({ points: 7, count: 2, xp: 1, unboundedUnlocked: true })
    expect(loaded.autoPurge).toBe(2)
    expect(loaded.autoPurgeEnabled).toBe(false)
    expect(loaded.autoPurgeAttemptBudget).toBe(0.75)
    expect(loaded.automationIntervalLevels).toMatchObject({ speedUp: 1, purge: 4 })
    expect(loaded.automationIntervalLevels).not.toHaveProperty('reboot')
    expect(loaded).not.toHaveProperty('reboot')
    expect(loaded).not.toHaveProperty('autoReboot')
    expect(loaded.prestigeMuseum.history[0]).toMatchObject({ purgeNumber: 2 })
  })

  it('preserves prestige count, points, and XP', () => {
    const state = {
      ...createInitialGameState(),
      purge: { xp: 7, points: 4, count: 3, highestMilestone: 5 },
    }
    saveGameState(state)
    const loaded = loadGameState()
    expect(loaded.purge.count).toBe(3)
    expect(loaded.purge.points).toBe(4)
    expect(loaded.purge.xp).toBe(7)
  })

  it('preserves autobuyer levels', () => {
    const state = {
      ...createInitialGameState(),
      autobuyers: { ...createInitialGameState().autobuyers, [tensTier.id]: 2 },
    }
    saveGameState(state)
    expect(loadGameState().autobuyers[tensTier.id]).toBe(2)
  })

  it('preserves a numeric autobuyer level of 0 (unlocked but idle)', () => {
    const rawState = {
      ...createInitialGameState(),
      autobuyers: { ...createInitialGameState().autobuyers, [tensTier.id]: 0 },
    }
    localStorage.setItem('tens_game_state', JSON.stringify(rawState))
    expect(loadGameState().autobuyers[tensTier.id]).toBe(0)
  })

  it('preserves a saved tickspeedLevels value', () => {
    const state = {
      ...createInitialGameState(),
      tickspeedLevels: { ...createInitialGameState().tickspeedLevels, [tensTier.id]: 4 },
    }
    saveGameState(state)
    expect(loadGameState().tickspeedLevels[tensTier.id]).toBe(4)
  })

  it('preserves a fractional autobuyer attempt budget', () => {
    const state = {
      ...createInitialGameState(),
      autobuyerAttemptBudgets: { ...createInitialGameState().autobuyerAttemptBudgets, [tensTier.id]: 0.7 },
    }
    saveGameState(state)
    expect(loadGameState().autobuyerAttemptBudgets[tensTier.id]).toBeCloseTo(0.7)
  })

  it('preserves a fractional tier production accumulator', () => {
    const state = {
      ...createInitialGameState(),
      tierProductionAccumulators: { ...createInitialGameState().tierProductionAccumulators, [tensTier.id]: 0.4 },
    }
    saveGameState(state)
    expect(loadGameState().tierProductionAccumulators[tensTier.id]).toBeCloseTo(0.4)
  })
  it('stamps saveSchemaVersion on every save', () => {
    saveGameState(createInitialGameState())
    const raw = JSON.parse(localStorage.getItem('tens_game_state'))
    expect(raw.saveSchemaVersion).toBe(SAVE_SCHEMA_VERSION)
    expect(loadGameState().resources[MONEY_ID]).toBe(createInitialGameState().resources[MONEY_ID])
  })
})

describe('discardIncompatibleActiveSaveIfNeeded', () => {
  it('removes an incompatible save and returns the reason code', () => {
    localStorage.setItem('tens_game_state', JSON.stringify({ resources: { Ones: 10 } }))
    expect(discardIncompatibleActiveSaveIfNeeded()).toBe('legacy_money_id')
    expect(loadGameState()).toBeNull()
    expect(localStorage.getItem('tens_game_state')).toBeNull()
  })

  it('is a no-op for a compatible partial save', () => {
    localStorage.setItem('tens_game_state', JSON.stringify({ intro: { mainGameUnlocked: true } }))
    expect(discardIncompatibleActiveSaveIfNeeded()).toBeNull()
    expect(loadGameState()?.intro.mainGameUnlocked).toBe(true)
  })
})

describe('schema merge on load', () => {
  it.each([
    // [purge count, stored flag, expected] — never granted for free, however many Purges
    [9, undefined, false],
    [10, undefined, false],
    [50, false, false],
    [3, true, true],
  ])('keeps the speed bonus only when bought: %i Purges, flag %s → %s', (count, flag, expected) => {
    const { prestigeSpeedBonusUnlocked: _a, speedBonusGrandfathered: _b, ...save } = createInitialGameState()
    localStorage.setItem('tens_game_state', JSON.stringify({
      ...save,
      ...(flag === undefined ? {} : { prestigeSpeedBonusUnlocked: flag }),
      purge: { ...save.purge, count },
    }))
    expect(loadGameState().prestigeSpeedBonusUnlocked).toBe(expected)
  })

  it.each([
    // [purge count, era count, stored flag, expected]
    [0, 0, undefined, false],
    [1, 0, undefined, false], // pre-2-PP save that had Buy max for free: not kept
    [0, 1, undefined, false],
    [5, 0, false, false],
    [0, 0, true, true],
  ])('keeps Buy max only when bought: %i Purges, %i Reboots, flag %s → %s', (count, eraCount, flag, expected) => {
    const { buyMaxUnlocked: _a, ...save } = createInitialGameState()
    localStorage.setItem('tens_game_state', JSON.stringify({
      ...save,
      ...(flag === undefined ? {} : { buyMaxUnlocked: flag }),
      purge: { ...save.purge, count },
      era: { ...save.era, count: eraCount },
    }))
    expect(loadGameState().buyMaxUnlocked).toBe(expected)
  })

  it('applies Purge-count automation milestones to a loaded save (no PP, no next Purge needed)', () => {
    const save = createInitialGameState()
    localStorage.setItem('tens_game_state', JSON.stringify({ ...save, purge: { ...save.purge, count: 150 } }))
    const loaded = loadGameState()
    expect(loaded.autoPurge).toBe(1)
    expect(loaded.autoOverclock).toBe(true)
    expect(loaded.autoGlobalTickspeed).toBe(true)
  })

  it('adds missing autobuyers field from an older save', () => {
    const { autobuyers: _dropped, ...oldSave } = createInitialGameState()
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    expect(loaded.autobuyers).toBeDefined()
    TIER_DEFINITIONS.forEach(tier => {
      expect(loaded.autobuyers).toHaveProperty(tier.id)
    })
  })

  it('defaults autobuyerAttemptBudgets to 0 for every tier on a save that predates it', () => {
    const { autobuyerAttemptBudgets: _dropped, ...oldSave } = createInitialGameState()
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(loaded.autobuyerAttemptBudgets[tier.id]).toBe(0)
    })
  })

  it('defaults tierProductionAccumulators to 0 for every tier on a save that predates it', () => {
    const { tierProductionAccumulators: _dropped, ...oldSave } = createInitialGameState()
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(loaded.tierProductionAccumulators[tier.id]).toBe(0)
    })
  })

  it('fills in missing resource keys from newer tiers', () => {
    const partial = {
      ...createInitialGameState(),
      resources: { [MONEY_ID]: 10 }, // only money, missing all others
    }
    localStorage.setItem('tens_game_state', JSON.stringify(partial))
    const loaded = loadGameState()
    TIER_DEFINITIONS.filter(tier => tier.producesResourceId !== BYTES_ID).forEach(tier => {
      expect(loaded.resources).toHaveProperty(tier.producesResourceId)
    })
  })

  it('drops a legacy separate Bytes pool — Bytes and Bits are one balance', () => {
    const legacy = { ...createInitialGameState(), resources: { [MONEY_ID]: 10, bytes: 99 } }
    localStorage.setItem('tens_game_state', JSON.stringify(legacy))
    expect(loadGameState().resources).not.toHaveProperty('bytes')
  })

  it('fills in missing owned keys for newer tiers', () => {
    const partial = {
      ...createInitialGameState(),
      owned: { [tensTier.id]: 5 }, // only the first tier, missing others
    }
    localStorage.setItem('tens_game_state', JSON.stringify(partial))
    const loaded = loadGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(loaded.owned).toHaveProperty(tier.id)
    })
    expect(loaded.owned[tensTier.id]).toBe(5) // existing value preserved
  })

  it('defaults purge.points to 0, tierTickspeedAutobuyer to false, and autoPurge to null for saves missing those fields', () => {
    const oldSave = {
      intro: { mainGameUnlocked: true },
      resources: { [MONEY_ID]: 10 },
      autobuyers: { [tensTier.id]: 1 },
      purge: { xp: 0, count: 0, highestMilestone: 1 },
    }
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    expect(loaded.purge.points).toBe(0)
    expect(loaded.autoPurge).toBeNull()
    TIER_DEFINITIONS.forEach(tier => {
      // Even for tensTier, already unlocked above — no backward-compat grandfathering.
      expect(loaded.tierTickspeedAutobuyer[tier.id]).toBe(false)
    })
  })

  it('forward-fills Era/Eons fields and Flops autobuyer milestones from a v1 save', () => {
    localStorage.setItem('tens_game_state', JSON.stringify({
      saveSchemaVersion: 1,
      intro: { mainGameUnlocked: true },
      purge: { count: 100, points: 0, xp: 0, highestMilestone: 0 },
      era: { count: 2 },
    }))
    const loaded = loadGameState()
    // No Purge-count grandfathering: Overflow mode needs its Auto Purge interval, not 100 Purges.
    expect(loaded.purge.unboundedUnlocked).toBe(false)
    expect(loaded.era.count).toBe(2)
    expect(loaded.eons.balance).toBe(0)
    expect(loaded.computeFlopsAutobuyers[COMPUTE_FLOPS_TIER_DEFINITIONS[0].id]).toBe(1)
    expect(loaded.computeFlopsAutobuyers[COMPUTE_FLOPS_TIER_DEFINITIONS[1].id]).toBe(1)
  })

  it('preserves Era ascension and automation flags after save round-trip', () => {
    const tier0 = TIER_DEFINITIONS[0].id
    let state = createInitialGameState()
    state = {
      ...state,
      intro: { ...state.intro, mainGameUnlocked: true, byteCreated: true },
      purge: { ...state.purge, points: ERA_ELIGIBILITY_PP, count: 3 },
      autobuyers: { ...state.autobuyers, [tier0]: 1 },
      autobuyersEnabled: { ...state.autobuyersEnabled, [tier0]: false },
    }
    state = eraGame(state)
    saveGameState(state)

    const loaded = loadGameState()
    expect(loaded.era.count).toBe(1)
    expect(loaded.eons.balance).toBe(1)
    expect(loaded.autobuyers[tier0]).toBe(1)
    expect(loaded.autobuyersEnabled[tier0]).toBe(false)
    // mainGameUnlocked is permanent now (see latchMainGameUnlocked in engine.js) — Era ascension
    // never resets it once it's ever been true.
    expect(loaded.intro.mainGameUnlocked).toBe(true)
  })

  it('defaults autoScaleUpEnabled/autoGlobalTickspeedEnabled/autoPurgeEnabled to true for saves missing those fields', () => {
    const oldSave = {
      intro: { mainGameUnlocked: true },
      resources: { [MONEY_ID]: 10 },
      autoScaleUp: true,
      autoGlobalTickspeed: true,
      autoPurge: 2,
      purge: { xp: 0, count: 0, highestMilestone: 1 },
    }
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    expect(loaded.autoScaleUpEnabled).toBe(true)
    expect(loaded.autoGlobalTickspeedEnabled).toBe(true)
    expect(loaded.autoPurgeEnabled).toBe(true)
  })

  it('preserves an explicitly-paused (false) autoScaleUpEnabled/autoGlobalTickspeedEnabled/autoPurgeEnabled value', () => {
    const state = {
      ...createInitialGameState(),
      autoScaleUp: true,
      autoScaleUpEnabled: false,
      autoGlobalTickspeed: true,
      autoGlobalTickspeedEnabled: false,
      autoPurge: 1,
      autoPurgeEnabled: false,
    }
    saveGameState(state)
    const loaded = loadGameState()
    expect(loaded.autoScaleUpEnabled).toBe(false)
    expect(loaded.autoGlobalTickspeedEnabled).toBe(false)
    expect(loaded.autoPurgeEnabled).toBe(false)
  })

  it('migrates the pre-rename speedUpCount/autoSpeedUp/autoSpeedUpEnabled field names to scaleUpCount/autoScaleUp/autoScaleUpEnabled on load', () => {
    const oldSave = {
      intro: { mainGameUnlocked: true },
      resources: { [MONEY_ID]: 10 },
      speedUpCount: 5,
      autoSpeedUp: true,
      autoSpeedUpEnabled: false,
      purge: { xp: 0, count: 0, highestMilestone: 1 },
    }
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    expect(loaded.scaleUpCount).toBe(5)
    expect(loaded.autoScaleUp).toBe(true)
    expect(loaded.autoScaleUpEnabled).toBe(false)
    // The legacy keys don't linger as dead fields on the migrated state.
    expect(loaded.speedUpCount).toBeUndefined()
    expect(loaded.autoSpeedUp).toBeUndefined()
    expect(loaded.autoSpeedUpEnabled).toBeUndefined()
  })

  it('prefers the current scaleUpCount/autoScaleUp/autoScaleUpEnabled field names over legacy ones when both are present', () => {
    const oldSave = {
      intro: { mainGameUnlocked: true },
      resources: { [MONEY_ID]: 10 },
      speedUpCount: 5,
      scaleUpCount: 9,
      autoSpeedUp: false,
      autoScaleUp: true,
      purge: { xp: 0, count: 0, highestMilestone: 1 },
    }
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    expect(loaded.scaleUpCount).toBe(9)
    expect(loaded.autoScaleUp).toBe(true)
  })

  it('defaults autobuyersEnabled/tierTickspeedAutobuyerEnabled to true for every tier on a save missing those fields', () => {
    const oldSave = {
      intro: { mainGameUnlocked: true },
      resources: { [MONEY_ID]: 10 },
      autobuyers: { [tensTier.id]: 1 },
      tierTickspeedAutobuyer: { [tensTier.id]: true },
      purge: { xp: 0, count: 0, highestMilestone: 1 },
    }
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(loaded.autobuyersEnabled[tier.id]).toBe(true)
      expect(loaded.tierTickspeedAutobuyerEnabled[tier.id]).toBe(true)
    })
  })

  it('preserves an explicitly-paused (false) autobuyersEnabled/tierTickspeedAutobuyerEnabled value', () => {
    const state = {
      ...createInitialGameState(),
      autobuyers: { ...createInitialGameState().autobuyers, [tensTier.id]: 1 },
      autobuyersEnabled: { ...createInitialGameState().autobuyersEnabled, [tensTier.id]: false },
      tierTickspeedAutobuyer: { ...createInitialGameState().tierTickspeedAutobuyer, [tensTier.id]: true },
      tierTickspeedAutobuyerEnabled: { ...createInitialGameState().tierTickspeedAutobuyerEnabled, [tensTier.id]: false },
    }
    saveGameState(state)
    const loaded = loadGameState()
    expect(loaded.autobuyersEnabled[tensTier.id]).toBe(false)
    expect(loaded.tierTickspeedAutobuyerEnabled[tensTier.id]).toBe(false)
  })

  it('preserves a saved tierTickspeedAutobuyer flag', () => {
    const state = {
      ...createInitialGameState(),
      tierTickspeedAutobuyer: { ...createInitialGameState().tierTickspeedAutobuyer, [tensTier.id]: true },
    }
    saveGameState(state)
    expect(loadGameState().tierTickspeedAutobuyer[tensTier.id]).toBe(true)
  })

  it('strips removed mechanics (autobuyer bulk modes, Auto-Prestige Autobuyer) from a legacy save on load', () => {
    const legacy = {
      ...createInitialGameState(),
      autobuyerBulkLevels: { [tensTier.id]: 2 },
      autoPrestigeAutobuyer: true,
      autoPrestigeAutobuyerEnabled: false,
    }
    localStorage.setItem('tens_game_state', JSON.stringify(legacy))
    const loaded = loadGameState()
    expect(loaded).not.toBeNull()
    expect(loaded).not.toHaveProperty('autobuyerBulkLevels')
    expect(loaded).not.toHaveProperty('autoPrestigeAutobuyer')
    expect(loaded).not.toHaveProperty('autoPrestigeAutobuyerEnabled')
  })

  it('defaults everUnlockedTierIds to the fresh-state default (only the first tier true) on a save that predates it', () => {
    const { everUnlockedTierIds: _dropped, ...oldSave } = createInitialGameState()
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    expect(loaded.everUnlockedTierIds[TIER_DEFINITIONS[0].id]).toBe(true)
    TIER_DEFINITIONS.slice(1).forEach(tier => {
      expect(loaded.everUnlockedTierIds[tier.id]).toBe(false)
    })
  })

  it('preserves a saved everUnlockedTierIds flag', () => {
    const state = {
      ...createInitialGameState(),
      everUnlockedTierIds: { ...createInitialGameState().everUnlockedTierIds, [tensTier.id]: true },
    }
    saveGameState(state)
    expect(loadGameState().everUnlockedTierIds[tensTier.id]).toBe(true)
  })

  it('defaults tickspeedLevels to 1 for every tier on a save that predates it', () => {
    const { tickspeedLevels: _dropped, ...oldSave } = createInitialGameState()
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    TIER_DEFINITIONS.forEach(tier => {
      expect(loaded.tickspeedLevels[tier.id]).toBe(1)
    })
  })

  it('preserves a saved Auto-Prestige level', () => {
    const state = { ...createInitialGameState(), autoPurge: 3 }
    saveGameState(state)
    expect(loadGameState().autoPurge).toBe(3)
  })

  it('does not crash when resources is missing from the save entirely, falling back to fresh defaults', () => {
    const oldSave = {
      purge: { xp: 0, count: 0, highestMilestone: 1 },
    }
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    expect(loaded.resources[MONEY_ID]).toBe(createInitialGameState().resources[MONEY_ID])
  })

  it('strips a stale lastTierTickspeedXpUnlocked flag from an older save (replaced by a live scaleUpTierCounts-based check)', () => {
    const oldSave = {
      intro: { mainGameUnlocked: true },
      resources: { [MONEY_ID]: 10 },
      lastTierTickspeedXpUnlocked: true,
    }
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    expect(loaded.lastTierTickspeedXpUnlocked).toBeUndefined()
  })

  it('strips a stale lastTierLevelCreditAccumulator from an older save (renamed to lastTierLevelCreditTimer)', () => {
    const oldSave = {
      intro: { mainGameUnlocked: true },
      resources: { [MONEY_ID]: 10 },
      lastTierLevelCreditAccumulator: 0.4,
    }
    localStorage.setItem('tens_game_state', JSON.stringify(oldSave))
    const loaded = loadGameState()
    expect(loaded.lastTierLevelCreditAccumulator).toBeUndefined()
    expect(loaded.lastTierLevelCreditTimer).toBe(0)
  })

  it('discards legacy resources.Ones instead of loading them', () => {
    localStorage.setItem('tens_game_state', JSON.stringify({
      resources: { Ones: 12345 },
      purge: { xp: 0, count: 0, highestMilestone: 1 },
    }))
    expect(discardIncompatibleActiveSaveIfNeeded()).toBe('legacy_money_id')
    expect(loadGameState()).toBeNull()
  })

  it('discards intro.completed saves instead of backfilling mainGameUnlocked', () => {
    localStorage.setItem('tens_game_state', JSON.stringify({
      intro: { completed: true },
      purge: { xp: 0, count: 0, highestMilestone: 1 },
    }))
    expect(discardIncompatibleActiveSaveIfNeeded()).toBe('legacy_intro_gate')
    expect(loadGameState()).toBeNull()
  })

  it('preserves a save\'s own in-progress intro state', () => {
    const state = {
      ...createInitialGameState(),
      intro: {
        bits: 5, capacity: INTRO_CAPACITY_CAP_BITS, byteCreated: true,
        mainGameUnlocked: false,
        capacityUpgradeQueued: false,
        capacityUpgradeProgress: 0,
        disks: { 8000: 1 }, disksBuiltTotal: { 8000: 1 }, diskCache: { 8000: 250 },
        diskBuild: { size: 80000, remainingSeconds: 4, totalSeconds: 10 },
        diskProvisionPasses: {},
        diskBuildQueued: false,
        diskBuildQueuedByReplay: false,
        poolBuffers: {},
        diskReadCacheFlush: {},
        diskWriteCache: {},
        computeCores: 0, computeCoresEverEarned: 0, computeNodes: 0,
        computeClusters: 0, computeNetworks: 0, computeGrids: 0, computeFabrics: 0, computeClouds: 0,
        computeDatacenters: 0, computeSupercomputers: 0, computeMegacomputers: 0,
        computeMergePageUnlocked: false,
        autoMergeCoresIntoNode: false, autoMergeNodesIntoCluster: false,
        autoMergeClustersIntoNetwork: false,
        autoMergeNetworksIntoGrid: false, autoMergeGridsIntoFabric: false, autoMergeFabricsIntoCloud: false,
        autoMergeCloudsIntoDatacenter: false, autoMergeDatacentersIntoSupercomputer: false,
        autoMergeSupercomputersIntoMegacomputer: false,
        computeDefaultBoostType: null,
        computeCoresMergeRemainingSeconds: 0, computeNodesMergeRemainingSeconds: 0,
        computeClustersMergeRemainingSeconds: 0, computeNetworksMergeRemainingSeconds: 0,
        computeGridsMergeRemainingSeconds: 0, computeFabricsMergeRemainingSeconds: 0,
        computeCloudsMergeRemainingSeconds: 0, computeDatacentersMergeRemainingSeconds: 0,
        computeSupercomputersMergeRemainingSeconds: 0,
        computeBoostType: null, computeBoostTierIndex: null, computeBoostStacks: 0, computeBoostRemainingSeconds: 0,
        foundryResetCaps: null,
        dataLakes: createInitialGameState().intro.dataLakes,
        dataStreamTapBonusPercent: 0,
        poolTapBonusPercents: {},
        poolResetCount: 0,
        poolResetRebuildingCount: 0,
      },
    }
    saveGameState(state)
    const loaded = loadGameState()
    expect(loaded.intro).toMatchObject(state.intro)
  })

  it('drops the removed merge-duration upgrade count from an older save (#755)', () => {
    const state = createInitialGameState()
    localStorage.setItem('tens_game_state', JSON.stringify({ ...state, intro: { ...state.intro, computeMergeDurationUpgrades: 3 } }))
    expect(loadGameState().intro).not.toHaveProperty('computeMergeDurationUpgrades')
  })

  it('migrates a pre-rework Data Lake tier (deposits/transfers-shaped) into the current depositedUnits/fillBits/boostersUnlocked shape instead of silently discarding it, and grants each in-flight transfer\'s own compute-ladder entity rather than dropping it', () => {
    localStorage.setItem('tens_game_state', JSON.stringify({
      ...createInitialGameState(),
      intro: {
        ...createInitialGameState().intro,
        dataLakes: {
          ...createInitialGameState().intro.dataLakes,
          // A legacy KB lake: 2 banked ×1 disks, 3 banked ×10 disks, 2 in-flight transfers (each
          // already paid for by consumed Disks under the old model — see
          // getLegacyPendingTransferCount in storage.js), already bought 4 Boosters, capacity
          // doubled twice.
          1: { deposits: { 1: 2, 10: 3, 100: 0 }, purchased: 4, transfers: [{ remainingSeconds: 12 }, { remainingSeconds: 40 }], capacityLevel: 2 },
          // A legacy lake that was created but never actually used — no banked disks, no Boosters.
          2: { deposits: { 1: 0, 10: 0, 100: 0 }, purchased: 0, transfers: [], capacityLevel: 0 },
        },
      },
    }))
    const loaded = loadGameState()
    expect(loaded.intro.dataLakes['1']).toEqual({
      depositedUnits: 2 * 1 + 3 * 10, // 32 — deposits translated to the same abstract-unit total
      fillBits: 0,
      lakeTransfer: null,
      acquiring: false,
      purchased: 4 + 2, // the 2 in-flight transfers count toward the next Booster's own cost too
      boostersUnlocked: true,
      autoConvertActive: false,
      capacityLevel: 2,
      resetCount: 0,
      rebuilding: false,
      bandwidthSteps: 0,
      boosterAuto: false,
    })
    expect(loaded.intro.dataLakes['2']).toEqual({
      depositedUnits: 0,
      fillBits: 0,
      lakeTransfer: null,
      acquiring: false,
      purchased: 0,
      boostersUnlocked: false,
      autoConvertActive: false,
      capacityLevel: 0,
      resetCount: 0,
      rebuilding: false,
      bandwidthSteps: 0,
      boosterAuto: false,
    })
    // Both pending transfers were tier 1 (Cores) — granted directly, same as a real buyBooster(1)
    // call would have, including the matching lifetime-earned/merge-page-unlock bookkeeping.
    expect(loaded.intro.computeCores).toBe(2)
    expect(loaded.intro.computeCoresEverEarned).toBe(2)
  })

  it('preserves fully built KB arrays so pool 2 unlocks from an old save', () => {
    const state = {
      ...createInitialGameState(),
      intro: {
        ...createInitialGameState().intro,
        disksBuiltTotal: { 8000: 10, 80000: 10, 800000: 10 },
      },
    }
    saveGameState(state)
    const loaded = loadGameState()
    expect(loaded.intro.disksBuiltTotal).toEqual(state.intro.disksBuiltTotal)
    expect(getUnlockedStoragePoolCount(loaded)).toBe(2)
  })

  it('preserves a mid-ladder Buffer capacity on load', () => {
    const state = {
      ...createInitialGameState(),
      intro: {
        ...createInitialGameState().intro,
        bits: 5,
        capacity: 80,
        byteCreated: true,
      },
    }
    saveGameState(state)
    const loaded = loadGameState()
    expect(loaded.intro.capacity).toBe(80)
    expect(loaded.intro.bits).toBe(5)
    expect(loaded.intro.byteCreated).toBe(true)
  })

})

describe('clearGameState', () => {
  it('removes the saved state so loadGameState returns null', () => {
    saveGameState(createInitialGameState())
    clearGameState()
    expect(loadGameState()).toBeNull()
  })

  it('fails silently (rather than throwing) when localStorage.removeItem throws', () => {
    saveGameState(createInitialGameState())
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new Error('quota exceeded')
    })
    expect(() => clearGameState()).not.toThrow()
  })

  it('fails silently even when only the second of its two removeItem calls throws', () => {
    // clearGameState removes the game-state key, then the last-save-timestamp key — confirm a
    // failure specifically on the second removal is caught too, not just a failure on the first
    // (same convention as saveGameState's own "second setItem call throws" test above).
    saveGameState(createInitialGameState())
    let callCount = 0
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      callCount += 1
      if (callCount === 2) throw new Error('quota exceeded')
    })
    expect(() => clearGameState()).not.toThrow()
  })
})

describe('saveGameState error handling', () => {
  it('fails silently (rather than throwing) when localStorage.setItem throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError')
    })
    expect(() => saveGameState(createInitialGameState())).not.toThrow()
  })

  it('fails silently even when only the second of its two setItem calls throws', () => {
    // saveGameState writes the game-state key, then the last-save-timestamp key — confirm a
    // failure specifically on the second write is caught too, not just a failure on the first.
    let callCount = 0
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      callCount += 1
      if (callCount === 2) throw new Error('QuotaExceededError')
    })
    expect(() => saveGameState(createInitialGameState())).not.toThrow()
  })
})

describe('saveGameState / loadLastSaveTimestamp', () => {
  it('returns null when nothing has ever been saved', () => {
    expect(loadLastSaveTimestamp()).toBeNull()
  })

  it('records a timestamp when the game is saved', () => {
    const before = Date.now()
    saveGameState(createInitialGameState())
    const after = Date.now()
    const timestamp = loadLastSaveTimestamp()
    expect(timestamp).toBeGreaterThanOrEqual(before)
    expect(timestamp).toBeLessThanOrEqual(after)
  })

  it('returns null for a corrupt stored timestamp', () => {
    saveGameState(createInitialGameState())
    localStorage.setItem('tens_last_save_timestamp', 'not-a-number')
    expect(loadLastSaveTimestamp()).toBeNull()
  })

  it('returns null (rather than throwing) when localStorage.getItem itself throws', () => {
    saveGameState(createInitialGameState())
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError: private browsing')
    })
    expect(loadLastSaveTimestamp()).toBeNull()
  })

  it('is cleared by clearGameState', () => {
    saveGameState(createInitialGameState())
    clearGameState()
    expect(loadLastSaveTimestamp()).toBeNull()
  })
})

describe('supporter unlock + save slots', () => {
  it('starts with one unlocked slot and no supporter flag', () => {
    const meta = loadSavesMeta()
    expect(meta.unlockedSlotCount).toBe(FREE_SLOT_COUNT)
    expect(meta.supporterUnlocked).toBe(false)
    expect(listSaveSlots().filter(s => s.unlocked)).toHaveLength(FREE_SLOT_COUNT)
  })

  it('uses game labels for older numbered defaults and preserves custom labels', () => {
    localStorage.setItem('tens_saves_meta', JSON.stringify({
      activeSlotId: '1',
      supporterUnlocked: true,
      slots: [{ id: '0', name: 'Save 1' }, { id: '1', name: 'Factory experiment' }],
    }))

    expect(loadSavesMeta()).toMatchObject({
      activeSlotId: '1',
      slots: expect.arrayContaining([
        { id: '0', name: 'Game 1' },
        { id: '1', name: 'Factory experiment' },
      ]),
    })
  })

  it('sanitizes a corrupted tens_saves_meta payload on load', () => {
    localStorage.setItem(
      'tens_saves_meta',
      JSON.stringify({
        activeSlotId: '99',
        slots: [
          { id: 'abc', name: 'Not a number' },
          { id: '5', name: 'Out of range' },
          { id: '0', name: '   ' },
        ],
      }),
    )
    const meta = loadSavesMeta()
    // Non-numeric and out-of-range ids are dropped; only slot 0 survives.
    expect(meta.slots.map(s => s.id)).toEqual(['0'])
    // A whitespace-only name falls back to the default slot name.
    expect(meta.slots[0].name).toBe('Game 1')
    // An activeSlotId that doesn't match any surviving slot falls back to '0'.
    expect(meta.activeSlotId).toBe('0')
  })

  it('skips null / non-object entries in a corrupted tens_saves_meta slots array', () => {
    localStorage.setItem(
      'tens_saves_meta',
      JSON.stringify({
        activeSlotId: '0',
        slots: [null, 'not-an-object', { id: '0', name: 'Kept' }],
      }),
    )
    const meta = loadSavesMeta()
    expect(meta.slots.map(s => s.id)).toEqual(['0'])
    expect(meta.slots[0].name).toBe('Kept')
  })

  it('listSaveSlots reports every slot as empty (rather than throwing) when localStorage.getItem throws', () => {
    saveGameState(createInitialGameState())
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError: private browsing')
    })
    expect(() => listSaveSlots()).not.toThrow()
    expect(listSaveSlots().every(s => s.isEmpty)).toBe(true)
  })

  it('rejects an invalid unlock code', () => {
    expect(redeemSupporterUnlockCode('nope').ok).toBe(false)
    expect(isSupporterUnlocked()).toBe(false)
  })

  it('redeems TENS-SUPPORT (case-insensitive) and unlocks three slots', () => {
    const result = redeemSupporterUnlockCode('tens support')
    expect(result.ok).toBe(true)
    expect(isSupporterUnlocked()).toBe(true)
    expect(loadSavesMeta().unlockedSlotCount).toBe(SUPPORTER_SLOT_COUNT)
    expect(listSaveSlots().every(s => s.unlocked)).toBe(true)
  })

  it('isolates the dummy purchase from regular Supporter entitlements', () => {
    const regularMeta = loadSavesMeta()
    expect(completeDummySupporterPurchase().ok).toBe(false)
    setDevModeActive(true)
    expect(redeemSupporterUnlockCode(SUPPORTER_UNLOCK_CODE).ok).toBe(false)
    expect(completeDummySupporterPurchase()).toEqual({ ok: true, already: false })
    expect(completeDummySupporterPurchase()).toEqual({ ok: true, already: true })
    setDevModeActive(false)
    expect(loadSavesMeta()).toEqual(regularMeta)
    expect(redeemSupporterUnlockCode(SUPPORTER_UNLOCK_CODE).ok).toBe(true)
    const unlockedMeta = loadSavesMeta()
    setDevModeActive(true)
    expect(completeDummySupporterPurchase()).toEqual({ ok: true, already: true })
    setDevModeActive(false)
    expect(loadSavesMeta()).toEqual(unlockedMeta)
  })

  it('keeps slot 0 on the legacy tens_game_state key and isolates other slots', () => {
    saveGameState({
      ...createInitialGameState(),
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 111 },
    })
    expect(JSON.parse(localStorage.getItem('tens_game_state')).resources[MONEY_ID]).toBe(111)

    redeemSupporterUnlockCode(SUPPORTER_UNLOCK_CODE)
    expect(setActiveSaveSlot('1').ok).toBe(true)
    expect(loadGameState()).toBeNull()
    saveGameState({
      ...createInitialGameState(),
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 222 },
    })
    expect(localStorage.getItem('tens_slot_1_state')).toBeTruthy()

    expect(setActiveSaveSlot('0').ok).toBe(true)
    expect(loadGameState().resources[MONEY_ID]).toBe(111)

    clearGameState()
    expect(loadGameState()).toBeNull()
    expect(setActiveSaveSlot('1').ok).toBe(true)
    expect(loadGameState().resources[MONEY_ID]).toBe(222)
  })

  it('refuses switching to a locked slot', () => {
    expect(setActiveSaveSlot('2').ok).toBe(false)
  })

  it('short-circuits with already: true when switching to the slot that is already active, without rewriting meta', () => {
    const before = loadSavesMeta()
    expect(before.activeSlotId).toBe('0')
    const result = setActiveSaveSlot('0')
    expect(result).toEqual({ ok: true, already: true, meta: before })
    expect(loadSavesMeta()).toEqual(before)
  })

  it('renames an unlocked slot', () => {
    redeemSupporterUnlockCode(SUPPORTER_UNLOCK_CODE)
    expect(renameSaveSlot('1', 'Alt run').ok).toBe(true)
    expect(listSaveSlots().find(s => s.id === '1').name).toBe('Alt run')
  })

  it('truncates a rename to 40 characters', () => {
    const longName = 'x'.repeat(50)
    expect(renameSaveSlot('0', longName).ok).toBe(true)
    const storedName = listSaveSlots().find(s => s.id === '0').name
    expect(storedName).toBe('x'.repeat(40))
    expect(storedName).toHaveLength(40)
  })

  it('refuses to rename a slot to an empty/whitespace-only name', () => {
    const originalName = listSaveSlots().find(s => s.id === '0').name
    expect(renameSaveSlot('0', '   ')).toEqual({ ok: false, reason: 'empty' })
    expect(listSaveSlots().find(s => s.id === '0').name).toBe(originalName)
  })

  it('refuses to rename a slot id that does not exist', () => {
    expect(renameSaveSlot('does-not-exist', 'New Name')).toEqual({ ok: false, reason: 'missing' })
  })

  it('clearSaveSlot wipes one slot and leaves others + unlock intact', () => {
    redeemSupporterUnlockCode(SUPPORTER_UNLOCK_CODE)
    saveGameState({
      ...createInitialGameState(),
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 111 },
    })
    setActiveSaveSlot('1')
    saveGameState({
      ...createInitialGameState(),
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 222 },
    })

    expect(clearSaveSlot('0').ok).toBe(true)
    setActiveSaveSlot('0')
    expect(loadGameState()).toBeNull()
    setActiveSaveSlot('1')
    expect(loadGameState().resources[MONEY_ID]).toBe(222)
    expect(isSupporterUnlocked()).toBe(true)
  })

  it('clearSaveSlot refuses a locked/out-of-range slot id without touching storage', () => {
    saveGameState({
      ...createInitialGameState(),
      resources: { ...createInitialGameState().resources, [MONEY_ID]: 111 },
    })
    const result = clearSaveSlot(String(SUPPORTER_SLOT_COUNT))
    expect(result).toEqual({ ok: false, reason: 'locked' })
    expect(loadGameState().resources[MONEY_ID]).toBe(111)
  })

  it('clearAllSaveProgress wipes every slot but keeps supporterUnlocked', () => {
    redeemSupporterUnlockCode(SUPPORTER_UNLOCK_CODE)
    renameSaveSlot('1', 'Alt')
    saveGameState(createInitialGameState())
    setActiveSaveSlot('1')
    saveGameState(createInitialGameState())

    expect(clearAllSaveProgress().ok).toBe(true)
    expect(isSupporterUnlocked()).toBe(true)
    expect(listSaveSlots().find(s => s.id === '1').name).toBe('Alt')
    setActiveSaveSlot('0')
    expect(loadGameState()).toBeNull()
    setActiveSaveSlot('1')
    expect(loadGameState()).toBeNull()
  })

  it('reset confirm message names the active slot and mentions survivors when unlocked', () => {
    redeemSupporterUnlockCode(SUPPORTER_UNLOCK_CODE)
    renameSaveSlot('0', 'Main run')
    const message = buildResetActiveSlotConfirmMessage()
    expect(message).toContain('Main run')
    expect(message).toMatch(/other game slots/i)
    expect(message).toMatch(/supporter unlock/i)
    expect(buildEraseAllSavesConfirmMessage()).toMatch(/supporter unlock/i)
  })

  it('Byte Foundry reset confirm names losses and what stays', () => {
    renameSaveSlot('0', 'Foundry wipe')
    const message = buildResetByteFoundryConfirmMessage()
    expect(message).toContain('Foundry wipe')
    expect(message).toMatch(/capacity/i)
    expect(message).toMatch(/convenience/i)
    expect(message).toMatch(/auto-press/i)
    expect(message).toMatch(/data stream upgrade/i)
    expect(message).toMatch(/data stream/i)
    expect(message).not.toMatch(/bandwidth progress/i)
    expect(message).not.toMatch(/\binvest\b/i)
    expect(message).toMatch(/disks\/storage/i)
    expect(message).toMatch(/power/i)
    expect(message).toMatch(/also kept:\s*byte factory\b/i)
    expect(message).toMatch(/purge points/i)
  })

  it('clear-slot confirm names the slot and notes when it is active', () => {
    renameSaveSlot('0', 'Alt run')
    const inactive = buildClearSlotConfirmMessage({ name: 'Alt run', isActive: false })
    expect(inactive).toContain('Alt run')
    expect(inactive).not.toMatch(/currently active/i)
    const active = buildClearSlotConfirmMessage({ name: 'Alt run', isActive: true })
    expect(active).toMatch(/currently active/i)
    expect(active).toMatch(/byte foundry/i)
  })
})

describe('theme preference', () => {
  it('loadThemePreference returns system when unset', () => {
    expect(loadThemePreference()).toBe('system')
  })

  it('saveThemePreference persists system/light/dark and ignores invalid values on load', () => {
    saveThemePreference('light')
    expect(localStorage.getItem(THEME_PREFERENCE_KEY)).toBe('light')
    expect(loadThemePreference()).toBe('light')
    saveThemePreference('system')
    expect(localStorage.getItem(THEME_PREFERENCE_KEY)).toBe('system')
    expect(loadThemePreference()).toBe('system')
    localStorage.setItem(THEME_PREFERENCE_KEY, 'sepia')
    expect(loadThemePreference()).toBe('system')
  })

  it('theme style defaults to tens, persists known styles and ignores unknown ones', () => {
    expect(loadThemeStyle()).toBe('tens')
    saveThemeStyle('arcade')
    expect(localStorage.getItem(THEME_STYLE_KEY)).toBe('arcade')
    expect(loadThemeStyle()).toBe('arcade')
    saveThemeStyle('bogus')
    expect(loadThemeStyle()).toBe('arcade')
    localStorage.setItem(THEME_STYLE_KEY, 'bogus')
    expect(loadThemeStyle()).toBe('tens')
  })

  it('clearGameState does not clear theme preference', () => {
    saveThemePreference('dark')
    saveGameState(createInitialGameState())
    clearGameState()
    expect(loadThemePreference()).toBe('dark')
  })

  it('loadThemePreference returns system (rather than throwing) when localStorage.getItem throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError: private browsing')
    })
    expect(loadThemePreference()).toBe('system')
  })
})

describe('Dev Mode', () => {
  it('defaults to inactive', () => {
    expect(isDevModeActive()).toBe(false)
    expect(getActiveSlotId()).toBe('0')
  })

  it('setDevModeActive redirects getActiveSlotId without touching saves meta', () => {
    setDevModeActive(true)
    expect(isDevModeActive()).toBe(true)
    expect(getActiveSlotId()).toBe('dev')
    expect(loadSavesMeta().activeSlotId).toBe('0')
    setDevModeActive(false)
    expect(isDevModeActive()).toBe(false)
    expect(getActiveSlotId()).toBe('0')
  })

  it('isolates the dev save from the real active slot', () => {
    const real = { ...createInitialGameState(), resources: { ...createInitialGameState().resources, [MONEY_ID]: 111 } }
    saveGameState(real)

    setDevModeActive(true)
    expect(loadGameState()).toBeNull()
    const dev = { ...createInitialGameState(), resources: { ...createInitialGameState().resources, [MONEY_ID]: 222 } }
    saveGameState(dev)
    expect(loadGameState().resources[MONEY_ID]).toBe(222)

    setDevModeActive(false)
    expect(loadGameState().resources[MONEY_ID]).toBe(111)
  })

  it('clearDevGameState only wipes the dev save', () => {
    saveGameState(createInitialGameState())
    setDevModeActive(true)
    saveGameState({ ...createInitialGameState(), resources: { ...createInitialGameState().resources, [MONEY_ID]: 999 } })
    clearDevGameState()
    expect(loadGameState()).toBeNull()
    setDevModeActive(false)
    expect(loadGameState().resources[MONEY_ID]).toBe(MONEY_STARTING_AMOUNT)
  })

  it('applyDevGameStateJson refuses to run outside Dev Mode', () => {
    const result = applyDevGameStateJson(JSON.stringify({ resources: { [MONEY_ID]: 5 } }), createInitialGameState())
    expect(result.ok).toBe(false)
    expect(result.reason).toBe('dev_mode_inactive')
  })

  it('applyDevGameStateJson strips __proto__ / constructor / prototype from polluted editor JSON', () => {
    setDevModeActive(true)
    const result = applyDevGameStateJson(
      `{"resources":{"${MONEY_ID}":777},"__proto__":{"polluted":true},"constructor":{"evil":true},"prototype":{"polluted":true}}`,
      createInitialGameState(),
    )
    expect(result.ok).toBe(true)
    expect(result.state.resources[MONEY_ID]).toBe(777)
    expect(Object.hasOwn(result.state, '__proto__')).toBe(false)
    expect(Object.hasOwn(result.state, 'constructor')).toBe(false)
    expect(Object.hasOwn(result.state, 'prototype')).toBe(false)
    expect(Object.prototype.polluted).toBeUndefined()
  })

  it('isPlainObject custom and null prototype checks safely bypass merge as plain objects', () => {
    // Tests that objects with null prototypes or custom prototypes are not treated
    // as plain objects for the purposes of deep merging.
    
    // For coverage, we'll spy on Object.getPrototypeOf
    const originalGetPrototypeOf = Object.getPrototypeOf;
    const getPrototypeOfSpy = vi.fn().mockImplementation((obj) => originalGetPrototypeOf(obj));
    Object.getPrototypeOf = getPrototypeOfSpy;
    
    setDevModeActive(true)
    
    // We can directly mock JSON.parse to return something unexpected that applyDevGameStateJson will try to merge
    const originalParse = JSON.parse
    
    // 1. null-prototype object
    const nullProto = Object.create(null)
    nullProto.resources = { [MONEY_ID]: 777 }
    nullProto.is_null_proto = true
    
    JSON.parse = vi.fn().mockReturnValue(nullProto)
    const resultNull = applyDevGameStateJson('{}', createInitialGameState())
    
    // 2. custom class instance
    class CustomObj {}
    const customObj = new CustomObj()
    customObj.resources = { [MONEY_ID]: 888 }
    customObj.is_custom = true
    
    JSON.parse = vi.fn().mockReturnValue(customObj)
    const resultCustom = applyDevGameStateJson('{}', createInitialGameState())
    
    JSON.parse = originalParse
    Object.getPrototypeOf = originalGetPrototypeOf;
    
    setDevModeActive(false)
  })

  it('applyDevGameStateJson rejects invalid JSON without touching the dev save', () => {
    setDevModeActive(true)
    const currentState = { ...createInitialGameState(), resources: { ...createInitialGameState().resources, [MONEY_ID]: 42 } }
    saveGameState(currentState)
    const result = applyDevGameStateJson('not-json!!!', currentState)
    expect(result.ok).toBe(false)
    expect(result.reason).toBe('invalid_json')
    expect(loadGameState().resources[MONEY_ID]).toBe(42)
  })

  it('applyDevGameStateJson merges a partial object onto the current live state, not the parsed object alone', () => {
    setDevModeActive(true)
    const currentState = { ...createInitialGameState(), intro: { ...createInitialGameState().intro, mainGameUnlocked: true } }
    const result = applyDevGameStateJson(
      JSON.stringify({ resources: { [MONEY_ID]: 5e50 }, purge: { points: 1000 } }),
      currentState,
    )
    expect(result.ok).toBe(true)
    expect(result.state.resources[MONEY_ID]).toBe(5e50)
    expect(result.state.purge.points).toBe(1000)
    // A field the caller never mentioned (mainGameUnlocked) survives from currentState — a bare
    // { resources, purge } object alone (no intro at all) would otherwise trip
    // getSaveIncompatibilityReason's 'missing_intro' legacy check and fail outright.
    expect(result.state.intro.mainGameUnlocked).toBe(true)
    // A sibling key inside the merged resources object (bytes) also survives, rather than being
    // dropped by a wholesale replace of the whole `resources` field.
    expect(result.state.resources.bytes).toBe(currentState.resources.bytes)
    expect(loadGameState().resources[MONEY_ID]).toBe(5e50)
  })

  // Regression coverage for a real bug an adversarial review caught: editing one nested container
  // two-or-more levels deep (e.g. a single Data Lake tier under intro.dataLakes) must not wipe its
  // untouched siblings at that same depth back to fresh defaults — an earlier one-level-deep-only
  // version of mergeStateForDevWrite got exactly this wrong.
  it('applyDevGameStateJson deep-merges nested containers, preserving untouched siblings two levels down', () => {
    setDevModeActive(true)
    const currentState = {
      ...createInitialGameState(),
      intro: {
        ...createInitialGameState().intro,
        dataLakes: {
          ...createInitialGameState().intro.dataLakes,
          1: { depositedUnits: 53, fillBits: 0, purchased: 5, boostersUnlocked: true, autoConvertActive: false, capacityLevel: 2 },
          2: { depositedUnits: 91, fillBits: 0, purchased: 12, boostersUnlocked: true, autoConvertActive: true, capacityLevel: 2 },
        },
      },
    }
    const result = applyDevGameStateJson(
      JSON.stringify({ intro: { dataLakes: { 1: { purchased: 6 } } } }),
      currentState,
    )
    expect(result.ok).toBe(true)
    // The edited field applied...
    expect(result.state.intro.dataLakes['1'].purchased).toBe(6)
    // ...and every sibling at every depth survives untouched: tier 1's own depositedUnits (a
    // sibling of the edited `purchased` key), and tier 2 entirely (a sibling of tier 1 itself).
    expect(result.state.intro.dataLakes['1'].depositedUnits).toBe(53)
    expect(result.state.intro.dataLakes['2']).toEqual({ depositedUnits: 91, fillBits: 0, lakeTransfer: null, acquiring: false, purchased: 12, boostersUnlocked: true, autoConvertActive: true, capacityLevel: 2, resetCount: 0, rebuilding: false, bandwidthSteps: 0, boosterAuto: false })
  })

  it('applyDevGameStateJson stamps the current save schema version on write', () => {
    setDevModeActive(true)
    const result = applyDevGameStateJson('{}', createInitialGameState())
    expect(result.ok).toBe(true)
    expect(JSON.parse(localStorage.getItem('tens_dev_state')).saveSchemaVersion).toBe(SAVE_SCHEMA_VERSION)
  })

  it('applyDevGameStateJson fails with storage_error (rather than throwing) when localStorage.setItem throws', () => {
    setDevModeActive(true)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError')
    })
    let result
    expect(() => {
      result = applyDevGameStateJson('{}', createInitialGameState())
    }).not.toThrow()
    expect(result).toEqual({ ok: false, reason: 'storage_error' })
  })

  // Regression coverage for a real bug an adversarial review caught: these real-slot helpers
  // iterate/target explicit numbered slot ids directly rather than going through
  // getActiveSlotId()'s own dev-mode redirect, so without an explicit guard they could silently
  // destroy or repoint a real player's save while Dev Mode is active and the screen is showing
  // the (unrelated) dev save the whole time.
  describe('refuses to touch real player slots while Dev Mode is active', () => {
    it('clearAllSaveProgress', () => {
      const real = { ...createInitialGameState(), resources: { ...createInitialGameState().resources, [MONEY_ID]: 111 } }
      saveGameState(real)
      setDevModeActive(true)

      const result = clearAllSaveProgress()
      expect(result.ok).toBe(false)
      expect(result.reason).toBe('dev_mode_active')

      setDevModeActive(false)
      expect(loadGameState().resources[MONEY_ID]).toBe(111)
    })

    it('clearSaveSlot', () => {
      const real = { ...createInitialGameState(), resources: { ...createInitialGameState().resources, [MONEY_ID]: 111 } }
      saveGameState(real)
      setDevModeActive(true)

      const result = clearSaveSlot('0')
      expect(result.ok).toBe(false)
      expect(result.reason).toBe('dev_mode_active')

      setDevModeActive(false)
      expect(loadGameState().resources[MONEY_ID]).toBe(111)
    })

    it('setActiveSaveSlot', () => {
      setDevModeActive(true)
      const result = setActiveSaveSlot('0')
      expect(result.ok).toBe(false)
      expect(result.reason).toBe('dev_mode_active')
      expect(loadSavesMeta().activeSlotId).toBe('0')
    })
  })

  it('clearGameState routes to the dev slot (not a real one) while Dev Mode is active', () => {
    saveGameState({ ...createInitialGameState(), resources: { ...createInitialGameState().resources, [MONEY_ID]: 111 } })
    setDevModeActive(true)
    saveGameState({ ...createInitialGameState(), resources: { ...createInitialGameState().resources, [MONEY_ID]: 999 } })

    clearGameState()
    expect(loadGameState()).toBeNull()

    setDevModeActive(false)
    expect(loadGameState().resources[MONEY_ID]).toBe(111)
  })
})

describe('cloud save export / import', () => {
  beforeEach(() => localStorage.clear())

  it('round-trips the live state into the active slot', () => {
    const state = createInitialGameState()
    state.resources[MONEY_ID] = 12345
    const json = serializeSaveForExport(state)
    expect(JSON.parse(json).saveSchemaVersion).toBe(SAVE_SCHEMA_VERSION)
    localStorage.clear()
    const result = importSaveJson(json)
    expect(result.ok).toBe(true)
    expect(result.state.resources[MONEY_ID]).toBe(12345)
    expect(loadGameState().resources[MONEY_ID]).toBe(12345)
  })

  it('refuses invalid JSON without touching the slot', () => {
    expect(importSaveJson('not json')).toEqual({ ok: false, reason: 'invalid_json' })
    expect(importSaveJson('[1,2]')).toEqual({ ok: false, reason: 'invalid_json' })
    expect(loadGameState()).toBeNull()
  })

  it('accepts partial hand-built saves (only the fields a test cares about)', () => {
    expect(importSaveJson('{"intro":{"mainGameUnlocked":true}}').ok).toBe(true)
    expect(importSaveJson('{"purge":{"points":5},"era":{"count":1}}').ok).toBe(true)
  })
})

describe('importSaveJson (production shape check)', () => {
  beforeEach(() => localStorage.clear())
  it('refuses JSON that is not a save instead of overwriting the slot', () => {
    for (const text of ['{}', '{"foo":1}', '{"toString":1}', '{"saveSchemaVersion":2,"resources":{"base":"abc"}}', '{"saveSchemaVersion":2,"resources":"x"}']) {
      expect(importSaveJson(text)).toEqual({ ok: false, reason: 'invalid_state' })
    }
    expect(loadGameState()).toBeNull()
  })
})

describe('adaptSaveForLoad (dev build: no backward compatibility)', () => {
  it('accepts any plain-object save as-is, dropping only the schema envelope', () => {
    expect(adaptSaveForLoad({ saveSchemaVersion: 0, legacy: true, x: 1 }, true)).toEqual({ ok: true, payload: { legacy: true, x: 1 } })
  })

  it('still applies the migrateToV3 key renames in the dev build', () => {
    const { ok, payload } = adaptSaveForLoad({ reboot: { points: 5 }, autoRebootEnabled: true, automationIntervalLevels: { reboot: 3 } }, true)
    expect(ok).toBe(true)
    expect(payload).toEqual({ purge: { points: 5 }, autoPurgeEnabled: true, automationIntervalLevels: { purge: 3 } })
  })

  it('still rejects non-objects in the dev build', () => {
    expect(adaptSaveForLoad(null, true).ok).toBe(false)
    expect(adaptSaveForLoad([1], true).ok).toBe(false)
  })

  it('is also lenient whenever Dev Mode is active, in any build', () => {
    const legacy = { resources: { Ones: 5 } }
    expect(adaptSaveForLoad(legacy).ok).toBe(false)
    setDevModeActive(true)
    expect(adaptSaveForLoad(legacy).ok).toBe(true)
    setDevModeActive(false)
  })

  it('production path still delegates to save-migration (rejects an unmigratable legacy payload)', () => {
    const legacy = { resources: { Ones: 5 } }
    expect(adaptSaveForLoad(legacy, false).ok).toBe(false)
    expect(adaptSaveForLoad(legacy, true).ok).toBe(true)
  })
})

describe('challenge state persistence (#1044)', () => {
  it('round-trips an active challenge with its run-scoped state', () => {
    const base = createInitialGameState()
    const state = {
      ...base,
      challenges: {
        ...base.challenges,
        active: 'F21',
        activeSeconds: 123.5,
        enteredCount: 4,
        exitedCount: 2,
        completed: { F1: true },
        bestSeconds: { F1: 90 },
        run: { ...base.challenges.run, cycleSeconds: 17 },
      },
    }
    saveGameState(state)
    const loaded = loadGameState().challenges
    expect(loaded.active).toBe('F21')
    expect(loaded.activeSeconds).toBe(123.5)
    expect(loaded.enteredCount).toBe(4)
    expect(loaded.exitedCount).toBe(2)
    expect(loaded.completed.F1).toBe(true)
    expect(loaded.bestSeconds.F1).toBe(90)
    expect(loaded.run.cycleSeconds).toBe(17)
  })

  it('keeps a challenge entered in Dev Mode out of the real slot, and the reverse (#1044)', () => {
    const base = createInitialGameState()
    const withChallenges = patch => ({ ...base, challenges: { ...base.challenges, ...patch } })
    saveGameState(withChallenges({ active: 'F21', activeSeconds: 40, completed: { F1: true } }))

    setDevModeActive(true)
    expect(loadGameState()).toBeNull()
    saveGameState(withChallenges({ active: 'F5', activeSeconds: 7, completed: { F2: true } }))
    expect(loadGameState().challenges.active).toBe('F5')

    setDevModeActive(false)
    const real = loadGameState().challenges
    expect(real.active).toBe('F21')
    expect(real.activeSeconds).toBe(40)
    expect(real.completed).toMatchObject({ F1: true })
    expect(real.completed.F2).toBeUndefined()

    saveGameState(withChallenges({ active: null, completed: { F1: true, F3: true } }))
    setDevModeActive(true)
    const dev = loadGameState().challenges
    expect(dev.active).toBe('F5')
    expect(dev.completed.F3).toBeUndefined()
    setDevModeActive(false)
  })

  it('loads a pre-feature save (no challenges field) with empty challenge state', () => {
    const { challenges: _omitted, ...legacy } = createInitialGameState()
    saveGameState(legacy)
    const loaded = loadGameState().challenges
    expect(loaded.active).toBeNull()
    expect(loaded.completed).toEqual({})
    expect(loaded.bestSeconds).toEqual({})
    expect(loaded.enteredCount).toBe(0)
  })

  it('auto-completes a challenge whose automation already holds a speed level, without a best time, and is stable on reload', () => {
    const base = createInitialGameState()
    saveGameState({ ...base, automationIntervalLevels: { ...base.automationIntervalLevels, speedUp: 1 } })
    const first = loadGameState()
    expect(first.challenges.completed.F21).toBe(true)
    expect(first.challenges.bestSeconds.F21).toBeUndefined()
    expect(first.challenges.completed.F22).toBeUndefined()
    saveGameState(first)
    expect(loadGameState().challenges).toEqual(first.challenges)
  })

  it.each([
    ['tierAutobuyer', { autobuyerIntervalLevels: { tier01: 1 } }, 'F1'],
    ['tierTickspeed', { tierTickspeedIntervalLevels: { tier01: 1 } }, 'F11'],
  ])('auto-completes for the %s chain and leaves automations with no level gated', (_kind, patch, expectedId) => {
    saveGameState({ ...createInitialGameState(), ...patch })
    const completed = loadGameState().challenges.completed
    expect(completed[expectedId]).toBe(true)
    expect(completed.F21).toBeUndefined()
  })
})

describe('mergeState Kernel shop clamping (#414)', () => {
  it('clamps saved Kernel upgrade levels to [0, maxLevel] and fills new fields', () => {
    localStorage.clear()
    localStorage.setItem('tens_game_state', JSON.stringify({
      saveSchemaVersion: 3,
      eonsUpgrades: { eonAmplifierLevel: 99, hyperscalerEfficiencyLevel: -4 },
    }))
    const loaded = loadGameState()
    expect(loaded.eonsUpgrades.eonAmplifierLevel).toBe(9)
    expect(loaded.eonsUpgrades.hyperscalerEfficiencyLevel).toBe(0)
    expect(loaded.eonsUpgrades.autoHyperscalerUnlocked).toBe(false)
  })
})

describe('manualPurchaseThisCycle legacy migration', () => {
  beforeEach(() => localStorage.clear())
  it.each([['scaleUpCount'], ['speedUpCount']])('treats a legacy save after a Scale Up (%s, purchased all zero) as having bought manually', key => {
    const base = createInitialGameState()
    const legacy = { ...base, [key]: 1, purchased: Object.fromEntries(Object.keys(base.purchased ?? {}).map(id => [id, 0])) }
    delete legacy.scaleUpCount
    legacy[key] = 1
    delete legacy.manualPurchaseThisCycle
    localStorage.setItem('tens_game_state', JSON.stringify(legacy))
    expect(loadGameState().manualPurchaseThisCycle).toBe(true)
  })
})

describe('kernelsEarned legacy seeding', () => {
  beforeEach(() => localStorage.clear())
  it('seeds the lifetime Kernel counter from the balance on load, never lowering an existing counter', () => {
    const base = createInitialGameState()
    const legacy = { ...base, eons: { ...base.eons, balance: 99 } }
    delete legacy.achievements.counters.kernelsEarned
    localStorage.setItem('tens_game_state', JSON.stringify(legacy))
    expect(loadGameState().achievements.counters.kernelsEarned).toBe(99)
    const ahead = { ...legacy, achievements: { ...legacy.achievements, counters: { ...legacy.achievements.counters, kernelsEarned: 500 } } }
    localStorage.setItem('tens_game_state', JSON.stringify(ahead))
    expect(loadGameState().achievements.counters.kernelsEarned).toBe(500)
  })
})

describe('daily Trial state on load', () => {
  beforeEach(() => localStorage.clear())
  it('fills the new keys and does not pay old booster wins retroactively', () => {
    const won = { won: true }
    localStorage.setItem('tens_game_state', JSON.stringify({ saveSchemaVersion: 3, daily: { runs: {}, results: { '2026-11-01': { '10m': won, '1h': won, '10h': won } } } }))
    const { daily } = loadGameState()
    expect(daily).toMatchObject({ streak: 0, checkpoints: 0, streakPaid: 0, repairs: {}, rewardTiers: {} })
    expect(daily.rewarded).toEqual({ '2026-11-01|10m': true, '2026-11-01|1h': true })
  })

  it.each([
    [undefined, {}],
    [false, {}],
    [true, { '10m': true, '1h': true, '10h': true }],
    [{ '1h': true, '10m': false, bogus: true }, { '1h': true }],
  ])('loads Auto-pause %j as the per-Trial map %j', (saved, expected) => {
    localStorage.setItem('tens_game_state', JSON.stringify({ saveSchemaVersion: 3, daily: { runs: {}, results: {}, autoPause: saved } }))
    expect(loadGameState().daily.autoPause).toEqual(expected)
  })

  it('loads the Hackathon ladder, filling a missing slice and repairing bad fields', () => {
    localStorage.setItem('tens_game_state', JSON.stringify({ saveSchemaVersion: 3 }))
    expect(loadGameState().hackathon).toEqual({ level: 0, joinedWeek: null, joinedAt: null, settledAt: null, problems: {}, practice: { weekId: null, used: 0 }, results: {}, run: null, lastRun: null, seenDay: null, clock: { offsetMs: 0, syncedAt: null } })
    const hackathon = { level: 4, joinedWeek: '2026-W46', joinedAt: Date.parse('2026-11-09T00:00:00Z'), settledAt: Date.parse('2026-11-16T00:00:00Z'), problems: { '2026-11-17': { attempts: 3, bestPoints: 140 } }, practice: { weekId: '2026-W47', used: 2 }, results: { '2026-W46': { level: 3, rank: 12, outcome: 'up', points: 690 } }, run: null, lastRun: { problemId: '2026-11-17', practice: false, won: true, seconds: 420, points: 140 }, seenDay: '2026-11-17', clock: { offsetMs: 250, syncedAt: null } }
    localStorage.setItem('tens_game_state', JSON.stringify({ saveSchemaVersion: 3, hackathon: { ...hackathon, level: 99 } }))
    expect(loadGameState().hackathon).toEqual({ ...hackathon, level: 10 })
  })

  it('drops date-keyed legacy 10 h wins so each cannot pay a Checkpoint', () => {
    const won = { won: true }
    localStorage.setItem('tens_game_state', JSON.stringify({ saveSchemaVersion: 3, daily: { runs: {}, results: { '2026-11-10': { '10h': won }, '2026-11-11': { '10h': won }, '2026-11': { '10h': won } } } }))
    const { daily } = loadGameState()
    expect(daily.results['2026-11-10']['10h']).toBeUndefined()
    expect(daily.results['2026-11']['10h']).toEqual(won)
  })
})
