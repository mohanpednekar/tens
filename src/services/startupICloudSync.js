import { getActiveSlotId, importICloudSaveJson, isDevModeActive, loadGameState, parseImportedGame, readStoredICloudProgress, SAVE_SCHEMA_VERSION, serializeSaveForExport } from 'game/storage'
import { readSandboxSession } from 'game/sandboxStorage'
import { getReconciliationGeneration, loadICloudSyncCheckpoint, reconciliationStamp, saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { isICloudBackupPlatform, loadICloudBackup } from 'services/iCloudBackup'
import { chooseICloudProgress } from 'services/iCloudRecovery'
import { compareICloudSnapshots, hashICloudProgress, planICloudSync } from 'services/reconcileICloudSync'

export const STARTUP_ICLOUD_WAIT_MS = 2500

const availableLocal = () => !isDevModeActive() && !readSandboxSession()

export const startupICloudCandidate = () => {
  if (!isICloudBackupPlatform() || !availableLocal()) return null
  const slotId = getActiveSlotId()
  const checkpoint = loadICloudSyncCheckpoint(slotId)
  if (!checkpoint) return null
  return { slotId, checkpoint }
}

// No upload on the startup gate. The engine has not read/simulated local
// progress yet. Its default path still handles normal offline production
// from the accepted snapshot's time, or the untouched local save during offline play.
export const syncBeforeSimulation = async ({
  backend, slotId, checkpoint, canApply, read, commit, persist, fingerprint = hashICloudProgress,
  schemaVersion = SAVE_SCHEMA_VERSION, normalize = parseImportedGame, onResolving = () => {},
}) => {
  if (!backend || !canApply()) return 'canceled'
  const local = read()
  if (local == null) return 'missing_local'
  const localHash = await fingerprint(local, backend)
  if (!canApply() || read() !== local) return 'canceled'
  const cloud = await backend.inspect({ slotId })
  if (!canApply() || read() !== local) return 'canceled'
  const plan = planICloudSync({ base: checkpoint.base, remote: cloud, localHash, schemaVersion })
  if (checkpoint.base.paused && !['conflict', 'local_unproven', 'backup_changed', 'forced_remote_ready'].includes(checkpoint.base.paused) &&
      plan !== 'force_download') return checkpoint.base.paused
  // A persisted conflict may outlive the divergence. Only clear it when
  // the account, CloudKit version/generation and local hash all match the
  // last agreed checkpoint. Otherwise keep the normal protection path.
  if (plan === 'unchanged' && checkpoint.base.paused === 'conflict') {
    return persist({ accountToken: cloud.accountToken, version: cloud.version, localHash, ...reconciliationStamp(cloud) })
      ? 'aligned' : 'storage_error'
  }
  if (!['download', 'force_download', 'conflict', 'upload'].includes(plan)) return plan
  if (plan === 'force_download') onResolving('force_download')
  const downloaded = await backend.restore({ slotId, accountToken: cloud.accountToken, version: cloud.version })
  if (!canApply() || read() !== local) return 'canceled'
  if (typeof downloaded?.payload !== 'string') return 'invalid_backup'
  const normalized = normalize(downloaded.payload)
  if (!normalized.ok) return normalized.reason ?? 'invalid_backup'

  let choice = ['download', 'force_download'].includes(plan) ? 'cloud_ahead'
    : compareICloudSnapshots(local, downloaded.payload, schemaVersion)
  const needsRecovery = choice === 'conflict' || (plan === 'upload' && choice === 'cloud_ahead')
  const concurrentFork = needsRecovery && plan === 'conflict'
  if (needsRecovery) {
    const unproven = concurrentFork ? 'conflict' : 'local_unproven'
    if (!backend.protectConflict) return unproven
    const localState = normalize(local)
    if (!localState.ok) return localState.reason
    // The CloudKit change tag proves whether the other device advanced.
    // Protect the old copy as before, but don't call an ordinary one-device
    // purchase/reset a fork or try to reverse it by ranking balances.
    choice = concurrentFork ? chooseICloudProgress(localState.state, normalized.state) : 'local_ahead'
    onResolving()
    const protectedCopies = await backend.protectConflict({
      slotId, accountToken: cloud.accountToken, version: cloud.version, payload: local, schemaVersion,
    })
    if (!canApply() || read() !== local) return 'canceled'
    if (!protectedCopies?.protected) return unproven
  }

  // Work out fingerprints before any write, while timeout can still cancel.
  // If local is ahead, keep it and use the verified cloud version as the
  // baseline for the running game's version-checked upload after launch.
  const nextHash = choice === 'same' ? localHash
    : await fingerprint(serializeSaveForExport(normalized.state), backend)
  if (!canApply() || read() !== local) return 'canceled'
  const confirmed = await backend.inspect({ slotId })
  if (!canApply() || read() !== local) return 'canceled'
  if (confirmed.accountToken !== cloud.accountToken) return 'account_changed'
  if (confirmed.version !== cloud.version || getReconciliationGeneration(confirmed) !== getReconciliationGeneration(cloud)) return 'backup_changed'
  if (choice !== 'cloud_ahead') {
    return persist({ accountToken: cloud.accountToken, version: cloud.version, localHash: nextHash, ...reconciliationStamp(cloud) })
      ? concurrentFork ? 'resolved_local' : choice === 'same' ? 'aligned' : 'local_ahead'
      : 'storage_error'
  }
  const result = commit(downloaded.payload, Date.parse(confirmed.savedAt))
  if (!result.ok) return result.reason
  return persist({
    accountToken: cloud.accountToken, version: cloud.version, localHash: nextHash, ...reconciliationStamp(cloud),
  }) ? concurrentFork ? 'resolved_cloud' : 'downloaded' : 'storage_error'
}

export const prepareStartupICloudSync = async ({ slotId, checkpoint }, live, onResolving) => {
  const canApply = () => live() && availableLocal() && getActiveSlotId() === slotId &&
    loadICloudSyncCheckpoint(slotId)?.raw === checkpoint.raw
  if (!canApply()) return 'canceled'
  const backend = await loadICloudBackup()
  if (!canApply()) return 'canceled'
  if (!backend) return 'not_configured'
  if (!loadGameState()) return 'missing_local'
  return syncBeforeSimulation({
    backend, slotId, checkpoint, canApply, onResolving,
    read: () => readStoredICloudProgress(slotId),
    commit: (payload, savedAt) => importICloudSaveJson(payload, slotId, savedAt),
    persist: base => saveICloudSyncCheckpoint(slotId, base, checkpoint.raw),
  })
}
