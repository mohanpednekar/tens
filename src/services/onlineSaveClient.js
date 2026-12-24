import { OnlineSaveError, reconcileOnlineOperation, validateOnlineEnvelope, ONLINE_NATIVE_FREE_SLOT } from './onlineSaveProtocol.js'

const fail = code => { throw new OnlineSaveError(code) }
const isString = value => typeof value === 'string' && value.length > 0
const sameIdentity = (a, b) => a.accountToken === b.accountToken && a.playerToken === b.playerToken && a.writer === b.writer

// Only responses from the native canonical transport can enter this client.
// A missing record is distinct from an offline/denied/failed request.
const parseResponse = (reply, slotId) => {
  if (!reply || !isString(reply.accountToken) || !isString(reply.playerToken) || !isString(reply.writer)) fail('invalid_online_save')
  const identity = { accountToken: reply.accountToken, playerToken: reply.playerToken, writer: reply.writer }
  if (reply.version === undefined && reply.payload === undefined && reply.savedAtMs === undefined) return { ...identity, version: null, envelope: null }
  if (!isString(reply.version) || !isString(reply.payload) || !Number.isSafeInteger(reply.savedAtMs) || reply.savedAtMs <= 0) fail('invalid_online_save')
  let envelope
  try { envelope = validateOnlineEnvelope(JSON.parse(reply.payload)) }
  catch { fail('invalid_online_save') }
  if (envelope.operationKind === 'accountUpdate' && slotId !== 'account') fail('invalid_online_save')
  return { ...identity, version: reply.version, savedAtMs: reply.savedAtMs, envelope }
}

export const createOnlineSaveClient = ({ backend, slotId, schemaVersion }) => {
  if (![ONLINE_NATIVE_FREE_SLOT, 'account'].includes(slotId)) fail('online_slot_locked')
  if (!backend?.onlineRead || !backend?.onlineCommit) fail('not_configured')
  const read = async expected => {
    const current = parseResponse(await backend.onlineRead({ slotId }), slotId)
    if (expected && !sameIdentity(current, expected)) fail('account_changed')
    return current
  }
  const commit = async (parent, operation, { allowTakeover = false } = {}) => {
    validateOnlineEnvelope(operation)
    // Native Watch admission is never a general WebView operation.
    if (operation.operationKind === 'accountUpdate') fail('invalid_online_save')
    const request = {
      slotId, schemaVersion, accountToken: parent.accountToken, playerToken: parent.playerToken,
      ...(parent.version === null ? {} : { version: parent.version }),
      payload: JSON.stringify(operation), allowTakeover,
    }
    const attempt = async () => {
      const result = parseResponse(await backend.onlineCommit(request), slotId)
      if (!sameIdentity(parent, result)) fail('account_changed')
      if (reconcileOnlineOperation(result, operation) !== 'committed') fail('invalid_commit_receipt')
      return result
    }
    try { return await attempt() }
    catch (error) {
      // A disconnected request may have committed at the server. Only retry
      // the SAME operation and exact parent tag when a fresh read proves it has
      // not advanced. Never auto-recompute, overwrite or grant twice.
      if (error?.code === 'account_changed' || error?.code === 'another_device_active' ||
          error?.code === 'invalid_backup' || error?.code === 'incompatible_backup' ||
          error?.code === 'too_large' || error?.code === 'no_account' || error?.code === 'migration_claimed' || error?.code === 'online_slot_locked') throw error
      let current
      try { current = await read(parent) }
      catch (readError) { throw new OnlineSaveError(readError?.code === 'account_changed' ? 'account_changed' : 'commit_unconfirmed') }
      if (reconcileOnlineOperation(current, operation) === 'committed') return current
      if (current.version !== parent.version) fail('backup_changed')
      // The original tag is still current. One retry only; a later read will
      // reconcile an unknown outcome using this same command.
      try { return await attempt() }
      catch { fail('commit_unconfirmed') }
    }
  }
  return { read, commit, slotId }
}
