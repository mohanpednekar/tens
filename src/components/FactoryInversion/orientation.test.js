import { describe, expect, it } from 'vitest'
import {
  followsDisplayInversion, readWebDeviceUpsideDown, readWebDisplayUpsideDown,
  requiresWebDisplayInversion,
} from 'components/FactoryInversion/orientation'

describe('Factory inversion routes', () => {
  it('never substitutes physical orientation for actual display rotation on a strict device', () => {
    expect(followsDisplayInversion({ strictDisplay: true, deviceUpsideDown: true, displayUpsideDown: false })).toBe(false)
    expect(followsDisplayInversion({ strictDisplay: true, deviceUpsideDown: false, displayUpsideDown: true })).toBe(true)
    expect(followsDisplayInversion({ strictDisplay: false, deviceUpsideDown: true, displayUpsideDown: false })).toBe(true)
  })
  it('recognizes native and desktop-class iPad browser identity without mistaking Mac for iPad', () => {
    expect(requiresWebDisplayInversion({ userAgent: 'iPad' })).toBe(true)
    expect(requiresWebDisplayInversion({ platform: 'MacIntel', maxTouchPoints: 5 })).toBe(true)
    expect(requiresWebDisplayInversion({ platform: 'MacIntel' })).toBe(false)
  })
  it('distinguishes an upright or landscape display from secondary portrait', () => {
    expect(readWebDisplayUpsideDown({ screen: { orientation: { type: 'portrait-secondary' } } })).toBe(true)
    expect(readWebDisplayUpsideDown({ screen: { orientation: { type: 'landscape-secondary' } }, orientation: 180 })).toBe(false)
    expect(readWebDisplayUpsideDown({ orientation: -180 })).toBe(true)
  })
  it('requires valid physical samples and excludes landscape, face-down and upright poses', () => {
    expect(readWebDeviceUpsideDown({ beta: null, gamma: null })).toBeNull()
    for (const [beta, gamma] of [[0, 0], [94, 0], [0, 88], [180, 0], [-179, 0], [-45, 0]]) {
      expect(readWebDeviceUpsideDown({ beta, gamma })).toBe(false)
    }
    for (const [beta, gamma] of [[-90, 0], [-75, -35], [-105, 35]]) {
      expect(readWebDeviceUpsideDown({ beta, gamma })).toBe(true)
    }
  })
})
