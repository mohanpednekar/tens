// Shared prelude helpers for App.test.jsx and App.foundry.test.jsx (not a test file: Vitest never
// collects it). `seedIntroState` is deliberately NOT shared — the two copies differ semantically
// (App.foundry.test.jsx also pins `computeAutoBoostEnabled: false`).
import { fireEvent, screen } from '@testing-library/react'
import { applyAutobuyerMilestones } from 'game/engine'
import { DEFAULT_PURCHASE_BLOCK_SIZE, INTRO_BITS_PER_KILOBYTE_CONVERSION, TIER_DEFINITIONS } from 'game/layers'

// Enough Data Stream Capacity for Storage pool 2 (MB) to be visible — Battery merges are timed off
// that pool's Bandwidth (getComputeMergeDurationSeconds), which is 0 until it's visible.
export const POOL_2_VISIBLE_CAPACITY = 8 * 1024 ** 2 * 4

// A fresh cycle's full purchase block, in bits — exactly enough for tickIntroAutoInvest to convert
// every unit of tier01's (Kilobytes') current 8-unit block in one call. Used only as a convenient
// round number for seeding tests; no longer a named threshold in the engine itself (an
// earlier version gated tickIntroAutoInvest on this exact value — see docs/DESIGN_HISTORY.md).
export const FRESH_CYCLE_BLOCK_BITS = DEFAULT_PURCHASE_BLOCK_SIZE * INTRO_BITS_PER_KILOBYTE_CONVERSION

// Every test exercising MainPage needs the Byte Foundry's main-game gate already unlocked, or
// <App /> lands on ByteFoundryPage instead (`intro.mainGameUnlocked` decides which page a seeded
// save opens on). `mergeState` backfills the rest of `intro`, so `{ mainGameUnlocked: true }` alone
// suffices. Pass `overrides.intro` to seed a specific (still-gated) intro state instead.
export const derivePurchaseFieldsFromCounts = (owned = {}, purchased = {}, existing = {}) => {
  const nextPurchased = { ...(existing.purchased ?? {}), ...purchased }
  const purchaseLevels = { ...(existing.purchaseLevels ?? {}) }
  const purchaseLevelProgress = { ...(existing.purchaseLevelProgress ?? {}) }
  TIER_DEFINITIONS.forEach(tier => {
    const count = nextPurchased[tier.id] ?? owned[tier.id]
    if (count === undefined || purchaseLevels[tier.id] !== undefined) return
    nextPurchased[tier.id] = count
    const level = Math.floor(count / DEFAULT_PURCHASE_BLOCK_SIZE) + 1
    purchaseLevels[tier.id] = level
    purchaseLevelProgress[tier.id] = count - (level - 1) * DEFAULT_PURCHASE_BLOCK_SIZE
  })
  return { purchased: nextPurchased, purchaseLevels, purchaseLevelProgress }
}

export const seedMainGameState = (overrides = {}) => {
  const { owned, purchased, ...rest } = overrides
  const purchaseDerived = (owned || purchased)
    ? derivePurchaseFieldsFromCounts(owned ?? {}, purchased ?? {}, overrides)
    : {}
  const state = applyAutobuyerMilestones({
    intro: { mainGameUnlocked: true },
    ...rest,
    ...(owned ? { owned } : {}),
    ...purchaseDerived,
  })
  localStorage.setItem('tens_game_state', JSON.stringify(state))
}

// Settings is a grouped list of collapsed entries (#1143); tests expand every entry so each
// section's controls are reachable exactly as before.
export const expandSettingsSections = () => {
  for (const toggle of screen.queryAllByRole('button', { name: / settings$/i, expanded: false })) fireEvent.click(toggle)
}

// Tests that click Reset must open Settings → Danger zone first.
export const openSettings = async user => {
  await user.click(screen.getByRole('button', { name: /open settings/i }))
  // Settings is a React.lazy chunk: its first import in a test file can exceed the 1 s default
  // under CI load (the cause of intermittent 'Unable to find role="heading"' failures).
  await screen.findByRole('heading', { level: 1, name: /^settings$/i }, { timeout: 10000 })
  expandSettingsSections()
}

// Firmware (AppNav → Firmware) has two icon tabs: Automation and Prestige.
export const openPerksTab = async (user, tab) => {
  await user.click(screen.getByRole('button', { name: /^open upgrades$/i }))
  await user.click(await screen.findByRole('tab', { name: tab }, { timeout: 10000 }))
}
export const openFactorySync = () => fireEvent.click(screen.getByRole('button', { name: /^open byte factory$/i }))
