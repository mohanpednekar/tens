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
import { createOnlineSaveClient } from './onlineSaveClient.js'
import { createOnlineOperationJournal, createOnlineSaveSession } from './onlineSaveSession.js'

const fail = code => { throw new OnlineSaveError(code) }
const ensurePlayerSlot = slotId => {
  try { if (readOnlineLegacyMeta().activeSlotId !== slotId) fail('save_changed') }
  catch (error) { fail(error?.code ?? 'migration_unavailable') }
}

const normalizedMigration = (payload, buyUnitMode = false) => {
  const result = parseImportedGame(payload, { devBuild: false })
  if (!result.ok) fail(result.reason ?? 'invalid_online_save')
  return { progress: serializeSaveForExport(result.state), buyUnitMode }
}

const bindingKey = slotId => `tens_legacy_online_binding_v1:${slotId}`
const bindingFor = scope => JSON.stringify([scope.accountToken, scope.playerToken])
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
  ensurePlayerSlot(slotId)
  requireLegacyBinding(scope, slotId)
  if (!backend.deviceList || !backend.deviceRead) fail('migration_unavailable')
  const list = await backend.deviceList({ slotId })
  ensurePlayerSlot(slotId)
  if (list?.accountToken !== scope.accountToken || !Array.isArray(list.entries)) fail('account_changed')
  const local = readOnlineLegacyProgress(slotId)
  const prior = readDeviceBackupPreference(slotId)
  const candidates = []
  // An unbound old local save requires one-time explicit selection. A known
  // different-account save is never silently imported into the new Apple scope.
  if (local !== null && (!prior?.accountToken || prior.accountToken === scope.accountToken)) {
    candidates.push({
      id: 'existing-device-progress', label: 'Progress on this device', detail: 'Existing local progress',
      load: async () => {
        ensurePlayerSlot(slotId)
        if (readOnlineLegacyProgress(slotId) !== local) fail('save_changed')
        const selected = normalizedMigration(local, loadBuyUnitPreference())
        const migrationProof = await claimSelectedSource(backend, scope, slotId, 'local', local)
        requireLegacyBinding(scope, slotId, { bind: true })
        ensurePlayerSlot(slotId)
        if (readOnlineLegacyProgress(slotId) !== local) fail('save_changed')
        return { ...selected, migrationProof }
      },
    })
  }
  for (const source of list.entries) {
    if (typeof source?.id !== 'string' || typeof source.version !== 'string') fail('invalid_backup')
    candidates.push({
      id: `legacy:${source.id}`, label: source.name || 'Previous progress',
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
    return { fresh: { progress: serializeSaveForExport(createInitialGameState()), buyUnitMode: false }, candidates: [] }
  }
  return { fresh: null, candidates }
}

// Call before any ordinary game initialization. Re-authentication uses native
// GameKit's own system sheet only when necessary. No web or Android fallback,
// nor mutating device backup after authoritative mode is selected.
export const connectNativeOnlineSave = async ({ namespace }) => {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'ios') fail('not_configured')
  let legacyMeta
  try { legacyMeta = readOnlineLegacyMeta() } catch { fail('migration_unavailable') }
  const slotId = legacyMeta.activeSlotId
  ensurePlayerSlot(slotId)
  if (!await authenticateOnlinePlayer()) fail('no_account')
  ensurePlayerSlot(slotId)
  const backend = await loadICloudBackup()
  ensurePlayerSlot(slotId)
  const client = createOnlineSaveClient({ backend, slotId, schemaVersion: SAVE_SCHEMA_VERSION })
  const journal = createOnlineOperationJournal({ storage: localStorage, namespace, slotId })
  const session = createOnlineSaveSession({ client, journal, simulateOffline: simulateOnlineOfflineClaim })
  const account = createOnlineAccountAuthority({
    backend, storage: localStorage, namespace, schemaVersion: SAVE_SCHEMA_VERSION,
    initialSlots: legacyMeta.slots, getGameScope: () => session.scope(),
  })
  return {
    session, account,
    inspectMigration: scope => inspectOnlineMigration({ backend, scope, slotId }),
  }
}
