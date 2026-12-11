// This plan compares known versions, not device clocks or "highest" game
// stats. A missing checkpoint or remote record is never an instruction to
// create, restore or replace progress automatically.
export const planICloudSync = ({ base, remote, localHash, schemaVersion }) => {
  if (!base || !remote?.accountToken || remote.accountToken !== base.accountToken) return 'account_changed'
  if (!remote.version) return 'remote_missing'
  if (remote.schemaVersion > schemaVersion) return 'incompatible_backup'
  const localChanged = localHash !== base.localHash
  const remoteChanged = remote.version !== base.version
  if (localChanged && remoteChanged) return 'conflict'
  if (remoteChanged) return 'download'
  if (localChanged) return 'upload'
  return 'unchanged'
}

export const hashICloudProgress = async (json, backend) => {
  // Save key insertion order does not matter, including after schema merges.
  // Every serialized gameplay value does; never ignore substantive changes.
  const canonical = value => {
    if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']'
    if (value === null || typeof value !== 'object') return JSON.stringify(value)
    return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + canonical(value[key])).join(',') + '}'
  }
  const normalized = canonical(JSON.parse(json))
  if (!globalThis.crypto?.subtle || typeof TextEncoder === 'undefined') {
    const native = await backend?.fingerprint({ payload: normalized })
    if (/^[0-9a-f]{64}$/.test(native?.hash)) return native.hash
    throw Object.assign(new Error('no progress digest'), { code: 'fingerprint_unavailable' })
  }
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(normalized))
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
}

// A running game may upload one-sided local progress, but never applies
// cloud data. A remote-only pull can happen only before simulation starts.
export const reconcileICloudSync = async ({
  backend, slotId, base, readLocal, isCurrent, schemaVersion, fingerprint = hashICloudProgress, allowUpload = true,
}) => {
  const payload = readLocal()
  if (payload == null || !isCurrent()) return { status: 'canceled' }
  const localHash = await fingerprint(payload)
  if (!isCurrent() || readLocal() == null) return { status: 'canceled' }
  const remote = await backend.inspect({ slotId })
  if (!isCurrent() || readLocal() == null) return { status: 'canceled' }
  const plan = planICloudSync({ base, remote, localHash, schemaVersion })
  if (plan === 'download') return { status: 'remote_ready' }
  if (plan !== 'upload') return { status: plan }
  if (!allowUpload) return { status: 'local_unproven' }

  const saved = await backend.backup({ slotId, accountToken: base.accountToken, version: remote.version, schemaVersion, payload })
  if (!isCurrent() || readLocal() == null) return { status: 'canceled' }
  if (!saved?.version) return { status: 'server_error' }
  return { status: 'uploaded', next: { accountToken: base.accountToken, version: saved.version, localHash } }
}
