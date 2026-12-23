let playing = false
let revision = 0
let activeMs = 0
let lastSample = Date.now()

// Sample active wall time at every transition and tick. A backwards clock jump resets
// the anchor, and ad time is never accumulated, even when browser timers are suspended.
const sample = now => {
  if (!playing) activeMs += Math.max(0, now - lastSample)
  lastSample = now
}
export const setWebAdPlaying = (next, now = Date.now()) => {
  sample(now)
  if (playing === next) return
  playing = next
  revision++
}
export const webAdPauseState = (now = Date.now()) => {
  sample(now)
  return { playing, revision, activeMs }
}

// Hide only application siblings while the SDK's separate body-level overlay is active.
export const isolateAppWhileAdPending = modal => {
  const root = modal.closest('#root')
  if (!root) return () => {}
  const saved = []
  let branch = modal
  while (branch !== root && branch.parentElement) {
    for (const element of branch.parentElement.children) {
      if (element === branch || !(element instanceof HTMLElement)) continue
      saved.push([element, element.hasAttribute('inert')])
      element.setAttribute('inert', '')
    }
    branch = branch.parentElement
  }
  return () => {
    for (const [element, wasInert] of saved) {
      if (!wasInert) element.removeAttribute('inert')
    }
  }
}
