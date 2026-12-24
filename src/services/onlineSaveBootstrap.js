import { Capacitor } from '@capacitor/core'
import { createInitialGameState } from 'game/engine'
import { simulateOnlineOfflineClaim } from 'game/onlineOfflineClaim'
import { readDeviceBackupPreference } from 'game/iCloudDeviceBackupState'
import { getActiveSlotId, isDevModeActive, loadBuyUnitPreference, parseImportedGame,
  readOnlineLegacyProgress, SAVE_SCHEMA_VERSION, serializeSaveForExport } from 'game/storage'
import { readSandboxSession } from 'game/sandboxStorage'
import { authenticateOnlinePlayer } from 'services/gameServices'
import { loadICloudBackup } from 'services/iCloudBackup'
import { OnlineSaveError } from './onlineSaveProtocol.js'
import { createOnlineSaveClient } from './onlineSaveClient.js'
import { createOnlineOperationJournal, createOnlineSaveSession } from './onlineSaveSession.js'

const fail = code => { throw new OnlineSaveError(code) }
const ensurePlayerSlot = slotId => {
  if (isDevModeActive() || readSandboxSession() || getActiveSlotId() !== slotId) fail('save_changed')
}

const normalizedMigration = (payload, buyUnitMode = false) => {
  const result = parseImportedGame(payload)
  if (!result.ok) fail(result.reason ?? 'invalid_online_save')
  return { progress: serializeSaveForExport(result.state), buyUnitMode }
}

// Existing backup records are read-only, listed only after a verified missing
// canonical record. One-time migration is not an opt-in to online sync; the
// native account is already authenticated and canonical writes are mandatory.
export const inspectOnlineMigration = async ({ backend, scope, slotId }) => {
  ensurePlayerSlot(slotId)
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
        return normalizedMigration(local, loadBuyUnitPreference())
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
        return normalizedMigration(reply.payload)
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
  const slotId = getActiveSlotId()
  ensurePlayerSlot(slotId)
  if (!await authenticateOnlinePlayer()) fail('no_account')
  ensurePlayerSlot(slotId)
  const backend = await loadICloudBackup()
  ensurePlayerSlot(slotId)
  const client = createOnlineSaveClient({ backend, slotId, schemaVersion: SAVE_SCHEMA_VERSION })
  const journal = createOnlineOperationJournal({ storage: localStorage, namespace, slotId })
  return {
    session: createOnlineSaveSession({ client, journal, simulateOffline: simulateOnlineOfflineClaim }),
    inspectMigration: scope => inspectOnlineMigration({ backend, scope, slotId }),
  }
}
