// Device-local, per-numbered-slot opt-in. Never include this in progress
// exports, CloudKit assets, Sandbox storage, or other backup providers.
export const getReconciliationGeneration = source =>
  Number.isSafeInteger(source?.reconciliationGeneration) && source.reconciliationGeneration > 0
    ? source.reconciliationGeneration : 0

export const reconciliationStamp = source => {
  const reconciliationGeneration = getReconciliationGeneration(source)
  return reconciliationGeneration ? { reconciliationGeneration } : {}
}

const checkpointKey = slotId => `tens_icloud_sync_v1_${slotId}`

export const loadICloudSyncCheckpoint = slotId => {
  try {
    const raw = localStorage.getItem(checkpointKey(slotId))
    if (!raw) return null
    const base = JSON.parse(raw)
    if (typeof base?.accountToken !== 'string' || !base.accountToken ||
        typeof base?.version !== 'string' || !base.version ||
        !/^[0-9a-f]{64}$/.test(base?.localHash)) return null
    return { raw, base }
  } catch {
    return null
  }
}

export const saveICloudSyncCheckpoint = (slotId, base, expected = null) => {
  try {
    const key = checkpointKey(slotId)
    if (localStorage.getItem(key) !== expected) return false
    const value = JSON.stringify(base)
    localStorage.setItem(key, value)
    return localStorage.getItem(key) === value
  } catch {
    return false
  }
}

export const clearICloudSyncCheckpoint = slotId => {
  try {
    const key = checkpointKey(slotId)
    if (localStorage.getItem(key) === null) return true
    localStorage.removeItem(key)
    return localStorage.getItem(key) === null
  } catch {
    return false
  }
}
