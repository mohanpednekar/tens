import { getReconciliationGeneration, reconciliationStamp } from 'game/iCloudSyncCheckpoint'
import { BITS_PER_BYTE, INTRO_DISK_UNLOCK_CAPACITY } from 'game/layers'

// CloudKit versions establish which side changed. A missing checkpoint or
// remote record never authorizes a write.
export const planICloudSync = ({ base, remote, localHash, schemaVersion }) => {
  if (!base || !remote?.accountToken || remote.accountToken !== base.accountToken) return 'account_changed'
  if (!remote.version) return 'remote_missing'
  if (remote.schemaVersion > schemaVersion) return 'incompatible_backup'
  const generation = getReconciliationGeneration(remote)
  const knownGeneration = getReconciliationGeneration(base)
  if (generation > knownGeneration) return 'force_download'
  if (generation < knownGeneration) return 'backup_changed'
  const localChanged = localHash !== base.localHash
  const remoteChanged = remote.version !== base.version
  if (localChanged && remoteChanged) return 'conflict'
  if (remoteChanged) return 'download'
  if (localChanged) return 'upload'
  return 'unchanged'
}

const canonical = value => {
  if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']'
  if (value === null || typeof value !== 'object') return JSON.stringify(value)
  return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + canonical(value[key])).join(',') + '}'
}

// Only compare quantities that can accumulate within the exact same game
// configuration. Keep purchases, earned rewards, resets, active challenges,
// capacity, counters, jobs and settings exact. Do not infer lineage from a
// larger balance, a wall clock, or a newer format by itself.
const additivePaths = [
  ['activePlaySeconds'], ['purge', 'cycleSeconds'],
  ['resources'], ['owned'],
]

export const compareICloudSnapshots = (localJson, cloudJson, schemaVersion) => {
  try {
    const local = JSON.parse(localJson)
    const cloud = JSON.parse(cloudJson)
    const object = value => value !== null && typeof value === 'object' && !Array.isArray(value)
    if (![local, cloud].every(save => object(save) && save.saveSchemaVersion === schemaVersion &&
      object(save.resources) && object(save.owned) && object(save.intro) && object(save.purge))) return 'conflict'
    if (canonical(local) === canonical(cloud)) return 'same'
    let direction = 0
    const compare = (a, b) => {
      if (![a, b].every(n => Number.isFinite(n) && n >= 0)) return false
      const sign = a === b ? 0 : a > b ? 1 : -1
      if (direction && sign && direction !== sign) return false
      direction ||= sign
      return true
    }
    if (local.intro.capacity !== cloud.intro.capacity || !Number.isFinite(local.intro.capacity) ||
        !object(local.purge.dividend) || !object(cloud.purge.dividend) ||
        !compare(local.purge.dividend.cycleSeconds, cloud.purge.dividend.cycleSeconds)) return 'conflict'
    delete local.purge.dividend.cycleSeconds
    delete cloud.purge.dividend.cycleSeconds
    // A fractional credit rolls over as soon as it becomes a spendable bit
    // or byte. Compare the combined amount, not the carry on its own.
    const threshold = local.intro.capacity >= INTRO_DISK_UNLOCK_CAPACITY ? BITS_PER_BYTE : 1
    const carry = threshold === 1 ? 'bitsRemainder' : 'byteCreditRemainder'
    const inRange = amount => Number.isFinite(amount) && amount >= 0 && amount < threshold
    if (![local.intro, cloud.intro].every(intro => inRange(intro[carry]) &&
      Number.isFinite(intro.bits) && intro.bits >= 0) ||
      !compare(local.intro.bits + local.intro[carry], cloud.intro.bits + cloud.intro[carry])) return 'conflict'
    for (const save of [local, cloud]) {
      delete save.intro.bits
      delete save.intro[carry]
    }
    for (const path of additivePaths) {
      const [key, child] = path
      const a = child ? local[key][child] : local[key]
      const b = child ? cloud[key][child] : cloud[key]
      if (key === 'resources' || key === 'owned') {
        if (!object(a) || !object(b) || Object.keys(a).length !== Object.keys(b).length ||
            !Object.keys(a).every(name => Object.hasOwn(b, name) && compare(a[name], b[name]))) return 'conflict'
      } else if (!compare(a, b)) return 'conflict'
      if (child) {
        delete local[key][child]
        delete cloud[key][child]
      } else {
        delete local[key]
        delete cloud[key]
      }
    }
    if (canonical(local) !== canonical(cloud)) return 'conflict'
    return direction > 0 ? 'local_ahead' : direction < 0 ? 'cloud_ahead' : 'same'
  } catch {
    return 'conflict'
  }
}

export const hashICloudProgress = async (json, backend) => {
  // Save key insertion order does not matter, including after schema merges.
  const normalized = canonical(JSON.parse(json))
  if (!globalThis.crypto?.subtle || typeof TextEncoder === 'undefined') {
    const native = await backend?.fingerprint({ payload: normalized })
    if (/^[0-9a-f]{64}$/.test(native?.hash)) return native.hash
    throw Object.assign(new Error('no progress digest'), { code: 'fingerprint_unavailable' })
  }
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(normalized))
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
}

// We may read competing metadata and progress in a running game, but never
// replace the live slot. A pull is committed only before simulation starts.
export const reconcileICloudSync = async ({
  backend, slotId, base, readLocal, isCurrent, schemaVersion, fingerprint = hashICloudProgress, allowUpload = true, requiresForeground = false,
}) => {
  if (base?.paused) {
    if (!isCurrent()) return { status: 'canceled' }
    const remote = await backend.inspect({ slotId })
    if (!isCurrent()) return { status: 'canceled' }
    const plan = planICloudSync({ base, remote, localHash: base.localHash, schemaVersion })
    return plan === 'force_download' ? { status: 'forced_remote_ready', remote } : { status: 'still_paused' }
  }
  const payload = readLocal()
  if (payload == null || !isCurrent()) return { status: 'canceled' }
  const localHash = await fingerprint(payload)
  if (!isCurrent() || readLocal() == null) return { status: 'canceled' }
  const remote = await backend.inspect({ slotId })
  if (!isCurrent() || readLocal() == null) return { status: 'canceled' }
  let plan = planICloudSync({ base, remote, localHash, schemaVersion })
  if (plan === 'force_download') return { status: 'forced_remote_ready', remote }
  if (plan === 'conflict') {
    const downloaded = await backend.restore({ slotId, accountToken: remote.accountToken, version: remote.version })
    if (!isCurrent() || readLocal() == null) return { status: 'canceled' }
    const choice = compareICloudSnapshots(payload, downloaded?.payload, schemaVersion)
    if (choice === 'same') {
      return { status: 'aligned', next: { accountToken: base.accountToken, version: remote.version, localHash, ...reconciliationStamp(remote) } }
    }
    if (choice === 'cloud_ahead') plan = 'download'
    if (choice === 'local_ahead') plan = allowUpload ? 'upload' : 'local_unproven'
  }
  if (plan === 'download') return { status: 'remote_ready' }
  if (plan !== 'upload') return { status: plan }
  if (!allowUpload) return { status: 'local_unproven' }

  const saved = await backend.backup({ slotId, accountToken: base.accountToken, version: remote.version, schemaVersion, payload, ...reconciliationStamp(remote),
    ...(requiresForeground ? { requiresForeground: true } : {}) })
  if (!isCurrent() || readLocal() == null) return { status: 'canceled' }
  if (!saved?.version) return { status: 'server_error' }
  if (getReconciliationGeneration(saved) !== getReconciliationGeneration(remote)) return { status: 'backup_changed' }
  return { status: 'uploaded', next: { accountToken: base.accountToken, version: saved.version, localHash, ...reconciliationStamp(remote) } }
}
