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

const CHECK_INTERVAL = 120_000
const slotOf = game => game.savesMeta?.activeSlotId ?? '0'
const unchanged = (a, b) => JSON.stringify(a) === JSON.stringify(b)

export const describeDeviceBackup = code => ({
  idle: 'Backs up this device only. Other devices keep their own progress.',
  uploaded: 'This device is backed up.',
  offline: 'You can keep playing offline. Backup will retry when connected.',
  backup_changed: 'This device already has a different backup. Review it under Snapshots before backing up again.',
  account_changed: 'The Apple Account changed. Turn backup off and back on to choose the current account.',
}[code] ?? describeICloudBackupError(code))

// Upload-only by design: there is no read/restore or handoff in this hook.
// The active slot keeps playing even when CloudKit is slow or unavailable.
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
  const slot = slotOf(game)
  const eligible = Boolean(backend && !game.sandboxActive && !game.devModeActive)
  const latest = useRef(null)
  latest.current = { game, eligible }

  useEffect(() => {
    alive.current = true
    void loadICloudBackup().then(value => {
      if (alive.current) setBackend(value?.deviceBackup ? value : null)
    })
    return () => { alive.current = false }
  }, [])

  const current = id => alive.current && latest.current.eligible &&
    slotOf(latest.current.game) === id && getActiveSlotId() === id
  const show = (id, status, savedAt) => { if (current(id)) setDisplay({ id, status, savedAt }) }

  const upload = async id => {
    if (!current(id) || latest.current.game.incompatibleSaveReason) return
    if (running.current) { rerun.current = true; return }
    const preference = readDeviceBackupPreference(id)
    if (!preference?.enabled || blocked.current.has(id)) return
    if (navigator.onLine === false) { show(id, 'offline'); return }
    const payload = latest.current.game.prepareCloudUpload()?.()
    if (!payload) return
    if (lastUpload.current?.id === id && lastUpload.current.account === preference.accountToken &&
      lastUpload.current.version === preference.version && lastUpload.current.payload === payload) return
    running.current = true
    try {
      const name = getDeviceName()
      const result = await backend.deviceBackup({
        slotId: id, accountToken: preference.accountToken, schemaVersion: SAVE_SCHEMA_VERSION, payload,
        deviceName: name.name, deviceNameRevision: name.revision,
        ...(preference.version ? { version: preference.version } : {}),
      })
      if (!result?.version) throw { code: 'invalid_backup' }
      const currentPreference = readDeviceBackupPreference(id)
      if (unchanged(currentPreference, preference)) {
        if (!writePreference(id, { ...currentPreference, version: result.version, savedAt: result.savedAt })) {
          blocked.current.set(id, 'storage_error')
          show(id, 'storage_error')
          return
        }
        lastUpload.current = { id, account: preference.accountToken, version: result.version, payload }
        show(id, 'uploaded', result.savedAt)
      }
    } catch (error) {
      if (!unchanged(readDeviceBackupPreference(id), preference)) return
      const code = error?.code ?? 'server_error'
      if (['account_changed', 'backup_changed', 'incompatible_backup'].includes(code)) blocked.current.set(id, code)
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

  const setEnabled = async enabled => {
    if (!current(slot)) return false
    const before = readDeviceBackupPreference(slot)
    if (!enabled) {
      if (!before) return true
      if (!writePreference(slot, { ...before, enabled: false })) { show(slot, 'storage_error'); return false }
      blocked.current.delete(slot)
      show(slot, 'idle')
      return true
    }
    setBusy(true)
    try {
      const { accountToken } = await backend.deviceAccount()
      if (!current(slot) || !unchanged(readDeviceBackupPreference(slot), before)) return false
      if (typeof accountToken !== 'string' || !accountToken) throw { code: 'no_account' }
      const sameAccount = before?.accountToken === accountToken
      if (!writePreference(slot, { enabled: true, accountToken,
        version: sameAccount ? before.version : null, savedAt: sameAccount ? before.savedAt : null })) {
        show(slot, 'storage_error')
        return false
      }
      blocked.current.delete(slot)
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
      if (!writePreference(slot, { ...pref, version: confirmedOwnBackup.version })) {
        blocked.current.set(slot, 'storage_error')
        show(slot, 'storage_error')
        return
      }
      blocked.current.delete(slot)
    }
    if (pref?.enabled) void upload(slot)
  }

  const pref = eligible ? readDeviceBackupPreference(slot) : null
  return { backend, eligible, linked: Boolean(pref?.enabled), busy, setEnabled, afterCopy, deviceName, renameDevice,
    status: display?.id === slot ? display.status : 'idle',
    savedAt: display?.id === slot && display.savedAt ? display.savedAt : pref?.savedAt }
}
