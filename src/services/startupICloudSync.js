import { getActiveSlotId, importICloudSaveJson, isDevModeActive, loadGameState, parseImportedGame, SAVE_SCHEMA_VERSION, serializeSaveForExport } from 'game/storage'
import { readSandboxSession } from 'game/sandboxStorage'
import { loadICloudSyncCheckpoint, saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { isICloudBackupPlatform, loadICloudBackup } from 'services/iCloudBackup'
import { hashICloudProgress, planICloudSync } from 'services/reconcileICloudSync'

export const STARTUP_ICLOUD_WAIT_MS = 2500

const availableLocal = () => !isDevModeActive() && !readSandboxSession()

export const startupICloudCandidate = () => {
  if (!isICloudBackupPlatform() || !availableLocal()) return null
  const slotId = getActiveSlotId()
  const checkpoint = loadICloudSyncCheckpoint(slotId)
  if (!checkpoint || checkpoint.base.paused) return null
  return { slotId, checkpoint }
}

// No upload on the startup gate. The engine has not read/simulated local
// progress yet. Its default path still handles normal offline production
// from the accepted snapshot's time, or the untouched local save on timeout.
export const syncBeforeSimulation = async ({
  backend, slotId, checkpoint, canApply, read, commit, persist, fingerprint = hashICloudProgress,
  schemaVersion = SAVE_SCHEMA_VERSION, normalize = parseImportedGame,
}) => {
  if (!backend || !canApply()) return 'canceled'
  const local = read()
  if (local == null) return 'missing_local'
  const localHash = await fingerprint(local, backend)
  if (!canApply() || read() !== local) return 'canceled'
  const cloud = await backend.inspect({ slotId })
  if (!canApply() || read() !== local) return 'canceled'
  const plan = planICloudSync({ base: checkpoint.base, remote: cloud, localHash, schemaVersion })
  if (plan !== 'download') return plan
  const downloaded = await backend.restore({ slotId, accountToken: cloud.accountToken, version: cloud.version })
  if (!canApply() || read() !== local) return 'canceled'
  if (typeof downloaded?.payload !== 'string') return 'invalid_backup'
  const normalized = normalize(downloaded.payload)
  if (!normalized.ok) return normalized.reason ?? 'invalid_backup'

  // Compute the post-import fingerprint before committing, while timeout
  // can still cancel without any local data changes.
  const nextHash = await fingerprint(serializeSaveForExport(normalized.state), backend)
  if (!canApply() || read() !== local) return 'canceled'
  const confirmed = await backend.inspect({ slotId })
  if (!canApply() || read() !== local) return 'canceled'
  if (confirmed.accountToken !== cloud.accountToken) return 'account_changed'
  if (confirmed.version !== cloud.version) return 'backup_changed'
  const result = commit(downloaded.payload, Date.parse(confirmed.savedAt))
  if (!result.ok) return result.reason
  return persist({
    accountToken: cloud.accountToken, version: cloud.version, localHash: nextHash,
  }) ? 'downloaded' : 'storage_error'
}

export const prepareStartupICloudSync = async ({ slotId, checkpoint }, live) => {
  const canApply = () => live() && availableLocal() && getActiveSlotId() === slotId &&
    loadICloudSyncCheckpoint(slotId)?.raw === checkpoint.raw
  if (!canApply()) return 'canceled'
  const backend = await loadICloudBackup()
  return syncBeforeSimulation({
    backend, slotId, checkpoint, canApply,
    read: () => {
      const state = loadGameState()
      return state ? serializeSaveForExport(state) : null
    },
    commit: (payload, savedAt) => importICloudSaveJson(payload, slotId, savedAt),
    persist: base => saveICloudSyncCheckpoint(slotId, base, checkpoint.raw),
  })
}
