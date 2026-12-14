import { useEffect, useRef, useState } from 'react'
import { SAVE_SCHEMA_VERSION } from 'game/storage'
import { clearICloudSyncCheckpoint, loadICloudSyncCheckpoint, reconciliationStamp, saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { isICloudBackupPlatform, loadICloudBackup } from 'services/iCloudBackup'
import { hashICloudProgress, reconcileICloudSync } from 'services/reconcileICloudSync'

import { ICLOUD_BEFORE_RELEASE, ICLOUD_FOREGROUND_CHANGED, ownsICloudForeground } from 'services/iCloudHandoff'

const CHECK_INTERVAL = 10_000
const requiresReview = new Set([
  'account_changed', 'backup_changed', 'conflict', 'incompatible_backup', 'incompatible_save',
  'invalid_backup', 'invalid_json', 'invalid_state', 'local_unproven', 'remote_missing', 'forced_remote_ready',
])
const activeSlot = game => game.savesMeta?.activeSlotId ?? '0'
const inPlayerProgress = game => !game.sandboxActive && !game.devModeActive

export const describeICloudSync = status => ({
  idle: 'Automatic sync is on. The game checks while open and when you return.',
  uploaded: 'Changes backed up to iCloud.',
  downloaded: 'Newer iCloud progress loaded.',
  aligned: 'Progress matches iCloud.',
  local_unproven: 'This copy couldn’t be matched to the last shared save. Reopen TENS to check again before play.',
  forced_remote_ready: 'Another device chose the shared progress. Reopen TENS to load it.',
  remote_ready: 'A newer iCloud copy is available. Reopen TENS to check it before play.',
  conflict: 'Both devices changed progress. Reopen TENS to resolve it safely before play.',
  backup_changed: 'The iCloud copy changed during a check. Review both copies before continuing.',
  manual_review: 'Automatic sync is paused. Turn Sync off and on to reconnect.',
  remote_missing: 'The iCloud copy is missing. Sync is paused rather than replacing it.',
  account_changed: 'The Apple Account changed. Stop sync before setting it up for the new account.',
  incompatible_backup: 'The iCloud copy needs a compatible version of TENS. Sync is paused.',
  incompatible_save: 'The iCloud copy needs a compatible version of TENS. Sync is paused.',
  invalid_backup: 'The iCloud copy could not be read. Sync is paused.',
  invalid_json: 'The iCloud copy could not be read. Sync is paused.',
  invalid_state: 'The iCloud copy could not be read. Sync is paused.',
  storage_error: 'Could not commit progress or save sync settings on this device. Check storage and try again.',
  fingerprint_unavailable: 'Automatic sync is unavailable in this build. Manual iCloud backups still work.',
  no_account: 'Sign in to iCloud in your device settings to resume sync.',
  too_large: 'There isn’t enough space in iCloud or the backup is too large. Use a manual progress backup.',
  another_device_active: 'Another device is currently playing this save.',
  server_error: 'Could not check iCloud. Sync will try again when the game is open.',
  not_configured: 'This build isn’t configured for iCloud.',
}[status] ?? 'Automatic sync checks progress while the game is open.')

// A root controller (not a Settings effect): closing the panel does not stop
// an opted-in slot. Manual operations reserve the same per-device pipe.
export const useICloudSync = (game, startupProof = null) => {
  const [backend, setBackend] = useState(() => isICloudBackupPlatform() ? undefined : null)
  const slotId = activeSlot(game)
  const eligible = Boolean(backend && inPlayerProgress(game))
  const autoEligible = eligible && !game.incompatibleSaveReason
  const latest = useRef({ game, eligible, autoEligible })
  latest.current = { game, eligible, autoEligible }
  const [display, setDisplay] = useState(null)
  const [busy, setBusy] = useState(false)
  const running = useRef(false)
  const mountedAt = useRef(Date.now())
  const manual = useRef(null)
  // A persisted checkpoint can outlive damaged/missing local progress. Only a
  // matching startup snapshot or a confirmed manual operation is evidence
  // that subsequent local changes descend from that checkpoint.
  const trusted = useRef(new Map(startupProof ? [[startupProof.slotId, startupProof.raw]] : []))
  const alive = useRef(true)
  // Runtime safety belt when a local checkpoint cannot be updated after a
  // committed write. On restart, its old tag also forces comparison again.
  const pausedAfterStorageError = useRef(new Set())

  useEffect(() => {
    alive.current = true
    loadICloudBackup().then(value => { if (alive.current) setBackend(value) })
    return () => { alive.current = false }
  }, [])

  const current = id => alive.current && latest.current.eligible && activeSlot(latest.current.game) === id
  const updateDisplay = (id, value, status = value?.base.paused ?? 'idle') => {
    if (current(id)) setDisplay({ slotId: id, linked: Boolean(value), status })
  }

  const check = async (id, beforeRelease = false) => {
    if (!current(id) || !latest.current.autoEligible) return
    const checkpoint = loadICloudSyncCheckpoint(id)
    if (!checkpoint) {
      updateDisplay(id, checkpoint)
      return
    }
    if (pausedAfterStorageError.current.has(id)) {
      updateDisplay(id, checkpoint, 'storage_error')
      return
    }
    const owns = () => !backend.foreground || ownsICloudForeground(id, checkpoint.base.accountToken)
    const visible = () => beforeRelease || document.visibilityState !== 'hidden'
    if (!owns() || manual.current || running.current || !visible()) return
    const paused = checkpoint.base.paused
    const readLocal = paused ? null : latest.current.game.prepareCloudUpload()
    if (!paused && !readLocal) return
    const isCurrent = () => current(id) && latest.current.autoEligible && owns() && visible() &&
      loadICloudSyncCheckpoint(id)?.raw === checkpoint.raw

    running.current = true
    if (!paused) setBusy(true)
    let result
    try {
      result = await reconcileICloudSync({
        backend, slotId: id, base: checkpoint.base, readLocal, isCurrent,
        allowUpload: trusted.current.get(id) === checkpoint.raw,
        requiresForeground: Boolean(backend.foreground),
        schemaVersion: SAVE_SCHEMA_VERSION,
        fingerprint: payload => hashICloudProgress(payload, backend),
      })
    } catch (error) {
      result = { status: error?.code ?? 'server_error' }
    } finally {
      running.current = false
      if (alive.current) setBusy(false)
    }
    if (!isCurrent() || result.status === 'canceled') return
    if (paused && result.status !== 'forced_remote_ready') return
    // When startup could not load a confirmed override, permit a later retry
    // without immediately looping reloads in a fresh WebView.
    if (paused === 'forced_remote_ready' && Date.now() - mountedAt.current < CHECK_INTERVAL) return
    const next = result.next ?? (requiresReview.has(result.status) ? { ...checkpoint.base, paused: result.status } : null)
    if (next && !saveICloudSyncCheckpoint(id, next, checkpoint.raw)) {
      pausedAfterStorageError.current.add(id)
      updateDisplay(id, checkpoint, 'storage_error')
      return
    }
    if (result.status === 'unchanged') trusted.current.set(id, checkpoint.raw)
    if (result.status === 'uploaded' || result.status === 'aligned') {
      const written = loadICloudSyncCheckpoint(id)
      if (written) trusted.current.set(id, written.raw)
    }
    if (['unchanged', 'uploaded', 'aligned'].includes(result.status) && backend.acknowledgeSnapshot) {
      const version = result.next?.version ?? checkpoint.base.version
      void backend.acknowledgeSnapshot({ slotId: id, accountToken: checkpoint.base.accountToken, version })
        .catch(() => {}) // Optional roster metadata must never pause progress syncing.
    }
    updateDisplay(id, checkpoint, result.status === 'unchanged' ? 'idle' : result.status)
    if (result.status === 'forced_remote_ready' && document.visibilityState !== 'hidden' && current(id)) {
      // Stop the live engine before its stale branch can keep playing. If the
      // startup fetch cannot finish, the paused checkpoint still blocks writes.
      window.location.reload()
    }
    return ['unchanged', 'uploaded', 'aligned'].includes(result.status)
  }

  useEffect(() => {
    if (!eligible) return undefined
    updateDisplay(slotId, loadICloudSyncCheckpoint(slotId))
    const run = () => { void check(slotId) }
    const flush = event => {
      if (event.detail.slotId !== slotId) return
      event.detail.waitUntil((async () => {
        const end = Date.now() + 1000
        while (running.current && Date.now() < end) await new Promise(resolve => window.setTimeout(resolve, 50))
        return check(slotId, true)
      })())
    }
    run()
    const timer = window.setInterval(run, CHECK_INTERVAL)
    window.addEventListener(ICLOUD_FOREGROUND_CHANGED, run)
    window.addEventListener(ICLOUD_BEFORE_RELEASE, flush)
    window.addEventListener('focus', run)
    window.addEventListener('online', run)
    document.addEventListener('visibilitychange', run)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener(ICLOUD_FOREGROUND_CHANGED, run)
      window.removeEventListener(ICLOUD_BEFORE_RELEASE, flush)
      window.removeEventListener('focus', run)
      window.removeEventListener('online', run)
      document.removeEventListener('visibilitychange', run)
    }
  }, [backend, eligible, autoEligible, slotId]) // check reads the current game through a ref; ticks do not restart it.

  const reserveManual = () => {
    if (!current(slotId) || manual.current || running.current) return null
    const admission = {}
    manual.current = admission
    return () => { if (manual.current === admission) manual.current = null }
  }

  const pauseForManual = accountToken => {
    if (!current(slotId)) return false
    const prior = loadICloudSyncCheckpoint(slotId)
    if (!prior) return true
    // Cross-account or interrupted manual restores must not leave a live old
    // baseline that could later upload the replacement into another account.
    const paused = prior.base.accountToken === accountToken ? (prior.base.paused ?? 'manual_review') : 'account_changed'
    if (!saveICloudSyncCheckpoint(slotId, { ...prior.base, paused }, prior.raw)) return false
    updateDisplay(slotId, prior, paused)
    return true
  }

  const completeManual = async ({ accountToken, version, payload, pair, reconciliationGeneration }) => {
    const prior = loadICloudSyncCheckpoint(slotId)
    if (!pair && !prior) return 'ignored'
    if (!current(slotId) || (!pair && prior.base.accountToken !== accountToken)) return 'account_changed'
    if (typeof version !== 'string' || !version || !accountToken || typeof payload !== 'string') return 'server_error'
    // The supplied snapshot is the one actually uploaded or durably loaded.
    // If a destructive change follows during hashing, never re-link that slot.
    const stillProgress = latest.current.game.prepareCloudUpload()
    if (!stillProgress) return 'save_changed'
    try {
      const localHash = await hashICloudProgress(payload, backend)
      if (!current(slotId) || stillProgress() == null) return 'save_changed'
      const base = { accountToken, version, localHash, ...reconciliationStamp({ reconciliationGeneration }) }
      if (!saveICloudSyncCheckpoint(slotId, base, prior?.raw ?? null)) return 'storage_error'
      pausedAfterStorageError.current.delete(slotId)
      const written = loadICloudSyncCheckpoint(slotId)
      if (written) trusted.current.set(slotId, written.raw)
      updateDisplay(slotId, written)
      return 'linked'
    } catch (error) {
      return error?.code ?? 'server_error'
    }
  }

  const stop = () => {
    if (!current(slotId)) return false
    if (!clearICloudSyncCheckpoint(slotId)) {
      updateDisplay(slotId, loadICloudSyncCheckpoint(slotId), 'storage_error')
      return false
    }
    pausedAfterStorageError.current.delete(slotId)
    trusted.current.delete(slotId)
    updateDisplay(slotId, null)
    return true
  }

  const state = eligible && display?.slotId === slotId ? display : null
  return { backend, linked: Boolean(state?.linked), status: state?.status, busy, reserveManual, pauseForManual, completeManual, stop }
}
