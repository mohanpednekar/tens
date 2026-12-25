import { useEffect, useRef, useState } from 'react'
import { getActiveSlotId, SAVE_SCHEMA_VERSION } from 'game/storage'
import { readDeviceBackupPreference, writeDeviceBackupPreference as writePreference } from 'game/iCloudDeviceBackupState'
import { describeICloudBackupError, isICloudBackupPlatform, loadICloudBackup } from './iCloudBackup'

const DEVICE_NAME_KEY = 'tens_icloud_device_name'
const getDeviceName = () => {
  try {
    const data = JSON.parse(localStorage.getItem(DEVICE_NAME_KEY))
    if (typeof data?.name === 'string' && Number.isSafeInteger(data.revision)) return data
  } catch { /* missing or unreadable preference */ }
  return { name: '', revision: 0 }
}

export const CHECK_INTERVAL = 120_000
const slotOf = game => game.savesMeta?.activeSlotId ?? '0'
const unchanged = (a, b) => JSON.stringify(a) === JSON.stringify(b)
// Codes that stop automatic writes until the player resolves them. Everything
// else (offline, signed out, local storage or server errors) retries on the next check.
const BLOCKING = ['backup_changed', 'incompatible_backup']

export const describeDeviceBackup = code => ({
  idle: 'Backs up this device automatically. Other devices keep their own progress.',
  uploaded: 'This device is backed up. Other devices keep their own progress.',
  offline: 'You can keep playing offline. Backup will retry when connected.',
  no_account: 'Sign in to iCloud in your device settings to back up this device.',
  backup_changed: 'iCloud already has a different backup from this device. Review it under Snapshots, or back up this progress instead.',
}[code] ?? describeICloudBackupError(code))

// Always on: the active numbered slot backs up to this installation's own
// CloudKit record under the signed-in Apple Account. There is no switch.
// Upload-only by design; a copy from another device happens only through an
// explicit Snapshots review. Play never waits for CloudKit.
export function useICloudDeviceBackup(game) {
  const [backend, setBackend] = useState(() => isICloudBackupPlatform() ? undefined : null)
  const [display, setDisplay] = useState(null)
  const [deviceName, setDeviceName] = useState(() => getDeviceName().name)
  const [busy, setBusy] = useState(false)
  const alive = useRef(false)
  const running = useRef(false)
  const rerun = useRef(false)
  const blocked = useRef(new Map())
  const lastUpload = useRef(null)
  // A revision iCloud accepted that local storage could not record yet. It is
  // written before the next upload so a storage hiccup never strands the slot.
  const unsaved = useRef(new Map())
  const slot = slotOf(game)
  const eligible = Boolean(backend && !game.onlineAuthoritative && !game.sandboxActive && !game.devModeActive)
  const latest = useRef(null)
  latest.current = { game, eligible }

  useEffect(() => {
    alive.current = true
    if (game.onlineAuthoritative) return () => { alive.current = false }
    void loadICloudBackup().then(value => {
      if (alive.current) setBackend(value?.deviceBackup ? value : null)
    })
    return () => { alive.current = false }
  }, [])

  const current = id => alive.current && latest.current.eligible &&
    slotOf(latest.current.game) === id && getActiveSlotId() === id
  const show = (id, status, savedAt) => { if (current(id)) setDisplay({ id, status, savedAt }) }

  // Binds the slot to the Apple Account that is signed in now. The saved CAS
  // revision is kept only for the same account; another account starts with no
  // revision, so a record this device has not seen is never written over.
  const enroll = async id => {
    const before = readDeviceBackupPreference(id)
    const { accountToken } = await backend.deviceAccount() ?? {}
    if (!current(id) || !unchanged(readDeviceBackupPreference(id), before)) return null
    if (typeof accountToken !== 'string' || !accountToken) throw { code: 'no_account' }
    const same = before?.accountToken === accountToken
    if (same && before.enabled) return before
    const next = { enabled: true, accountToken,
      version: same ? before.version : null, savedAt: same ? before.savedAt ?? null : null }
    if (!writePreference(id, next)) throw { code: 'storage_error' }
    return next
  }

  const upload = async id => {
    if (!current(id) || latest.current.game.incompatibleSaveReason) return
    if (running.current) { rerun.current = true; return }
    if (navigator.onLine === false) { show(id, blocked.current.get(id)?.code ?? 'offline'); return }
    running.current = true
    let preference = readDeviceBackupPreference(id)
    try {
      const block = blocked.current.get(id)
      if (block) {
        // A pause belongs to the Apple Account that hit it. Another signed-in
        // account starts its own record, which needs no resolution here.
        const { accountToken } = await backend.deviceAccount() ?? {}
        if (!current(id)) return
        if (!accountToken || accountToken === block.account || !unchanged(readDeviceBackupPreference(id), preference)) {
          show(id, block.code)
          return
        }
        blocked.current.delete(id)
        preference = await enroll(id)
        if (!preference) return
      }
      const pending = unsaved.current.get(id)
      if (pending) {
        if (!unchanged(preference, pending.before)) unsaved.current.delete(id)
        else if (!writePreference(id, pending.after)) throw { code: 'storage_error' }
        else {
          unsaved.current.delete(id)
          preference = pending.after
        }
      }
      if (!preference?.enabled) {
        preference = await enroll(id)
        if (!preference) return
      }
      const payload = latest.current.game.prepareCloudUpload()?.()
      if (!payload || !current(id)) return
      if (lastUpload.current?.id === id && lastUpload.current.account === preference.accountToken &&
        lastUpload.current.version === preference.version && lastUpload.current.payload === payload) return
      const name = getDeviceName()
      const result = await backend.deviceBackup({
        slotId: id, accountToken: preference.accountToken, schemaVersion: SAVE_SCHEMA_VERSION, payload,
        deviceName: name.name, deviceNameRevision: name.revision,
        ...(preference.version ? { version: preference.version } : {}),
      })
      if (!result?.version) throw { code: 'invalid_backup' }
      const currentPreference = readDeviceBackupPreference(id)
      if (unchanged(currentPreference, preference)) {
        const after = { ...currentPreference, version: result.version, savedAt: result.savedAt }
        if (!writePreference(id, after)) {
          unsaved.current.set(id, { before: currentPreference, after })
          show(id, 'storage_error')
          return
        }
        lastUpload.current = { id, account: preference.accountToken, version: result.version, payload }
        show(id, 'uploaded', result.savedAt)
      }
    } catch (error) {
      if (!unchanged(readDeviceBackupPreference(id), preference)) return
      const code = error?.code ?? 'server_error'
      if (code === 'account_changed') {
        // Follow the Apple Account that is signed in now, then try again.
        try {
          const next = await enroll(id)
          if (next && next.accountToken !== preference?.accountToken) { rerun.current = true; return }
        } catch (retry) {
          show(id, retry?.code ?? 'server_error')
          return
        }
      }
      if (BLOCKING.includes(code)) blocked.current.set(id, { code, account: preference?.accountToken })
      show(id, code)
    } finally {
      running.current = false
      if (rerun.current) {
        rerun.current = false
        void upload(slotOf(latest.current.game))
      }
    }
  }

  useEffect(() => {
    if (!eligible) return undefined
    setDisplay(null)
    const refresh = () => void upload(slot)
    refresh()
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'hidden') refresh()
    }, CHECK_INTERVAL)
    window.addEventListener('online', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('online', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [slot, eligible, backend]) // State transitions do not restart the backup timer.

  // After the player confirms, this device's own latest backup is replaced with
  // the progress on this device now. Other devices' backups never change.
  const backUpThisProgress = async () => {
    if (!current(slot)) return false
    setBusy(true)
    try {
      const list = await backend.deviceList({ slotId: slot })
      if (!current(slot)) return false
      if (typeof list?.accountToken !== 'string' || !list.accountToken || !Array.isArray(list.entries)) {
        throw { code: 'invalid_backup' }
      }
      const own = list.entries.find(entry => entry?.id === list.localId && typeof entry.version === 'string')
      if (own && own.schemaVersion > SAVE_SCHEMA_VERSION) throw { code: 'incompatible_backup' }
      if (!writePreference(slot, { enabled: true, accountToken: list.accountToken,
        version: own?.version ?? null, savedAt: own?.savedAt ?? null })) throw { code: 'storage_error' }
      blocked.current.delete(slot)
      unsaved.current.delete(slot)
      lastUpload.current = null
      show(slot, 'idle')
      void upload(slot)
      return true
    } catch (error) {
      show(slot, error?.code ?? 'server_error')
      return false
    } finally {
      if (alive.current) setBusy(false)
    }
  }

  const renameDevice = async input => {
    if (!current(slot)) return false
    const name = typeof input === 'string' ? input.trim().slice(0, 40) : ''
    const revision = Math.max(Date.now(), getDeviceName().revision + 1)
    try {
      localStorage.setItem(DEVICE_NAME_KEY, JSON.stringify({ name, revision }))
      if (getDeviceName().revision !== revision) return false
    } catch { return false }
    setDeviceName(name)
    const currentPreference = readDeviceBackupPreference(slot)
    if (currentPreference?.enabled && backend.deviceRename) {
      try {
        await backend.deviceRename({ slotId: slot, accountToken: currentPreference.accountToken, deviceName: name, deviceNameRevision: revision })
      } catch (error) {
        // The local alias still applies to the next successful own-device backup.
        show(slot, error?.code ?? 'server_error')
      }
    }
    return true
  }

  const afterCopy = confirmedOwnBackup => {
    if (!current(slot)) return
    // Explicitly selecting this device's latest backup can re-establish a
    // lost CAS revision. Picking another device never gains that authority.
    const pref = readDeviceBackupPreference(slot)
    if (confirmedOwnBackup && pref?.accountToken === confirmedOwnBackup.accountToken) {
      if (!writePreference(slot, { ...pref, enabled: true, version: confirmedOwnBackup.version })) {
        show(slot, 'storage_error')
        return
      }
      blocked.current.delete(slot)
      unsaved.current.delete(slot)
    }
    // The copied progress becomes this device's progress and backs up as usual.
    void upload(slot)
  }

  const pref = eligible ? readDeviceBackupPreference(slot) : null
  return { backend, eligible, linked: Boolean(pref?.enabled), busy, backUpThisProgress, afterCopy, deviceName, renameDevice,
    status: display?.id === slot ? display.status : 'idle',
    savedAt: display?.id === slot && display.savedAt ? display.savedAt : pref?.savedAt }
}
