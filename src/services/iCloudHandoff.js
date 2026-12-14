// The current device can play offline, but only a verified foreground owner
// can publish automatic snapshots. A reader never runs the live game engine.
export const ICLOUD_BEFORE_RELEASE = 'tens-icloud-before-release'
export const ICLOUD_FOREGROUND_CHANGED = 'tens-icloud-foreground-changed'
let owner = null

export const ownsICloudForeground = (slotId, accountToken) =>
  owner?.slotId === slotId && owner?.accountToken === accountToken

export const setICloudForeground = value => {
  if (owner?.slotId === value?.slotId && owner?.accountToken === value?.accountToken) return
  owner = value
  window.dispatchEvent(new Event(ICLOUD_FOREGROUND_CHANGED))
}

export const flushICloudBeforeRelease = async (slotId, timeoutMs = 3500) => {
  const pending = []
  window.dispatchEvent(new CustomEvent(ICLOUD_BEFORE_RELEASE, {
    detail: { slotId, waitUntil: promise => pending.push(promise) },
  }))
  if (!pending.length) return false
  let timer
  try {
    const result = await Promise.race([Promise.allSettled(pending), new Promise(resolve => {
      timer = window.setTimeout(() => resolve(null), timeoutMs)
    })])
    return result?.every(entry => entry.status === 'fulfilled' && entry.value === true) ?? false
  } finally {
    window.clearTimeout(timer)
  }
}
