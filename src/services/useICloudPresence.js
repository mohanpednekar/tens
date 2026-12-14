import { useCallback, useEffect, useRef, useState } from 'react'
import { getActiveSlotId, isDevModeActive } from 'game/storage'
import { readSandboxSession } from 'game/sandboxStorage'
import { loadICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { flushICloudBeforeRelease, setICloudForeground } from 'services/iCloudHandoff'
import { isICloudBackupPlatform, loadICloudBackup } from 'services/iCloudBackup'

const HEARTBEAT = 30_000
const RETRY = 3_000
const identity = () => {
  if (!isICloudBackupPlatform() || isDevModeActive() || readSandboxSession()) return null
  const slotId = getActiveSlotId()
  const accountToken = loadICloudSyncCheckpoint(slotId)?.base.accountToken
  return accountToken ? { slotId, accountToken } : null
}

export const useICloudPresence = (initiallyLinked = false) => {
  const [blocked, setBlocked] = useState(false)
  const [ready, setReady] = useState(!initiallyLinked)
  const [sleeping, setSleeping] = useState(false)
  const [resumeEpoch, setResumeEpoch] = useState(0)
  const ref = useRef(null)
  const retry = useCallback(() => ref.current?.(), [])
  useEffect(() => {
    if (!isICloudBackupPlatform()) {
      setReady(true)
      return undefined
    }
    let disposed = false
    let timer
    let pending = false
    let previous = null
    let blockedLast = false
    let slept = document.visibilityState === 'hidden' && Boolean(identity())
    let resumeTimeout
    const same = (a, b) => a?.slotId === b?.slotId && a?.accountToken === b?.accountToken
    const run = async () => {
      if (disposed || pending) return
      window.clearTimeout(timer)
      pending = true
      let interval = HEARTBEAT
      try {
        const backend = await loadICloudBackup()
        const current = identity()
        if (disposed || !backend?.foreground) return
        if (previous && (!same(previous, current) || document.visibilityState === 'hidden')) {
          const leave = previous
          const flushed = !same(previous, current) || await flushICloudBeforeRelease(leave.slotId)
          if (!same(previous, current) || document.visibilityState === 'hidden') {
            previous = null
            setICloudForeground(null)
            slept = document.visibilityState === 'hidden'
            if (slept && !disposed) setSleeping(true)
            // An unconfirmed flush must not hand the next device an older
            // shared copy as if the handoff succeeded. Let the lease expire.
            if (flushed) await backend.foreground({ ...leave, active: false }).catch(() => {})
          }
        }
        if (!current || document.visibilityState === 'hidden') return
        const presence = await backend.foreground({ ...current, active: true })
        if (disposed || document.visibilityState === 'hidden' || !same(current, identity())) {
          if (!presence?.otherActive) await backend.foreground({ ...current, active: false }).catch(() => {})
          return
        }
        blockedLast = Boolean(presence?.otherActive)
        previous = blockedLast ? null : current
        setICloudForeground(previous)
        if (blockedLast) interval = RETRY
        setBlocked(blockedLast)
      } catch {
        // Do not mistake a transient network error for proof the other device
        // has closed. Offline startup still works if no peer was confirmed.
        setICloudForeground(null)
        interval = RETRY
      } finally {
        pending = false
        if (!disposed) {
          setReady(true)
          if (document.visibilityState !== 'hidden') {
            slept = false
            setSleeping(false)
            window.clearTimeout(resumeTimeout)
          }
          timer = window.setTimeout(run, interval)
        }
      }
    }
    ref.current = run
    void run()
    const startupTimeout = window.setTimeout(() => setReady(true), 2500)
    const visibility = () => {
      if (document.visibilityState === 'hidden' && identity()) slept = true
      if (slept && document.visibilityState !== 'hidden') {
        slept = false
        setResumeEpoch(epoch => epoch + 1)
        // Mark the recheck synchronously on resume, even if iOS suspended us
        // before the async flush or lease release could complete.
        setSleeping(true)
        setReady(false)
        window.clearTimeout(resumeTimeout)
        resumeTimeout = window.setTimeout(() => { setSleeping(false); setReady(true) }, 2500)
      }
      void run()
    }
    const pageHide = () => { if (identity()) slept = true }
    const pageShow = event => { if (event.persisted) visibility() }
    document.addEventListener('visibilitychange', visibility)
    window.addEventListener('pagehide', pageHide)
    window.addEventListener('pageshow', pageShow)
    window.addEventListener('online', run)
    return () => {
      disposed = true
      ref.current = null
      window.clearTimeout(timer)
      window.clearTimeout(startupTimeout)
      window.clearTimeout(resumeTimeout)
      document.removeEventListener('visibilitychange', visibility)
      window.removeEventListener('pagehide', pageHide)
      window.removeEventListener('pageshow', pageShow)
      window.removeEventListener('online', run)
    }
  }, [])
  return { blocked, ready, retry, sleeping, resumeEpoch }
}
