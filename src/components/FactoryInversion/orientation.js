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
  // In the DeviceOrientation Z-X′-Y″ convention, sin(beta) is the world-up
  // component of the device's top (+Y) axis. Require it to point within 30°
  // of world-down, excluding face-up, face-down and landscape holds.
  return Math.sin(beta * Math.PI / 180) <= -Math.sqrt(3) / 2
}

export function requiresWebDisplayInversion({ userAgent = '', platform = '', maxTouchPoints = 0 }) {
  return /iPad/i.test(userAgent) || (platform === 'MacIntel' && maxTouchPoints > 1)
}
