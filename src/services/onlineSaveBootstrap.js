import { Capacitor } from '@capacitor/core'
import { createInitialGameState } from 'game/engine'
import { simulateOnlineOfflineClaim } from 'game/onlineOfflineClaim'
import { readDeviceBackupPreference } from 'game/iCloudDeviceBackupState'
import { loadBuyUnitPreference, parseImportedGame,
  readOnlineLegacyMeta, readOnlineLegacyProgress, SAVE_SCHEMA_VERSION, serializeSaveForExport } from 'game/storage'
import { authenticateOnlinePlayer } from 'services/gameServices'
import { loadICloudBackup } from 'services/iCloudBackup'
import { isOnlineMigrationProof, OnlineSaveError } from './onlineSaveProtocol.js'
import { createOnlineAccountAuthority } from './onlineAccountAuthority.js'
import { ONLINE_NATIVE_FREE_SLOT } from './onlineAccountModel.js'
import { createOnlineSaveClient } from './onlineSaveClient.js'
import { createOnlineOperationJournal, createOnlineSaveSession } from './onlineSaveSession.js'

const fail = code => { throw new OnlineSaveError(code) }
const ensurePlayerSlot = slotId => {
  if (slotId !== ONLINE_NATIVE_FREE_SLOT) fail('online_slot_locked')
  try { return readOnlineLegacyMeta() }
  catch (error) { fail(error?.code ?? 'migration_unavailable') }
}

const normalizedMigration = (payload, buyUnitMode = false) => {
  const result = parseImportedGame(payload, { devBuild: false })
  if (!result.ok) fail(result.reason ?? 'invalid_online_save')
  return { progress: serializeSaveForExport(result.state), buyUnitMode }
}

const bindingKey = slotId => `tens_legacy_online_binding_v1:${slotId}`
const bindingFor = scope => JSON.stringify([scope.accountToken, scope.playerToken])
// A local label is private metadata too. Snapshot it only after the player
// explicitly selects that local legacy save; a remote backup selection is
// not permission to import the installation's unrelated local labels.
const labelKey = slotId => `tens_legacy_online_labels_v1:${slotId}`
const selectedSlotLabel = (slots, slotId) => slots.filter(slot =>
  slot && slot.id === slotId && typeof slot.name === 'string')
const rememberLocalLabels = (scope, slotId, slots) => {
  const value = JSON.stringify({ identity: bindingFor(scope), slots: selectedSlotLabel(slots, slotId) })
  localStorage.setItem(labelKey(slotId), value)
  if (localStorage.getItem(labelKey(slotId)) !== value) fail('storage_error')
}
const scopedLocalLabels = (scope, slotId) => {
  try {
    const identity = bindingFor(scope)
    if (localStorage.getItem(bindingKey(slotId)) !== identity) return []
    const snapshot = JSON.parse(localStorage.getItem(labelKey(slotId)))
    return snapshot?.identity === identity && Array.isArray(snapshot.slots)
      ? selectedSlotLabel(snapshot.slots, slotId)
      : []
  } catch { return [] }
}

const requireLegacyBinding = (scope, slotId, { bind = false } = {}) => {
  const key = bindingKey(slotId)
  try {
    const existing = localStorage.getItem(key)
    const identity = bindingFor(scope)
    if (existing !== null && existing !== identity) fail('account_changed')
    if (bind && existing === null) {
      localStorage.setItem(key, identity)
      if (localStorage.getItem(key) !== identity) fail('storage_error')
    }
  } catch (error) { fail(error?.code ?? 'storage_error') }
}

const claimSelectedSource = async (backend, scope, slotId, sourceId, rawPayload, sourceVersion) => {
  if (!backend.claimOnlineMigration) fail('migration_unavailable')
  const proof = await backend.claimOnlineMigration({
    slotId, accountToken: scope.accountToken, playerToken: scope.playerToken,
    sourceId, rawPayload, ...(sourceVersion === undefined ? {} : { sourceVersion }),
  })
  if (!isOnlineMigrationProof(proof) || proof.sourceId !== (sourceId === 'local' ? scope.writer : sourceId)) fail('invalid_backup')
  return { sourceId: proof.sourceId, fingerprint: proof.fingerprint }
}

// Existing backup records are read-only, listed only after a verified missing
// canonical record. One-time migration is not an opt-in to online sync; the
// native account is already authenticated and canonical writes are mandatory.
export const inspectOnlineMigration = async ({ backend, scope, slotId }) => {
  const legacyMeta = ensurePlayerSlot(slotId)
  const inactiveFreeSlot = legacyMeta.activeSlotId !== slotId
  const readFree = () => readOnlineLegacyProgress(slotId, { allowInactiveFreeSlot: true })
  requireLegacyBinding(scope, slotId)
  if (!backend.deviceList || !backend.deviceRead) fail('migration_unavailable')
  const list = await backend.deviceList({ slotId })
  ensurePlayerSlot(slotId)
  if (list?.accountToken !== scope.accountToken || !Array.isArray(list.entries)) fail('account_changed')
  const local = readFree()
  const prior = readDeviceBackupPreference(slotId)
  const candidates = []
  // An unbound old local save requires one-time explicit selection. A known
  // different-account save is never silently imported into the new Apple scope.
  if (local !== null && (!prior?.accountToken || prior.accountToken === scope.accountToken)) {
    candidates.push({
      id: 'existing-device-progress', label: inactiveFreeSlot ? 'Game 1 · Progress on this device' : 'Progress on this device', detail: inactiveFreeSlot ? 'Other saved games remain untouched' : 'Existing local progress',
      load: async () => {
        ensurePlayerSlot(slotId)
        if (readFree() !== local) fail('save_changed')
        const selected = normalizedMigration(local, loadBuyUnitPreference())
        const migrationProof = await claimSelectedSource(backend, scope, slotId, 'local', local)
        requireLegacyBinding(scope, slotId, { bind: true })
        ensurePlayerSlot(slotId)
        if (readFree() !== local) fail('save_changed')
        rememberLocalLabels(scope, slotId, legacyMeta.slots)
        return { ...selected, migrationProof }
      },
    })
  }
  for (const source of list.entries) {
    if (typeof source?.id !== 'string' || typeof source.version !== 'string') fail('invalid_backup')
    candidates.push({
      id: `legacy:${source.id}`, label: inactiveFreeSlot ? `Game 1 · ${source.name || 'Previous progress'}` : source.name || 'Previous progress',
      detail: source.savedAt || 'Earlier save',
      load: async () => {
        ensurePlayerSlot(slotId)
        const reply = await backend.deviceRead({ slotId, accountToken: scope.accountToken, sourceId: source.id, version: source.version })
        ensurePlayerSlot(slotId)
        if (typeof reply?.payload !== 'string') fail('invalid_backup')
        const selected = normalizedMigration(reply.payload)
        const migrationProof = await claimSelectedSource(backend, scope, slotId, source.id, reply.payload, source.version)
        requireLegacyBinding(scope, slotId, { bind: true })
        ensurePlayerSlot(slotId)
        return { ...selected, migrationProof }
      },
    })
  }
  // A locally cached save known to belong to another account cannot safely
  // be attached to this identity or silently discarded by migration.
  if (local !== null && prior?.accountToken && prior.accountToken !== scope.accountToken && candidates.length === 0) fail('account_changed')
  if (candidates.length === 0) {
    const fresh = { progress: serializeSaveForExport(createInitialGameState()), buyUnitMode: false }
    if (inactiveFreeSlot) {
      // Do not silently replace the impression of playing another old slot
      // with an empty Game 1. Acknowledged canonical progress on later boots
      // bypasses this first-create selection; the old pointer stays untouched.
      return { fresh: null, candidates: [{
        id: 'new-game-one', label: 'Start Game 1', detail: 'Other saved games remain untouched',
        load: async () => {
          ensurePlayerSlot(slotId)
          requireLegacyBinding(scope, slotId)
          const checked = await backend.deviceList({ slotId })
          if (checked?.accountToken !== scope.accountToken || !Array.isArray(checked.entries)) fail('account_changed')
          if (checked.entries.length || readFree() !== null) fail('save_changed')
          return fresh
        },
      }] }
    }
    return { fresh, candidates: [] }
  }
  return { fresh: null, candidates }
}

// Call before any ordinary game initialization. Re-authentication uses native
// GameKit's own system sheet only when necessary. No web or Android fallback,
// nor mutating device backup after authoritative mode is selected.
export const connectNativeOnlineSave = async ({ namespace }) => {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'ios') fail('not_configured')
  // Authenticate and read the canonical free slot regardless of local
  // legacy metadata health. Only verified remote absence can require a
  // legacy inspection; a corrupted old pointer cannot block an existing
  // confirmed online record or authorize an additional slot.
  const slotId = ONLINE_NATIVE_FREE_SLOT
  if (!await authenticateOnlinePlayer()) fail('no_account')
  const backend = await loadICloudBackup()
  const client = createOnlineSaveClient({ backend, slotId, schemaVersion: SAVE_SCHEMA_VERSION })
  const journal = createOnlineOperationJournal({ storage: localStorage, namespace, slotId })
  const session = createOnlineSaveSession({ client, journal, simulateOffline: simulateOnlineOfflineClaim })
  const account = createOnlineAccountAuthority({
    backend, storage: localStorage, namespace, schemaVersion: SAVE_SCHEMA_VERSION,
    getInitialSlots: scope => scopedLocalLabels(scope, slotId), getGameScope: () => session.scope(),
  })
  return {
    session, account,
    inspectMigration: scope => inspectOnlineMigration({ backend, scope, slotId }),
  }
}
