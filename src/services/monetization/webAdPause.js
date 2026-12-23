let playing = false
let revision = 0

export const setWebAdPlaying = next => {
  if (playing !== next) {
    playing = next
    revision++
  }
}
export const webAdPauseState = () => ({ playing, revision })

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
