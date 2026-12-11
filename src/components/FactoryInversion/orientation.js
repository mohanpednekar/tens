export const FACTORY_INVERSION_HOLD_MS = 10_000

export function followsDisplayInversion({ strictDisplay, displayUpsideDown, deviceUpsideDown }) {
  return displayUpsideDown || (!strictDisplay && deviceUpsideDown)
}

export function readWebDisplayUpsideDown({ screen, orientation } = window) {
  const type = screen?.orientation?.type
  if (type) return type === 'portrait-secondary'
  // Older Safari exposes the current interface angle on window.
  return Math.abs(orientation) === 180
}

export function readWebDeviceUpsideDown({ beta, gamma }) {
  if (!Number.isFinite(beta) || !Number.isFinite(gamma)) return null
  // Require an inverted portrait hold, not landscape or merely face down.
  return Math.abs(beta) >= 150 && Math.abs(gamma) <= 30
}

export function requiresWebDisplayInversion({ userAgent = '', platform = '', maxTouchPoints = 0 }) {
  return /iPad/i.test(userAgent) || (platform === 'MacIntel' && maxTouchPoints > 1)
}
