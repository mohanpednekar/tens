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
  // Existing opt-in carries forward only for the original account. The v1
  // revision never authorizes writing a new per-installation CloudKit record.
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

export function disconnectICloudBeforeLocalReplacement(slot) {
  const before = readDeviceBackupPreference(slot)
  if (before && !writeDeviceBackupPreference(slot, { ...before, enabled: false, version: null })) return false
  return clearICloudSyncCheckpoint(slot)
}
