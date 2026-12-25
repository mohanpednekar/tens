import { registerPlugin } from '@capacitor/core'
import { IAP_ENABLED, IS_NATIVE_BUILD } from 'services/config'
import { restoreStoredState, SAVE_SCHEMA_VERSION } from './storage'

const slotKey = slotId => `tens_player_sandbox_${slotId}`
const SandboxFile = registerPlugin('SandboxFile')
let nativeWrite = Promise.resolve()

const read = async slotId => {
  if (!IS_NATIVE_BUILD) return localStorage.getItem(slotKey(slotId))
  await nativeWrite
  return (await SandboxFile.read({ slotId }))?.data ?? null
}

export const loadSandbox = async slotId => {
  const raw = await read(slotId)
  if (raw === null) return null
  try {
    const { sandboxId, timestamp, state, buyMaxMode, buyUnitMode } = JSON.parse(raw)
    const restored = typeof sandboxId === 'string' && restoreStoredState(JSON.stringify(state))
    return restored ? {
      sandboxId,
      timestamp,
      state: restored,
      buyMaxMode: Boolean(buyMaxMode),
      buyUnitMode: Boolean(buyUnitMode),
    } : { incompatible: true }
  } catch {
    return { incompatible: true }
  }
}

const encode = (sandboxId, state, { buyMaxMode, buyUnitMode }) => JSON.stringify({
  sandboxId,
  timestamp: Date.now(),
  buyMaxMode,
  buyUnitMode,
  state: { saveSchemaVersion: SAVE_SCHEMA_VERSION, ...state, sandboxId },
})

const sandboxExists = () => Object.assign(new Error('Sandbox already exists'), { code: 'sandbox_exists' })
const sandboxReplaced = () => Object.assign(new Error('Sandbox was replaced'), { code: 'sandbox_replaced' })

// Serialize native writes so an older autosave cannot land after a fork or explicit exit.
export const saveSandbox = async (slotId, sandboxId, state, preferences, action = 'update') => {
  const data = encode(sandboxId, state, preferences)
  if (IS_NATIVE_BUILD) {
    const result = nativeWrite.then(async () => {
      if (action === 'fork' || action === 'restore') {
        const current = (await SandboxFile.read({ slotId }))?.data ?? null
        if (action === 'fork' && current !== null) throw sandboxExists()
        if (action === 'restore' && JSON.parse(current)?.sandboxId !== sandboxId) throw sandboxReplaced()
      }
      await SandboxFile.write({ slotId, data })
    })
    nativeWrite = result.catch(() => {})
    return result
  }

  const key = slotKey(slotId)
  const current = localStorage.getItem(key)
  if (action === 'fork' && current !== null) throw sandboxExists()
  if ((action === 'update' || action === 'restore') && JSON.parse(current)?.sandboxId !== sandboxId) {
    throw sandboxReplaced()
  }
  localStorage.setItem(key, data)
}

export const SANDBOX_RETURN_WINDOW_MS = 10 * 60 * 1000
const SESSION_KEY = 'tens_sandbox_session'

export const readSandboxSession = () => {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY))
    return session && typeof session.sandboxId === 'string' && typeof session.slotId === 'string' &&
      Number.isFinite(session.lastSeenAt) ? session : null
  } catch {
    return null
  }
}

export const writeSandboxSession = session => {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  } catch {
    // The local fork can still be resumed manually.
  }
}

export const clearSandboxSession = sandboxId => {
  try {
    if (readSandboxSession()?.sandboxId === sandboxId) localStorage.removeItem(SESSION_KEY)
  } catch {
    // Storage is unavailable.
  }
}

// The canonical route uses only the existing signed native non-consumable.
// No mock, web checkout, cached entitlement, or live purchase is authorized.
export const onlineSandboxSupported = () => IS_NATIVE_BUILD && IAP_ENABLED
let canonicalNativeWrite = Promise.resolve()
const canonicalScopeKey = scope => JSON.stringify([scope.accountToken, scope.playerToken, scope.writer])
export const canonicalSandboxStore = {
  entitled: async () => onlineSandboxSupported() && (await SandboxFile.canonicalEntitled()).entitled === true,
  read: async scope => {
    await canonicalNativeWrite
    return (await SandboxFile.readCanonical({ scope: canonicalScopeKey(scope) }))?.data ?? null
  },
  write: (scope, data) => {
    const key = canonicalScopeKey(scope)
    const result = canonicalNativeWrite.then(() => SandboxFile.writeCanonical({ scope: key, data }))
    canonicalNativeWrite = result.catch(() => {})
    return result
  },
  // Explicit local-only import; no numbered real save is accessed.
  legacy: async () => { const record = await loadSandbox('0'); return record?.state ? record : null },
}
