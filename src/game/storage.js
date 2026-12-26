import { normalizeFactoryTuning } from './factoryTuning.js'
import { floorPurgeDividendPayout, sanitizePurgeDividend } from './purgeDividend.js'
import { prepareICloudForLocalReplacement } from 'game/iCloudDeviceBackupState'
import { snapBitrateBasisBits, getMaxUpgradeSpeedBasisBits, snapCapacityBits, applyAutobuyerMilestones, applyFlopsAutobuyerMilestones, applyPurgeDividendMilestone, autoCompleteChallenges, createEmptyDataLakes, createInitialGameState, getScaleUpHeadStartLevel, normalizeOverclockFastCap, normalizePausedFactory, normalizePoolMemoryCapacity } from './engine.js'
import { EON_UPGRADE_DEFINITIONS, COMPUTE_BOOST_TIER_FIELDS, COMPUTE_CORES_PER_NODE, COMPUTE_FLOPS_REVEAL_PP, DATA_LAKE_SUB_SIZES, BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS, BITS_PER_BYTE, INTRO_DISK_UNLOCK_CAPACITY } from './layers'
import { GUIDE_CATALOG, mergeGuides } from './guides.js'
import { readLegacyDeviceSeenGuides } from './guideDeviceStorage.js'
import { DAILY_FORMATS } from './dailyChallenges.js'
import { normalizeHackathonState } from './hackathon.js'
import { normalizeResetTrends } from './resetTrends.js'
import { adaptSaveForCurrentSchema, migrateToV3, SAVE_SCHEMA_VERSION } from 'save-migration'
import { DEV_MODE_ENABLED, IS_NATIVE_BUILD, SUPPORTER_REDEMPTION_ENABLED } from 'services/config'




// Plain JSON objects only — rejects arrays, class instances and non-Object prototypes, which
// `typeof === 'object'` would let through.
const isPlainObject = value =>
  Boolean(value) &&
  Object.prototype.toString.call(value) === '[object Object]' &&
  (Object.getPrototypeOf(value) === null || Object.getPrototypeOf(value) === Object.prototype)

// Drop __proto__/constructor/prototype at parse time so localStorage/Dev JSON cannot pollute merges.
const safeJsonParse = jsonString =>
  JSON.parse(jsonString, (key, value) => {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') return undefined
    return value
  })

// Dev Mode uses an isolated 'dev' slot available only in local and Internal Only builds:
// saves are edited live and never need backward compatibility, so any plain-object payload is accepted as-is apart from the migrateToV3 key renames (mergeState fills in whatever is missing) instead of going
// through the rest of save-migration, and an unreadable one is dropped silently — no IncompatibleSaveNotice.

export const isBackwardCompatExempt = () => isDevModeActive()

export const adaptSaveForLoad = (raw, devBuild = isBackwardCompatExempt()) => {
  if (!devBuild) return adaptSaveForCurrentSchema(raw)
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, reason: 'invalid_payload' }
  const { saveSchemaVersion: _version, ...payload } = raw
  return { ok: true, payload: migrateToV3(payload) }
}

// Slot 0 keeps the legacy keys so existing tests, e2e specs, and older browsers that only
// ever wrote a single save keep working without a forced rewrite of every consumer.
const STORAGE_KEY = 'tens_game_state'
const LAST_SAVE_TIMESTAMP_KEY = 'tens_last_save_timestamp'
const SAVES_META_KEY = 'tens_saves_meta'

// Dev Mode (see pages/DevModePage) — a save entirely separate from the player-facing slot system
// above (FREE_SLOT_COUNT/SUPPORTER_SLOT_COUNT/tens_saves_meta): its own storage keys, no slot
// index, not counted against or listed by listSaveSlots. The dev-mode-active flag is itself a
// tiny piece of persisted state (so the toggle survives a reload) but is deliberately NOT part of
// tens_saves_meta — flipping it must never touch a real player's slot bookkeeping.
const DEV_MODE_ACTIVE_KEY = 'tens_dev_mode_active'
const DEV_SLOT_ID = 'dev'
const DEV_STATE_KEY = 'tens_dev_state'
const DEV_TIMESTAMP_KEY = 'tens_dev_timestamp'
const DEV_SUPPORTER_KEY = 'tens_dev_supporter_unlocked'

/** Free players get one slot; a redeemed supporter unlock code raises this to SUPPORTER_SLOT_COUNT. */
export const FREE_SLOT_COUNT = 1
/** Total slots available after redeeming the placeholder supporter unlock code (payment later). */
export const SUPPORTER_SLOT_COUNT = 3
/**
 * Placeholder unlock code until real checkout ships. Case-insensitive; hyphens optional.
 * Not a secret — it gates meta QoL only (extra local save slots), not economy power.
 */
export const SUPPORTER_UNLOCK_CODE = 'TENS-SUPPORT'

const iCloudPriorKey = slotId => `tens_icloud_before_copy_${slotId}`

const slotStateKey = slotId => {
  if (slotId === DEV_SLOT_ID) return DEV_STATE_KEY
  return slotId === '0' ? STORAGE_KEY : `tens_slot_${slotId}_state`
}
const slotTimestampKey = slotId => {
  if (slotId === DEV_SLOT_ID) return DEV_TIMESTAMP_KEY
  return slotId === '0' ? LAST_SAVE_TIMESTAMP_KEY : `tens_slot_${slotId}_timestamp`
}

const defaultSlotName = index => `Game ${index + 1}`

const buildDefaultMeta = () => ({
  activeSlotId: '0',
  unlockedSlotCount: FREE_SLOT_COUNT,
  supporterUnlocked: false,
  supporterSource: null,
  slots: [{ id: '0', name: defaultSlotName(0) }],
})

const normalizeUnlockCode = code =>
  String(code ?? '')
    .trim()
    .toUpperCase()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')

const readRawMeta = () => {
  try {
    const raw = localStorage.getItem(SAVES_META_KEY)
    if (!raw) return null
    return safeJsonParse(raw)
  } catch {
    return null
  }
}

const writeMeta = meta => {
  try {
    localStorage.setItem(SAVES_META_KEY, JSON.stringify(meta))
  } catch {
    // Silently ignore (quota / private browsing)
  }
}

const withSupporterSlots = meta => {
  const unlockedSlotCount = meta.supporterUnlocked ? SUPPORTER_SLOT_COUNT : FREE_SLOT_COUNT
  const slots = []
  const slotMap = new Map()
  if (meta.slots) {
    for (const s of meta.slots) {
      slotMap.set(s.id, s)
    }
  }
  for (let i = 0; i < unlockedSlotCount; i += 1) {
    const id = String(i)
    slots.push(slotMap.get(id) ?? { id, name: defaultSlotName(i) })
  }
  const activeSlotId = slots.some(s => s.id === meta.activeSlotId) ? meta.activeSlotId : '0'
  return {
    ...meta,
    unlockedSlotCount,
    activeSlotId,
    slots,
    supporterUnlocked: Boolean(meta.supporterUnlocked),
    supporterSource: meta.supporterSource ?? null,
  }
}

const coerceMeta = raw => {
  const base = buildDefaultMeta()
  if (!isPlainObject(raw)) return base
  const supporterUnlocked = Boolean(raw.supporterUnlocked)
  const slotsById = new Map()
  if (Array.isArray(raw.slots)) {
    for (const entry of raw.slots) {
      if (!isPlainObject(entry)) continue
      const id = String(entry.id ?? '')
      if (!/^\d+$/.test(id)) continue
      const index = Number(id)
      if (index < 0 || index >= SUPPORTER_SLOT_COUNT) continue
      slotsById.set(id, {
        id,
        name: typeof entry.name === 'string' && entry.name.trim() && entry.name.trim() !== `Save ${index + 1}`
          ? entry.name.trim() : defaultSlotName(index),
      })
    }
  }
  return withSupporterSlots({
    ...base,
    supporterUnlocked,
    supporterSource: raw.supporterSource === 'code' || raw.supporterSource === 'dummy_purchase'
      ? raw.supporterSource
      : supporterUnlocked
        ? 'code'
        : null,
    activeSlotId: String(raw.activeSlotId ?? '0'),
    slots: Array.from(slotsById.values()),
  })
}

/** Ensures meta exists and returns it. */
export const loadSavesMeta = () => {
  const coerced = coerceMeta(readRawMeta())
  writeMeta(coerced)
  return coerced
}

/**
 * Whether Dev Mode (a separate, isolated save — see pages/DevModePage) is currently active.
 * Read fresh from localStorage on every call (like loadSavesMeta) rather than cached, since
 * getActiveSlotId below must reflect a toggle immediately without a plumbed-through re-render.
 */
export const isDevModeActive = () => {
  if (!DEV_MODE_ENABLED) return false
  try {
    return localStorage.getItem(DEV_MODE_ACTIVE_KEY) === '1'
  } catch {
    return false
  }
}

/** Flips the Dev Mode flag. Does not touch game state itself — callers must reload after. */
export const setDevModeActive = active => {
  if (!DEV_MODE_ENABLED) return false
  try {
    if (active) localStorage.setItem(DEV_MODE_ACTIVE_KEY, '1')
    else localStorage.removeItem(DEV_MODE_ACTIVE_KEY)
    return true
  } catch {
    // Keep the current slot and in-memory mode when the persisted switch fails.
    return false
  }
}

// Every save/load/clear helper below (loadGameState, saveGameState, clearGameState, ...) reads
// the active slot id through this one function, so redirecting it to DEV_SLOT_ID while Dev Mode
// is active transparently isolates every read/write to the dev save without those helpers having
// to know Dev Mode exists — a real player's slots (0..SUPPORTER_SLOT_COUNT-1) are never touched
// while it's on, and switching it off resumes exactly where the real save left off.
export const getActiveSlotId = () => (isDevModeActive() ? DEV_SLOT_ID : loadSavesMeta().activeSlotId)

// The legacy metadata only records placeholder code/dummy grants, not real store receipts.
export const hasSupporterAccess = meta => SUPPORTER_REDEMPTION_ENABLED && Boolean(meta.supporterUnlocked)
export const isSupporterUnlocked = () => hasSupporterAccess(loadSavesMeta())
const isSlotAccessible = (meta, id) => meta.activeSlotId === id ||
  (SUPPORTER_REDEMPTION_ENABLED && /^[0-2]$/.test(id) && Number(id) < meta.unlockedSlotCount)

/** Permanently unlocks the Supporter pack (slots + System log + Task Manager). Idempotent. */
const grantSupporterUnlock = () => {
  const meta = loadSavesMeta()
  if (meta.supporterUnlocked) {
    return { ok: true, already: true, meta }
  }
  const next = withSupporterSlots({
    ...meta,
    supporterUnlocked: true,
    supporterSource: 'code',
  })
  writeMeta(next)
  return { ok: true, meta: next }
}

const hasStoredStateForSlot = slotId => {
  try {
    return localStorage.getItem(slotStateKey(slotId)) != null
  } catch {
    return false
  }
}

/**
 * Player-facing slot list: always SUPPORTER_SLOT_COUNT rows so locked extras are visible,
 * with `unlocked` false beyond unlockedSlotCount.
 */
export const listSaveSlots = () => {
  const meta = loadSavesMeta()
  // Keep all saved names and records in storage, but show only the current game
  // when the placeholder pack is disabled. Never repoint a returning player's save.
  if (!SUPPORTER_REDEMPTION_ENABLED) {
    const active = meta.slots.find(slot => slot.id === meta.activeSlotId)
    return [{ ...active, unlocked: true, isActive: true, isEmpty: !hasStoredStateForSlot(meta.activeSlotId) }]
  }
  const rows = []
  const slotsById = new Map()
  for (const slot of meta.slots) {
    slotsById.set(slot.id, slot)
  }
  for (let i = 0; i < SUPPORTER_SLOT_COUNT; i += 1) {
    const id = String(i)
    const unlocked = i < meta.unlockedSlotCount
    const named = slotsById.get(id)
    rows.push({
      id,
      name: named?.name ?? defaultSlotName(i),
      unlocked,
      isActive: meta.activeSlotId === id,
      isEmpty: unlocked ? !hasStoredStateForSlot(id) : true,
    })
  }
  return rows
}

/**
 * Points save/load/clear at a different slot. Does not load state itself — callers
 * (useIncrementalGame) must load after switching. Rejects locked / unknown ids.
 */
export const setActiveSaveSlot = slotId => {
  // Refuses to move the REAL active-slot pointer while Dev Mode is active — this bypasses
  // getActiveSlotId's own dev-mode redirect (it targets an explicit numbered slot id, not "the
  // active slot"), so without this guard, switching slots from Settings while parked in Dev Mode
  // would silently repoint a real player's active save with no visible effect on screen (the dev
  // save keeps rendering) until Dev Mode is later turned off. See CLAUDE.md's "Dev Mode" section.
  if (isDevModeActive()) return { ok: false, reason: 'dev_mode_active' }
  const id = String(slotId)
  const meta = loadSavesMeta()
  if (!isSlotAccessible(meta, id)) return { ok: false, reason: 'locked' }
  if (meta.activeSlotId === id) return { ok: true, already: true, meta }
  const next = { ...meta, activeSlotId: id }
  writeMeta(next)
  return { ok: true, meta: next }
}

export const renameSaveSlot = (slotId, name) => {
  const id = String(slotId)
  const meta = loadSavesMeta()
  if (!SUPPORTER_REDEMPTION_ENABLED && !isSlotAccessible(meta, id)) return { ok: false, reason: 'locked' }
  const trimmed = String(name ?? '').trim()
  if (!trimmed) return { ok: false, reason: 'empty' }
  const index = meta.slots.findIndex(s => s.id === id)
  if (index < 0) return { ok: false, reason: 'missing' }
  const slots = meta.slots.map((s, i) => (i === index ? { ...s, name: trimmed.slice(0, 40) } : s))
  const next = { ...meta, slots }
  writeMeta(next)
  return { ok: true, meta: next }
}

/**
 * Redeems the placeholder supporter unlock code. Unlocks the full Supporter pack
 * (extra save slots, System log, Task Manager). Real payment replaces this later.
 */
export const redeemSupporterUnlockCode = code => {
  if (!SUPPORTER_REDEMPTION_ENABLED || IS_NATIVE_BUILD || (import.meta.env.DEV && isDevModeActive())) {
    return { ok: false, reason: 'unavailable' }
  }
  if (normalizeUnlockCode(code) !== SUPPORTER_UNLOCK_CODE) {
    return { ok: false, reason: 'invalid' }
  }
  return grantSupporterUnlock()
}

export const isDevSupporterUnlocked = () => {
  if (!SUPPORTER_REDEMPTION_ENABLED || !import.meta.env.DEV || !isDevModeActive()) return false
  try {
    return localStorage.getItem(DEV_SUPPORTER_KEY) === '1'
  } catch {
    return false
  }
}

/** Unlocks Supporter tools for the isolated dev save without editing numbered slot metadata. */
export const completeDummySupporterPurchase = () => {
  if (!SUPPORTER_REDEMPTION_ENABLED || !import.meta.env.DEV || !isDevModeActive()) return { ok: false, reason: 'unavailable' }
  try {
    const already = isDevSupporterUnlocked()
    if (!already) localStorage.setItem(DEV_SUPPORTER_KEY, '1')
    return { ok: true, already }
  } catch {
    return { ok: false, reason: 'storage' }
  }
}

export const getActiveSlotDisplayName = () => {
  const meta = loadSavesMeta()
  return meta.slots.find(s => s.id === meta.activeSlotId)?.name ?? defaultSlotName(0)
}

/**
 * Confirm copy for wiping the active slot. Never implies other slots or Supporter unlock are lost.
 */
export const buildResetActiveSlotConfirmMessage = (sandbox = false) => {
  if (sandbox) return 'Reset Sandbox progress and start from the Byte Foundry? This cannot be undone.'
  const meta = loadSavesMeta()
  const name = getActiveSlotDisplayName()
  const survivors = []
  if (meta.unlockedSlotCount > 1) survivors.push('other game slots')
  if (meta.supporterUnlocked) survivors.push('your Supporter unlock')
  const survivorLine = survivors.length
    ? `\n\nKept: ${survivors.join(' and ')}.`
    : ''
  return `Erase "${name}" (current game) and start over from the Byte Foundry?${survivorLine}\n\nThis cannot be undone.`
}

/**
 * Confirm copy for wiping only Byte Foundry / Storage on the active save.
 * Byte Factory, manual Power tiers and Prestige progress stay; other slots and Supporter unlock are untouched.
 */
export const buildResetByteFoundryConfirmMessage = (sandbox = false) => {
  const name = sandbox ? 'Sandbox' : getActiveSlotDisplayName()
  return (
    `Reformat Byte Foundry on "${name}"?\n\n` +
    `Use this to rebuild the Foundry.\n\n` +
    `Erased: Data Stream Buffer, Data Stream Capacity (and pool staging), Data Stream upgrade progress, Disks/Storage, and Data Lake contents.\n\n` +
    `Convenience: Compile, Upgrade Data Stream, and Provision Disk all auto-press again up to your pre-reset highs as soon as each is affordable — you do not need to click them. Capacity still grows ×10 per upgrade, up to the last pool’s limit.\n\n` +
    `Also kept: Byte Factory, Purge Points, Purge count and upgrades, and unlocked Chargers. Power tiers without Auto-charge keep their units and next Cell price. Tiers with Auto-charge reset and rebuild.\n\n` +
    (sandbox ? '' : `Other game slots and your Supporter unlock (if any) stay.\n\n`) +
    `This cannot be undone.`
  )
}

/** Confirm copy for restarting the current Purge (Factory cycle) on the active save. */
export const buildRestartPurgeConfirmMessage = (sandbox = false) => {
  const name = sandbox ? 'Sandbox' : getActiveSlotDisplayName()
  return (
    `Restart the current Purge on "${name}"?\n\n` +
    `The Factory starts over from scratch: Bits, tiers, Accelerate, Scale Up/Overclock progress and active Power Boosts reset, with no Purge Points awarded and no Purge counted.\n\n` +
    `Kept: Byte Foundry, Purge Points, Purge count and upgrades, achievements, and Reboot progress. A running challenge restarts.\n\n` +
    `This cannot be undone.`
  )
}

export const buildClearSlotConfirmMessage = slot => {
  const label = slot?.name ?? 'this game'
  const activeNote = slot?.isActive ? ' (currently active — you will restart at the Byte Foundry)' : ''
  return `Clear "${label}"${activeNote}?\n\nOther slots and your Supporter unlock (if any) stay.\n\nThis cannot be undone.`
}

export const buildEraseAllSavesConfirmMessage = () => {
  const meta = loadSavesMeta()
  const unlockNote = meta.supporterUnlocked
    ? 'Your Supporter unlock and slot names stay.'
    : 'Slot names stay.'
  return `Erase ALL game progress on this device?\n\n${unlockNote}\n\nThis cannot be undone.`
}

const removeSlotStorage = slotId => {
  try {
    localStorage.removeItem(slotStateKey(slotId))
    localStorage.removeItem(slotTimestampKey(slotId))
    localStorage.removeItem(slotSleepBeganKey(slotId))
    localStorage.removeItem(iCloudPriorKey(slotId))
  } catch {
    // Silently ignore
  }
}

/**
 * Clears one unlocked slot's game data. Does not change active slot id or Supporter entitlement.
 * Returns { ok, clearedActive } so the hook can reload fresh state when the active slot was wiped.
 */
export const clearSaveSlot = slotId => {
  // Refuses to wipe a REAL numbered slot while Dev Mode is active — this targets an explicit
  // slot id, not "the active slot" (getActiveSlotId's own dev-mode redirect never enters into
  // it), so without this guard, clicking "Clear" on a real slot from Settings while parked in
  // Dev Mode would permanently erase real player data even though the screen is showing the dev
  // save the whole time. See CLAUDE.md's "Dev Mode" section / clearGameState below for the
  // dev-mode-safe equivalent.
  if (isDevModeActive()) return { ok: false, reason: 'dev_mode_active' }
  const id = String(slotId)
  const meta = loadSavesMeta()
  if (!isSlotAccessible(meta, id)) return { ok: false, reason: 'locked' }
  if (!prepareICloudForLocalReplacement(id)) return { ok: false, reason: 'storage_error' }
  removeSlotStorage(id)
  return { ok: true, clearedActive: meta.activeSlotId === id, meta }
}

/**
 * Wipes every slot's game state + timestamps. Keeps tens_saves_meta (supporter unlock, names,
 * active slot id). Never revokes supporterUnlocked.
 */
export const clearAllSaveProgress = () => {
  // Same reasoning as clearSaveSlot above — this iterates every REAL numbered slot id directly,
  // bypassing getActiveSlotId's dev-mode redirect entirely, so it must refuse to run at all while
  // Dev Mode is active rather than silently destroying real save data behind the dev save's back.
  if (isDevModeActive()) return { ok: false, reason: 'dev_mode_active' }
  // Hidden legacy slots may contain progress. Never allow a public build to
  // destroy them via the bulk wipe when the player cannot view them.
  if (!SUPPORTER_REDEMPTION_ENABLED) return { ok: false, reason: 'unavailable' }
  // Retire every slot's legacy shared-sync checkpoint before erasing any of
  // them. Always-on device backups then follow the fresh local progress.
  const ids = Array.from({ length: SUPPORTER_SLOT_COUNT }, (_, i) => String(i))
  for (const id of ids) {
    if (!prepareICloudForLocalReplacement(id)) return { ok: false, reason: 'storage_error' }
  }
  for (const id of ids) removeSlotStorage(id)
  // Touch meta so coerce stays normalized without clearing entitlement.
  const meta = loadSavesMeta()
  return { ok: true, meta }
}

/** Re-exported for callers/tests — canonical definitions live in save-migration/. */
export { SAVE_SCHEMA_VERSION, getSaveIncompatibilityReason } from 'save-migration'

const readActiveSavePayload = storage => {
  try {
    const slotId = getActiveSlotId()
    const raw = (storage ?? localStorage).getItem(slotStateKey(slotId))
    if (!raw) return null
    return safeJsonParse(raw)
  } catch {
    return null
  }
}

/** Clears the active slot when save-migration cannot return a current-compatible payload. */
export const discardIncompatibleActiveSaveIfNeeded = () => {
  const slotId = getActiveSlotId()
  const parsed = readActiveSavePayload()
  if (!parsed) return null
  const result = adaptSaveForLoad(parsed)
  if (result.ok) return null
  if (prepareICloudForLocalReplacement(slotId)) removeSlotStorage(slotId)
  return isBackwardCompatExempt() ? null : result.reason
}

const mergeTierMap = (freshMap, savedMap) => ({ ...freshMap, ...(savedMap ?? {}) })

// A save written before the pool-overflow Data Lake rework (still live on GitHub Pages) shaped a
// lake tier as `{ deposits: { 1, 10, 100 }, purchased, transfers: [...], capacityLevel }` — none of
// those field names exist on the current shape, so a saved tier carrying `deposits` or `transfers`
// is legacy and needs translating rather than a plain overlay (which would silently keep every
// field at its fresh-state default, discarding real banked disks/Boosters/capacity progress).

const isLegacyDataLakeTier = tier =>
  isPlainObject(tier) && !('depositedUnits' in tier) &&
  ('deposits' in tier || 'transfers' in tier)

// Legacy `transfers` entries (`{ remainingSeconds }`) each represent a Booster already fully PAID
// FOR under the old model — its funding Disks were consumed the instant the transfer was queued
// (see startBoosterTransfer's own history), only the compute-ladder entity itself was still
// pending. Dropping them on migration would silently take back value the player already spent on.
const getLegacyPendingTransferCount = tier =>
  isLegacyDataLakeTier(tier) && Array.isArray(tier.transfers) ? tier.transfers.length : 0

// deposits[subSize] counted whole disks of that sub-size banked in the lake — the same "abstract
// unit" total depositedUnits now tracks directly, just expressed as a disk count per denomination
// instead of one running total. `sum(deposits[subSize] * subSize)` recovers that same total.
// fillBits (progress on the disk currently filling) has no legacy analogue — old deposits were
// discrete, already-complete disks, never a partial one — so it starts at 0. boostersUnlocked is a
// new permanent latch; a legacy lake that already banked units or bought a Booster had already
// crossed the equivalent milestone under the old (unlocked-by-default) mechanic, so it carries
// forward unlocked rather than re-locking a lake the player was already using. autoConvertActive is
// a one-shot automation flag with no legacy equivalent, so it starts off. `purchased` additionally absorbs
// any pending transfers (see getLegacyPendingTransferCount) — each one already completed its own
// purchase under the old model's own accounting, so the NEXT Booster's escalating cost
// (getBoosterPurchaseCost = purchased + 1) picks up where the old save actually was, not cheaper.
// Granting the compute-ladder entity itself for those pending transfers happens one level up, in
// mergeDataLakes/mergeState below, since it touches intro.compute* fields outside dataLakes.
const migrateLegacyDataLakeTier = legacy => {
  const deposits = legacy.deposits ?? {}
  const depositedUnits = DATA_LAKE_SUB_SIZES.reduce(
    (sum, subSize) => sum + (Number(deposits[subSize]) || 0) * subSize,
    0,
  )
  const purchased = Math.max(0, Number(legacy.purchased) || 0) + getLegacyPendingTransferCount(legacy)
  return {
    depositedUnits,
    fillBits: 0,
    purchased,
    boostersUnlocked: depositedUnits > 0 || purchased > 0,
    autoConvertActive: false,
    capacityLevel: Math.max(0, Number(legacy.capacityLevel) || 0),
  }
}

// Every field on a CURRENT-shape lake tier is a scalar (depositedUnits/fillBits/purchased/
// boostersUnlocked/autoConvertActive/capacityLevel) — no nested container needing its own deep
// merge, so a plain shallow overlay per tier is sufficient once any legacy tier has already been
// translated above. Returns `{ dataLakes, pendingComputeGrants }` — the latter a
// tierIndex -> count map of legacy in-flight transfers still owed their compute-ladder entity,
// which mergeState folds into the matching intro.compute* field (see applyPendingComputeGrants).
const mergeDataLakes = (fresh, saved) => {
  const merged = createEmptyDataLakes()
  const pendingComputeGrants = {}
  for (const tier of Object.keys(merged)) {
    const savedTier = saved?.[tier]
    if (isLegacyDataLakeTier(savedTier)) {
      merged[tier] = { ...merged[tier], ...migrateLegacyDataLakeTier(savedTier) }
      const pendingTransfers = getLegacyPendingTransferCount(savedTier)
      if (pendingTransfers > 0) pendingComputeGrants[tier] = pendingTransfers
    } else {
      merged[tier] = { ...merged[tier], ...(savedTier ?? {}) }
    }
  }
  return { dataLakes: merged, pendingComputeGrants }
}

// Grants each legacy pending-transfer's own compute-ladder entity (see getLegacyPendingTransferCount
// above) directly onto `intro` — the same field buyBooster itself would have incremented had the
// transfer actually been bought fresh. Tier 1 (Cores) additionally mirrors
// latchComputeMergePageIfNeeded's own lifetime-counter/merge-page-unlock bookkeeping, so a migrated
// save's merge-page unlock state stays consistent with a save that earned the same Cores normally.
const applyPendingComputeGrants = (intro, pendingComputeGrants) => {
  const tierIndexes = Object.keys(pendingComputeGrants)
  if (tierIndexes.length === 0) return intro
  const next = { ...intro }
  for (const tierIndexStr of tierIndexes) {
    const tierIndex = Number(tierIndexStr)
    const field = COMPUTE_BOOST_TIER_FIELDS[tierIndex - 1]
    if (!field) continue
    const count = pendingComputeGrants[tierIndexStr]
    next[field] = (next[field] ?? 0) + count
    if (tierIndex === 1) {
      next.computeCoresEverEarned = (next.computeCoresEverEarned ?? 0) + count
      next.computeMergePageUnlocked =
        (next.computeMergePageUnlocked ?? false) || next.computeCoresEverEarned >= COMPUTE_CORES_PER_NODE
    }
  }
  return next
}

// Merge a saved state with fresh defaults so newly added fields are present on load.
// Schema transforms run in save-migration/ on every load before this runs.
// Saved Kernel-shop levels are clamped to [0, maxLevel] so a hand-edited or corrupt save can't exceed a cap.
const mergeEonsUpgrades = (fresh, saved) => {
  const merged = { ...fresh, ...(saved ?? {}) }
  EON_UPGRADE_DEFINITIONS.forEach(def => {
    const raw = Number(merged[def.levelField])
    const level = Number.isFinite(raw) ? Math.max(0, Math.floor(raw)) : 0
    merged[def.levelField] = def.maxLevel != null ? Math.min(level, def.maxLevel) : level
  })
  return merged
}

// Trial Auto-pause is per format ({ [formatId]: true }); the old single on/off switch turns on every Trial.
const normalizeTrialAutoPause = saved => Object.fromEntries(DAILY_FORMATS
  .filter(({ id }) => saved === true || (saved && typeof saved === 'object' && saved[id] === true))
  .map(({ id }) => [id, true]))

// Moves a saved Data Stream Capacity (and its Reformat high) onto the power-of-ten ladder. A save with no Bitrate
// basis of its own keeps the one its old Capacity gave it. Bitrate bases move up onto the ×4 ladder.
const snapSavedCapacity = intro => {
  const { capacity, foundryResetCaps } = intro
  const snapped = {}
  if (Number.isFinite(capacity) && snapCapacityBits(capacity) !== capacity) {
    snapped.capacity = snapCapacityBits(capacity)
    if (intro.speedCapacity === undefined) snapped.speedCapacity = snapBitrateBasisBits(capacity)
  }
  if (Number.isFinite(intro.speedCapacity)) snapped.speedCapacity = snapBitrateBasisBits(intro.speedCapacity)
  if (Number.isFinite(foundryResetCaps?.capacity)) {
    const target = snapCapacityBits(foundryResetCaps.capacity)
    snapped.foundryResetCaps = { ...foundryResetCaps, capacity: target }
    // The replay target stays reachable under its Capacity. A record from before Bitrate was split keeps its old
    // Capacity as the Bitrate it replays to.
    const basis = foundryResetCaps.speedCapacity ?? (target !== foundryResetCaps.capacity ? foundryResetCaps.capacity : undefined)
    if (Number.isFinite(basis)) snapped.foundryResetCaps.speedCapacity = Math.min(snapBitrateBasisBits(basis), getMaxUpgradeSpeedBasisBits(target))
  }
  return snapped
}

const mergeState = rawSaved => {
  const saved = rawSaved
  const validCarry = (value, quantum) => Number.isFinite(value) && value >= 0 && value < quantum ? value : 0
  const fresh = createInitialGameState()
  // speedUpCount/autoSpeedUp/autoSpeedUpEnabled are the pre-rename names of
  // scaleUpCount/autoScaleUp/autoScaleUpEnabled (see engine.js) — stripped here (like
  // lastTierTickspeedXpUnlocked below) so they don't linger as dead keys, with their values carried
  // forward via the explicit fallbacks below instead of silently lost to fresh's defaults.
  const {
    lastTierTickspeedXpUnlocked: _removed,
    // Renamed to lastTierLevelCreditTimer — strip so legacy saves don't keep the dead accumulator.
    lastTierLevelCreditAccumulator: _removedLastTierLevelCreditAccumulator,
    // Removed mechanics (autobuyer bulk modes, Auto-Prestige Autobuyer) — stripped so legacy saves don't keep dead keys.
    autobuyerBulkLevels: _removedBulk,
    autoPrestigeAutobuyer: _removedAutoPrestigeAutobuyer,
    autoPrestigeAutobuyerEnabled: _removedAutoPrestigeAutobuyerEnabled,
    speedUpCount: legacySpeedUpCount,
    autoSpeedUp: legacyAutoSpeedUp,
    autoSpeedUpEnabled: legacyAutoSpeedUpEnabled,
    scaledAfterOverclockAvailable: _legacyLateScaleUp,
    ...savedClean
  } = saved
  const { dataLakes, pendingComputeGrants } = mergeDataLakes(fresh.intro.dataLakes, saved.intro?.dataLakes)
  // Speed is now derived from Capacity (see getIntroProductionRate in engine.js) — the previously
  // independent Speed upgrade track (tickSpeedSeconds/productionMultiplier/milestone claims, plus
  // its compute-sacrifice funding fields) no longer exists, so its saved values are stripped
  // rather than carried forward as dead keys; Capacity itself already encodes the full purchased
  // progression. productionAccumulator likewise — production is continuous, not batched.
  const {
    introPingRechargeRemaining: _legacyPingRecharge,
    tickSpeedSeconds: _legacyTickSpeed,
    productionMultiplier: _legacyProductionMultiplier,
    productionAccumulator: _legacyProductionAccumulator,
    productionMilestoneTier: _legacyMilestoneTier,
    productionMilestoneTierClaims: _legacyMilestoneTierClaims,
    computeFundedBandwidthClaims: _legacyComputeFundedClaims,
    computeBandwidthSacrificeIndex: _legacySacrificeIndex,
    // Removed with the merge-duration upgrade (#755).
    computeMergeDurationUpgrades: _legacyComputeMergeDurationUpgrades,
    foundrySpeedTrial: _removedFoundryTrial,
    foundrySpeedBenchmark: _removedFoundryTrialBenchmark,
    foundrySpeedFills: _removedFoundryFills,
    foundrySpeedFillTimes: _removedFoundryTimes,
    computeAutoBoostType: legacyBoostType,
    ...savedIntroClean
  } = saved.intro ?? {}

  const earnedAchievements = { ...(saved.achievements?.earned ?? {}) }
  const savedSleepHours = saved.achievements?.counters?.longestSleepHours
  // Legacy Hibernate was earned at the current Sleep cap, which started at
  // four hours. Move its star to Nap rather than assuming a full day away.
  const legacyHibernate = earnedAchievements.hibernate === true
    && !(Number.isFinite(savedSleepHours) && savedSleepHours >= 24)
  if (legacyHibernate) {
    delete earnedAchievements.hibernate
    earnedAchievements.nap = true
  }

  const merged = autoCompleteChallenges(applyAutobuyerMilestones(normalizePoolMemoryCapacity(applyFlopsAutobuyerMilestones({
    ...fresh,
    ...savedClean,
    // Saves from before accelerateBoughtThisCycle existed: an Accelerate buy made earlier this cycle can't be
    // recovered, so a save already partway through a cycle (Accelerate level or Overclock level present)
    // is conservatively treated as having bought Accelerate.
    accelerateBoughtThisCycle: typeof saved.accelerateBoughtThisCycle === 'boolean'
      ? saved.accelerateBoughtThisCycle
      : saved.globalTickspeedMultiplier != null || saved.overclockLastClaimCompletedLevels != null || (saved.overclockCount ?? 0) > 0 || (saved.scaleUpCount ?? 0) > 0,
    overclockFastCapExceeded: normalizeOverclockFastCap(saved),
    // Saves from before manualPurchaseThisCycle existed: any tier purchase already made can't be attributed, so a save
    // with purchases is conservatively treated as having bought manually — never hand out 'Look ma, no hands' for free.
    manualPurchaseThisCycle: typeof saved.manualPurchaseThisCycle === 'boolean'
      ? saved.manualPurchaseThisCycle
      : Object.values(saved.purchased ?? {}).some(count => count > 0)
        // Scale Up / Overclock zero `purchased`, so evidence of an earlier soft reset also counts as manual history.
        || saved.globalTickspeedMultiplier != null || saved.overclockLastClaimCompletedLevels != null
        || (saved.overclockCount ?? 0) > 0 || (saved.scaleUpCount ?? legacySpeedUpCount ?? 0) > 0,
    scaleUpCount: saved.scaleUpCount ?? legacySpeedUpCount ?? fresh.scaleUpCount,
    scaleUpTierCounts: mergeTierMap(
      fresh.scaleUpTierCounts,
      saved.scaleUpTierCounts ?? Object.fromEntries(
        Object.keys(fresh.scaleUpTierCounts).map(tierId => [tierId, saved.scaleUpCount ?? legacySpeedUpCount ?? 0])
      ),
    ),
    // No grandfathering (maintainer rule): a save only has a PP upgrade it actually bought, and only
    // milestones whose Purge count it actually reached.
    prestigeSpeedBonusUnlocked: saved.prestigeSpeedBonusUnlocked === true,
    autobuyerJumpStartUnlocked: saved.autobuyerJumpStartUnlocked === true,
    scaleUpHeadStartLevel: getScaleUpHeadStartLevel(saved),
    factoryTuning: normalizeFactoryTuning(saved),
    buyMaxUnlocked: saved.buyMaxUnlocked === true,
    autoScaleUp: saved.autoScaleUp ?? legacyAutoSpeedUp ?? fresh.autoScaleUp,
    autoScaleUpEnabled: saved.autoScaleUpEnabled ?? legacyAutoSpeedUpEnabled ?? fresh.autoScaleUpEnabled,
    // A legacy separate `bytes` pool is dropped: its Bytes were already mirrored into Bits (one pool now).
    resources: mergeTierMap(fresh.resources, (({ bytes, ...rest }) => rest)(saved.resources ?? {})),
    owned: mergeTierMap(fresh.owned, saved.owned),
    purchased: mergeTierMap(fresh.purchased, saved.purchased),
    purchaseLevels: mergeTierMap(fresh.purchaseLevels, saved.purchaseLevels),
    purchaseLevelProgress: mergeTierMap(fresh.purchaseLevelProgress, saved.purchaseLevelProgress),
    autobuyers: mergeTierMap(fresh.autobuyers, saved.autobuyers),
    autobuyersEnabled: mergeTierMap(fresh.autobuyersEnabled, saved.autobuyersEnabled),
    tickspeedLevels: mergeTierMap(fresh.tickspeedLevels, saved.tickspeedLevels),
    autobuyerAttemptBudgets: mergeTierMap(fresh.autobuyerAttemptBudgets, saved.autobuyerAttemptBudgets),
    tierProductionAccumulators: mergeTierMap(fresh.tierProductionAccumulators, saved.tierProductionAccumulators),
    autobuyerIntervalLevels: mergeTierMap(fresh.autobuyerIntervalLevels, saved.autobuyerIntervalLevels),
    automationIntervalLevels: { ...fresh.automationIntervalLevels, ...(saved.automationIntervalLevels ?? {}) },
    tierTickspeedIntervalLevels: mergeTierMap(fresh.tierTickspeedIntervalLevels, saved.tierTickspeedIntervalLevels),
    automationAttemptBudgets: { ...fresh.automationAttemptBudgets, ...(saved.automationAttemptBudgets ?? {}) },
    tierTickspeedAttemptBudgets: mergeTierMap(fresh.tierTickspeedAttemptBudgets, saved.tierTickspeedAttemptBudgets),
    autoOverclock: saved.autoOverclock ?? fresh.autoOverclock,
    autoOverclockEnabled: saved.autoOverclockEnabled ?? fresh.autoOverclockEnabled,
    computeAutoChargeEnabled: saved.computeAutoChargeEnabled ?? fresh.computeAutoChargeEnabled,
    tierTickspeedAutobuyer: mergeTierMap(fresh.tierTickspeedAutobuyer, saved.tierTickspeedAutobuyer),
    tierTickspeedAutobuyerEnabled: mergeTierMap(fresh.tierTickspeedAutobuyerEnabled, saved.tierTickspeedAutobuyerEnabled),
    everUnlockedTierIds: mergeTierMap(fresh.everUnlockedTierIds, saved.everUnlockedTierIds),
    purge: {
      ...fresh.purge,
      ...(saved.purge ?? {}),
      // Legacy Dividend payouts could leave fractional PP; whole points only. Float noise just
      // below a whole number (shown rounded up before) snaps up rather than losing a point.
      points: Number.isFinite(saved.purge?.points) ? Math.max(0, floorPurgeDividendPayout(saved.purge.points)) : fresh.purge.points,
      unboundedUnlocked: Boolean(saved.purge?.unboundedUnlocked),
      dividend: sanitizePurgeDividend(saved.purge?.dividend),
      // A new session starts a new continuous active-play wait. The earned achievement is kept.
      remindMeLaterWait: null,
    },
    challenges: {
      ...fresh.challenges,
      ...(saved.challenges ?? {}),
      completed: { ...(saved.challenges?.completed ?? {}) },
      run: { ...fresh.challenges.run, ...(saved.challenges?.run ?? {}) },
      bestSeconds: { ...(saved.challenges?.bestSeconds ?? {}) },
      pausedFactory: normalizePausedFactory(saved.challenges?.pausedFactory, saved.challenges?.active),
    },
    achievements: {
      earned: earnedAchievements,
      // Legacy saves lack `kernelsEarned`: seed it from the Kernel balance at load, before any spend can lower the bound.
      counters: {
        ...fresh.achievements.counters,
        ...(saved.achievements?.counters ?? {}),
        ...(legacyHibernate ? { longestSleepHours: Math.max(4, Number.isFinite(savedSleepHours) ? savedSleepHours : 0) } : {}),
        ...(saved.eons?.balance > (saved.achievements?.counters?.kernelsEarned ?? 0)
          ? { kernelsEarned: saved.eons.balance } : {}),
      },
    },
    daily: {
      runs: { ...(saved.daily?.runs ?? {}) },
      results: saved.daily && !saved.daily.rewarded
        ? Object.fromEntries(Object.entries(saved.daily.results ?? {}).map(([periodId, byFormat]) => {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(periodId) || !byFormat?.['10h']) return [periodId, byFormat]
          const { '10h': _legacyMonthly, ...rest } = byFormat
          return [periodId, rest]
        }))
        : { ...(saved.daily?.results ?? {}) },
      // Saves from before Trial rewards existed (no `rewarded` map) get no retroactive pay: old Daily/Weekly wins are marked paid.
      // (Date-keyed 10 h results from the pre-cadence era are dropped in `results` below, so they can't each pay a Checkpoint.)
      rewarded: saved.daily && !saved.daily.rewarded
        ? Object.fromEntries(Object.entries(saved.daily.results ?? {}).flatMap(([periodId, byFormat]) =>
          ['10m', '1h'].filter(formatId => byFormat?.[formatId]?.won).map(formatId => [`${periodId}|${formatId}`, true])))
        : { ...(saved.daily?.rewarded ?? {}) },
      rewardTiers: { ...(saved.daily?.rewardTiers ?? {}) },
      repairs: { ...(saved.daily?.repairs ?? {}) },
      checkpointReceipts: { ...(saved.daily?.checkpointReceipts ?? {}) },
      streak: saved.daily?.streak ?? 0,
      checkpoints: saved.daily?.checkpoints ?? 0,
      streakPaid: saved.daily?.streakPaid ?? 0,
      monthlySpeedWins: saved.daily?.monthlySpeedWins ?? 0,
      autoPause: normalizeTrialAutoPause(saved.daily?.autoPause),
    },
    hackathon: normalizeHackathonState(saved.hackathon),
    era: {
      ...fresh.era,
      ...(saved.era ?? {}),
      ...(saved.era?.resetTrends !== undefined ? { resetTrends: normalizeResetTrends(saved.era.resetTrends) } : {}),
    },
    eons: { ...fresh.eons, ...(saved.eons ?? {}) },
    hyperscalerCount: saved.hyperscalerCount ?? fresh.hyperscalerCount,
    eonsUpgrades: mergeEonsUpgrades(fresh.eonsUpgrades, saved.eonsUpgrades),
    autoPurgeSettings: { ...fresh.autoPurgeSettings, ...(saved.autoPurgeSettings ?? {}) },
    computeFlopsAutobuyers: mergeTierMap(fresh.computeFlopsAutobuyers, saved.computeFlopsAutobuyers),
    computeFlopsAutobuyersEnabled: mergeTierMap(fresh.computeFlopsAutobuyersEnabled, saved.computeFlopsAutobuyersEnabled),
    computeFlopsAutobuyerAttemptBudgets: mergeTierMap(
      fresh.computeFlopsAutobuyerAttemptBudgets,
      saved.computeFlopsAutobuyerAttemptBudgets,
    ),
    prestigeMuseum: {
      history: Array.isArray(saved.prestigeMuseum?.history) ? saved.prestigeMuseum.history : fresh.prestigeMuseum.history,
      pinnedIds: Array.isArray(saved.prestigeMuseum?.pinnedIds) ? saved.prestigeMuseum.pinnedIds : fresh.prestigeMuseum.pinnedIds,
    },
    intro: applyPendingComputeGrants({
      ...fresh.intro,
      ...savedIntroClean,
      ...snapSavedCapacity(savedIntroClean),
      // Old saves prefilled Balanced even without a selection, so only the
      // distinguishable legacy choices (Turbo and Eco) transfer.
      computeDefaultBoostType: Object.hasOwn(savedIntroClean, 'computeDefaultBoostType')
        ? (['burst', 'standard', 'sustain'].includes(savedIntroClean.computeDefaultBoostType) ? savedIntroClean.computeDefaultBoostType : null)
        : (['burst', 'sustain'].includes(legacyBoostType) ? legacyBoostType : null),
      // Old saves only carried bits, even above 1 KiB. Do not use that balance
      // to fund a Byte; only a carry from the currently active mode survives.
      bitsRemainder: snapCapacityBits(savedIntroClean.capacity ?? fresh.intro.capacity) < INTRO_DISK_UNLOCK_CAPACITY
        ? validCarry(savedIntroClean.bitsRemainder, 1) : 0,
      byteCreditRemainder: snapCapacityBits(savedIntroClean.capacity ?? fresh.intro.capacity) >= INTRO_DISK_UNLOCK_CAPACITY
        ? validCarry(savedIntroClean.byteCreditRemainder, BITS_PER_BYTE) : 0,
      // Only brand-new saves start at the slow Bitrate gain; any save written before the field existed keeps full pace.
      bitrateGainLevel: savedIntroClean.bitrateGainLevel ?? BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS.length,
      foundrySpeedPracticeScope: Number.isInteger(savedIntroClean.foundrySpeedPracticeScope) &&
        savedIntroClean.foundrySpeedPracticeScope >= 0 && savedIntroClean.foundrySpeedPracticeScope <= 10
        ? savedIntroClean.foundrySpeedPracticeScope : null,
      dataLakes,
    }, pendingComputeGrants),
    computeFlops: {
      pageUnlocked: Boolean(saved.computeFlops?.pageUnlocked)
        || Math.max(0, Number(saved.purge?.points) || 0) >= COMPUTE_FLOPS_REVEAL_PP,
      owned: { ...fresh.computeFlops.owned, ...(saved.computeFlops?.owned ?? {}) },
      cumulativeBoost: { ...fresh.computeFlops.cumulativeBoost, ...(saved.computeFlops?.cumulativeBoost ?? {}) },
    },
  }))))
  return mergeGuides(applyPurgeDividendMilestone(merged), saved.guides, saved.guides?.catalog === GUIDE_CATALOG ? undefined : readLegacyDeviceSeenGuides())
}

// Stamps a separate "last save" timestamp on every save (its own key, like the timestamp isn't
// part of the game-state shape itself) — read back by loadLastSaveTimestamp on the next load to
// figure out how long the game was closed for, to drive offline progress. Always targets the
// currently active save slot (slot 0 uses the legacy key names).
export const saveGameState = (state, slotId = getActiveSlotId()) => {
  try {
    localStorage.setItem(slotStateKey(slotId), JSON.stringify({
      saveSchemaVersion: SAVE_SCHEMA_VERSION,
      ...state,
    }))
    localStorage.setItem(slotTimestampKey(slotId), String(Date.now()))
  } catch {
    // Silently ignore (storage quota exceeded, private-browsing restrictions, etc.)
  }
}

// Sandboxes use the same migration and normalization pipeline as numbered player saves.
export const restoreStoredState = jsonText => {
  const { sandboxId: _sandboxId, ...payload } = safeJsonParse(jsonText)
  const result = adaptSaveForLoad(payload)
  return result.ok ? mergeState(result.payload) : null
}

// Use the on-disk bytes for iCloud's version comparison. Loading the game
// migrates or fills defaults, which is not activity on this device.
export const readStoredICloudProgress = slotId => {
  if (isDevModeActive() || getActiveSlotId() !== slotId) return null
  try {
    return localStorage.getItem(slotStateKey(slotId))
  } catch {
    return null
  }
}

// Canonical migration must distinguish unavailable/malformed storage from a
// genuinely empty regular slot. Never route through the Dev flag or a Sandbox
// session: those experiments stay intact and cannot become player progress.
export const readOnlineLegacyMeta = () => {
  const raw = localStorage.getItem(SAVES_META_KEY)
  if (raw === null) return buildDefaultMeta()
  const parsed = safeJsonParse(raw)
  if (!isPlainObject(parsed)) throw new Error('invalid_legacy_meta')
  const meta = coerceMeta(parsed)
  if (parsed.activeSlotId != null && String(parsed.activeSlotId) !== meta.activeSlotId) throw new Error('invalid_legacy_slot')
  return meta
}

export const readOnlineLegacyProgress = (slotId, { allowInactiveFreeSlot = false } = {}) => {
  const meta = readOnlineLegacyMeta()
  if (!/^[0-2]$/.test(slotId) || (meta.activeSlotId !== slotId &&
      !(allowInactiveFreeSlot && slotId === '0'))) throw new Error('save_changed')
  // An explicit canonical free-slot migration may inspect numbered Game 1
  // even while legacy metadata points elsewhere. Never change that pointer.
  return localStorage.getItem(slotStateKey(slotId))
}

export const loadGameState = storage => {
  try {
    const parsed = readActiveSavePayload(storage)
    if (!parsed) return null
    const result = adaptSaveForLoad(parsed)
    if (!result.ok) return null
    return mergeState(result.payload)
  } catch {
    return null
  }
}

// Milliseconds since epoch as of the most recent saveGameState call for the active slot, or
// null if there's no record of one (never saved, or an older save predating this feature). Used
// to compute how long the game was closed for offline progress; a missing/invalid value means
// "unknown", not "just now" — callers should skip offline progress rather than guess.
// Separate device-local marker from the production save clock: background ticks
// can keep saving without ending a continuous absence.
const slotSleepBeganKey = slotId => `${slotTimestampKey(slotId)}_sleep_began`

export const noteSleepBegan = (nowMs, slotId = getActiveSlotId()) => {
  try {
    const key = slotSleepBeganKey(slotId)
    const existing = Number(localStorage.getItem(key))
    if (existing > 0 && existing <= nowMs) return
    localStorage.setItem(key, String(nowMs))
  } catch { /* the currently open game also keeps a memory-only fallback */ }
}

export const takeSleepBegan = (slotId = getActiveSlotId()) => {
  try {
    const key = slotSleepBeganKey(slotId)
    const start = Number(localStorage.getItem(key))
    localStorage.removeItem(key)
    return Number.isFinite(start) && start > 0 ? start : null
  } catch { return null }
}

export const loadLastSaveTimestamp = () => {
  const slotId = getActiveSlotId()
  try {
    const raw = localStorage.getItem(slotTimestampKey(slotId))
    if (!raw) return null
    const parsed = Number(raw)
    return Number.isFinite(parsed) ? parsed : null
  } catch {
    return null
  }
}

/**
 * Clears only the active save slot's state + timestamp (not other slots or the unlock
 * entitlement). Routes to clearDevGameState while Dev Mode is active rather than
 * clearSaveSlot(getActiveSlotId()) — getActiveSlotId returns 'dev' in that case, and
 * clearSaveSlot now explicitly refuses to run at all while Dev Mode is active (see above), so
 * this branch is required for resetGame() to actually wipe the dev save it's showing, not
 * silently no-op.
 */
export const clearGameState = () => {
  if (isDevModeActive()) {
    clearDevGameState()
    return
  }
  return clearSaveSlot(getActiveSlotId())
}

/**
 * Wipes the dev save back to empty (the next loadGameState() call while Dev Mode is active then
 * falls through to a fresh createInitialGameState()). Bypasses clearSaveSlot's unlockedSlotCount
 * check — DEV_SLOT_ID is never one of the numbered player slots it validates against.
 */
export const clearDevGameState = () => {
  if (!isDevModeActive()) return { ok: false, reason: 'dev_mode_inactive' }
  removeSlotStorage(DEV_SLOT_ID)
  return { ok: true }
}


// Recursive deep merge of `parsed` onto `base`, at any depth: an object-valued field (resources,
// prestige, intro, intro.dataLakes, intro.dataLakes['1'], ...) is merged key-by-key rather than
// replaced wholesale, so a caller specifying only `{ resources: { base: 1e50 } }` doesn't silently
// drop `resources.bytes` (or, more importantly, an entirely untouched top-level field like
// `intro`) out of the written payload — and, at any deeper level, editing one nested container
// (e.g. `intro.dataLakes.1`) doesn't wipe its untouched siblings (`intro.dataLakes.2`, `.3`, …)
// back to fresh defaults. An earlier one-level-deep version of this function got exactly that
// deeper case wrong — confirmed by adversarial review reproducing real data loss when seeding one
// Data Lake tier via the raw JSON editor silently reset every other tier's deposits/purchased
// counts to 0, since mergeState (see below) then read those now-absent keys as "never set" and
// filled them from createInitialGameState() rather than the prior dev-save state. Recursing fixes
// this at every depth the state shape happens to have, with no hardcoded knowledge of how deep
// `intro.dataLakes` or any other nested field actually goes. This also keeps every write shaped
// like a real save (every top-level field present), which matters beyond tidiness:
// getSaveIncompatibilityReason (save-migration/detectLegacy.js) treats a payload with tier-map
// data but no `intro` field at all as a legacy save missing a migration step ('missing_intro') and
// refuses it outright — a bare `{ resources: {...} }` written as-is would trip that exact check
// and always fail. Array-valued fields (prestigeMuseum.history, .pinnedIds) are still replaced
// wholesale, not merged element-by-element — isPlainObject excludes arrays from the merge branch,
// same as before.
const mergeStateForDevWrite = (base, parsed) =>
  Object.keys(parsed).reduce((acc, key) => {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') return acc
    const parsedValue = parsed[key]
    const baseValue = base[key]
    acc[key] = isPlainObject(parsedValue) && isPlainObject(baseValue)
      ? mergeStateForDevWrite(baseValue, parsedValue)
      : parsedValue
    return acc
  }, { ...base })

/**
 * Seeds the dev save from a JSON string (see pages/DevModePage's raw state editor). `currentState`
 * is the live dev-save state the editor was populated from (typically pre-filled with its full
 * JSON, but a caller only needs to provide the fields they're changing, e.g.
 * `{ "resources": { "base": 1e50 } }` — see mergeStateForDevWrite above for why the write is
 * merged onto currentState rather than the parsed object alone). The merged payload is then
 * re-read through the exact same adaptSaveForCurrentSchema + mergeState pipeline a real save load
 * uses, so any field still missing after that merge is filled in from createInitialGameState() the
 * same way an old/partial player save would be. Only ever touches the dev slot: refuses to run
 * unless Dev Mode is currently active, so a stray call can never overwrite a real player's save.
 */
export const parseDevGameStateJson = (jsonText, currentState) => {
  let parsed
  try {
    parsed = safeJsonParse(jsonText)
  } catch {
    return { ok: false, reason: 'invalid_json' }
  }
  if (!isPlainObject(parsed)) {
    return { ok: false, reason: 'invalid_json' }
  }
  const merged = isPlainObject(currentState) ? mergeStateForDevWrite(currentState, parsed) : parsed
  // Stamped the same way saveGameState stamps every real write — without this, the payload sits
  // unstamped until the next ordinary tick's save effect re-saves it (harmless in practice, since
  // adaptSaveForCurrentSchema treats an unstamped-but-current-shaped payload as pass-through
  // rather than legacy, but stamping here keeps every dev-slot write consistent with every other
  // save write rather than relying on that fallback).
  const toWrite = { ...merged, saveSchemaVersion: SAVE_SCHEMA_VERSION }
  return { ok: true, state: toWrite }
}

export const applyDevGameStateJson = (jsonText, currentState) => {
  if (!isDevModeActive()) return { ok: false, reason: 'dev_mode_inactive' }
  const parsed = parseDevGameStateJson(jsonText, currentState)
  if (!parsed.ok) return parsed
  try {
    localStorage.setItem(DEV_STATE_KEY, JSON.stringify(parsed.state))
  } catch {
    return { ok: false, reason: 'storage_error' }
  }
  const loaded = loadGameState()
  if (!loaded) return { ok: false, reason: 'invalid_state' }
  return { ok: true, state: loaded }
}

/** Serializes a live game state exactly as saveGameState writes it — the cloud-save upload payload. */
export const serializeSaveForExport = state => JSON.stringify({ saveSchemaVersion: SAVE_SCHEMA_VERSION, ...state })

/**
 * Replaces the active slot's save with an exported payload (a cloud-save download). The payload goes
 * through the same adaptSaveForLoad (save-migration, unless Dev Mode / the dev build) + mergeState
 * pipeline as an ordinary load, so an older or partial save is upgraded or refused exactly like one
 * read from localStorage. Outside the exempt modes it must also look like a save at all (see looksLikeSave), so pasting the wrong JSON is refused instead of silently overwriting the slot.
 */
// Partial saves are fine (mergeState fills the rest), but the payload must share at least one
// top-level field with a real game state, and `resources`/`resources.base` must be well-formed.
const looksLikeSave = payload => {
  if (!Object.keys(payload).some(key => Object.hasOwn(createInitialGameState(), key))) return false
  if (payload.resources !== undefined && !isPlainObject(payload.resources)) return false
  const base = payload.resources?.base
  return base === undefined || Number.isFinite(base)
}

// Shared validation only. Callers choose which storage destination, if any, to write.
export const parseImportedGame = (jsonText, { devBuild = isBackwardCompatExempt() } = {}) => {
  let parsed
  try {
    parsed = safeJsonParse(jsonText)
  } catch {
    return { ok: false, reason: 'invalid_json' }
  }
  if (!isPlainObject(parsed) || Object.hasOwn(parsed, 'sandboxId')) return { ok: false, reason: 'invalid_json' }
  const adapted = adaptSaveForLoad(parsed, devBuild)
  if (!adapted.ok) return { ok: false, reason: 'incompatible_save' }
  if (!devBuild && !looksLikeSave(adapted.payload)) return { ok: false, reason: 'invalid_state' }
  return { ok: true, state: mergeState(adapted.payload) }
}

export const importSaveJson = jsonText => {
  const result = parseImportedGame(jsonText)
  if (result.ok) {
    const slotId = getActiveSlotId()
    if (slotId !== DEV_SLOT_ID && !prepareICloudForLocalReplacement(slotId)) return { ok: false, reason: 'storage_error' }
    saveGameState(result.state)
  }
  return result
}

// iCloud must not claim success until the imported slot and its offline-clock
// marker are committed. Do not change the legacy/Firebase import contract.
export const loadICloudPriorSave = slotId => {
  try {
    const data = JSON.parse(localStorage.getItem(iCloudPriorKey(slotId)))
    return typeof data?.payload === 'string' && typeof data?.savedAt === 'string' ? data : null
  } catch {
    return null
  }
}

export const importICloudSaveJson = (jsonText, slotId, restoredTimestamp = null, priorPayload = null) => {
  if (slotId === DEV_SLOT_ID || getActiveSlotId() !== slotId) return { ok: false, reason: 'save_changed' }
  const result = parseImportedGame(jsonText)
  if (!result.ok) return result

  const updates = []
  try {
    // Write the smaller timestamp first, so if the full save is rejected by
    // quota the previous large save is still intact. Web Storage setItem is
    // atomic on failure; rewind any earlier writes if any check fails.
    const now = Date.now()
    // For startup sync only, catch up from the CloudKit server's save date on
    // the accepted branch, not this device’s old clock or its app launch.
    const timestamp = Number.isFinite(restoredTimestamp) && restoredTimestamp > 0
      ? Math.min(restoredTimestamp, now) : now
    const entries = [
      ...(priorPayload === null ? [] : [[iCloudPriorKey(slotId), JSON.stringify({
        payload: priorPayload, savedAt: new Date(now).toISOString(),
      })]]),
      [slotTimestampKey(slotId), String(timestamp)],
      [slotStateKey(slotId), serializeSaveForExport(result.state)],
    ].map(([key, value]) => [key, value, localStorage.getItem(key)])
    for (const [key, value, previous] of entries) {
      localStorage.setItem(key, value)
      updates.push([key, previous])
      if (localStorage.getItem(key) !== value) throw new Error('iCloud restore write did not persist')
    }
    return result
  } catch {
    for (const [key, previous] of updates.reverse()) {
      try {
        if (previous === null) localStorage.removeItem(key)
        else localStorage.setItem(key, previous)
      } catch {
        // If storage itself becomes unavailable no rollback can be promised.
        // The caller still keeps the current live progress and reports failure.
      }
    }
    return { ok: false, reason: 'storage_error' }
  }
}

/** Buy max mode preference (see isBuyMaxUnlocked in engine.js) — a per-device UI preference like
 * the theme below, separate from game save data; survives reset/clearGameState. */
export const BUY_MAX_PREFERENCE_KEY = 'tens_buy_max_mode'

export const loadBuyMaxPreference = () => {
  try {
    return localStorage.getItem(BUY_MAX_PREFERENCE_KEY) === 'true'
  } catch {
    return false
  }
}

export const saveBuyMaxPreference = enabled => {
  try {
    localStorage.setItem(BUY_MAX_PREFERENCE_KEY, enabled ? 'true' : 'false')
  } catch {
    // Silently ignore (quota / private browsing)
  }
}

/** Buy unit mode preference — a per-device UI preference: false (default) = "Bytes" (code `level`; a manual Factory Buy fills up to the
 * level boundary), true = "Bits" (one unit per click). Survives reset/clearGameState like Buy max. */
export const BUY_UNIT_PREFERENCE_KEY = 'tens_buy_unit_mode'

export const loadBuyUnitPreference = () => {
  try {
    return localStorage.getItem(BUY_UNIT_PREFERENCE_KEY) === 'true'
  } catch {
    return false
  }
}

export const saveBuyUnitPreference = enabled => {
  try {
    localStorage.setItem(BUY_UNIT_PREFERENCE_KEY, enabled ? 'true' : 'false')
  } catch {
    // Silently ignore (quota / private browsing)
  }
}

/** UI theme preference — separate from game save data; survives reset/clearGameState. */
export const THEME_PREFERENCE_KEY = 'tens_theme_preference'

export const loadThemePreference = () => {
  try {
    const raw = localStorage.getItem(THEME_PREFERENCE_KEY)
    if (raw === 'dark' || raw === 'light' || raw === 'system') return raw
    return 'system'
  } catch {
    return 'system'
  }
}

/** Visual theme style (Tens default = original colours with game chrome; Classic = the original flat look; see theme/tokens.js). UI-only, like the preference above. */
export const THEME_STYLE_KEY = 'tens_theme_style'
export const THEME_STYLE_VALUES = ['tens', 'tenspop', 'tensneon', 'tensretro', 'highcontrast', 'classic', 'arcade', 'forge', 'circuit', 'beige', 'bios', 'amber', 'blueprint', 'silicon', 'rpg', 'scifi', 'fantasy', 'voxel', 'candy', 'sherbet', 'mintchip', 'jelly', 'lagoon', 'lemonade']

export const loadThemeStyle = () => {
  try {
    const raw = localStorage.getItem(THEME_STYLE_KEY)
    return THEME_STYLE_VALUES.includes(raw) ? raw : 'tens'
  } catch {
    return 'tens'
  }
}

export const saveThemeStyle = style => {
  try {
    if (THEME_STYLE_VALUES.includes(style)) localStorage.setItem(THEME_STYLE_KEY, style)
  } catch {
    // Silently ignore (quota / private browsing)
  }
}

export const saveThemePreference = mode => {
  try {
    if (mode === 'dark' || mode === 'light' || mode === 'system') {
      localStorage.setItem(THEME_PREFERENCE_KEY, mode)
    }
  } catch {
    // Silently ignore (quota / private browsing)
  }
}
