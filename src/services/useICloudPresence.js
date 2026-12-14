import { useCallback, useEffect, useRef, useState } from 'react'
import { getActiveSlotId, isDevModeActive } from 'game/storage'
import { readSandboxSession } from 'game/sandboxStorage'
import { loadICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { isICloudBackupPlatform, loadICloudBackup } from 'services/iCloudBackup'

const HEARTBEAT = 30_000
const RETRY = 5_000
const identity = () => {
  if (!isICloudBackupPlatform() || isDevModeActive() || readSandboxSession()) return null
  const slotId = getActiveSlotId()
  const accountToken = loadICloudSyncCheckpoint(slotId)?.base.accountToken
  return accountToken ? { slotId, accountToken } : null
}

export const useICloudPresence = (initiallyLinked = false) => {
  const [blocked, setBlocked] = useState(false)
  const [ready, setReady] = useState(!initiallyLinked)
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
          previous = null
          await backend.foreground({ ...leave, active: false }).catch(() => {})
        }
        if (!current || document.visibilityState === 'hidden') return
        const presence = await backend.foreground({ ...current, active: true })
        if (disposed || document.visibilityState === 'hidden' || !same(current, identity())) {
          if (!presence?.otherActive) await backend.foreground({ ...current, active: false }).catch(() => {})
          return
        }
        blockedLast = Boolean(presence?.otherActive)
        previous = blockedLast ? null : current
        if (blockedLast) interval = RETRY
        setBlocked(blockedLast)
      } catch {
        // Do not mistake a transient network error for proof the other device
        // has closed. Offline startup still works if no peer was confirmed.
        if (blockedLast) interval = RETRY
      } finally {
        pending = false
        if (!disposed) {
          setReady(true)
          timer = window.setTimeout(run, interval)
        }
      }
    }
    ref.current = run
    void run()
    const startupTimeout = window.setTimeout(() => setReady(true), 2500)
    document.addEventListener('visibilitychange', run)
    window.addEventListener('online', run)
    return () => {
      disposed = true
      ref.current = null
      window.clearTimeout(timer)
      window.clearTimeout(startupTimeout)
      document.removeEventListener('visibilitychange', run)
      window.removeEventListener('online', run)
    }
  }, [])
  return { blocked, ready, retry }
}
