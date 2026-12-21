import { clearICloudSyncCheckpoint, loadICloudSyncCheckpoint } from './iCloudSyncCheckpoint'

const preferenceKey = slot => `tens_icloud_device_backup_v2_${slot}`

export function readDeviceBackupPreference(slot) {
  try {
    const raw = localStorage.getItem(preferenceKey(slot))
    if (raw !== null) {
      const value = JSON.parse(raw)
      return typeof value?.accountToken === 'string' && value.accountToken &&
        typeof value.enabled === 'boolean' && (value.version === null || typeof value.version === 'string')
        ? value : null
    }
  } catch {
    return null
  }
  // A legacy opt-in carries its original account forward. The v1 revision
  // never authorizes writing a new per-installation CloudKit record. Without
  // either, the always-on backup enrolls the signed-in account on first use.
  const base = loadICloudSyncCheckpoint(slot)?.base
  return base && !base.paused ? { enabled: true, accountToken: base.accountToken, version: null } : null
}

export function writeDeviceBackupPreference(slot, value) {
  try {
    const raw = JSON.stringify(value)
    localStorage.setItem(preferenceKey(slot), raw)
    return localStorage.getItem(preferenceKey(slot)) === raw
  } catch {
    return false
  }
}

// Called before a deliberate local replacement (reset, delete, import, or
// discarding an incompatible save). Device backups are always on and follow
// this device's own progress, so the slot stays backed up with its revision;
// earlier progress stays reviewable in this device's timed snapshots. Only the
// legacy shared-sync checkpoint is retired so it can never be reused.
export function prepareICloudForLocalReplacement(slot) {
  return clearICloudSyncCheckpoint(slot)
}
