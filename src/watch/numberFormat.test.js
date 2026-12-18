import { describe, expect, it } from 'vitest'
import { formatEnUs, installNumberFormat } from './numberFormat.js'

const SAMPLES = [
  0, -0, 1, 12, 999, 1000, 1234.5, 1234567.891, 0.5, 1.005, 2.675, 0.0001, 1e-7, 9.995, 99.995,
  999999.9999, 123456789012, 1e21, 2.5e-5, 1.45, -1.5, -0.4, 0.125, 7.0000001, 1e15 + 0.3,
]
const OPTIONS = [
  undefined,
  { maximumFractionDigits: 0 },
  { maximumFractionDigits: 2 },
  { minimumFractionDigits: 1, maximumFractionDigits: 1 },
  { minimumFractionDigits: 2, maximumFractionDigits: 2 },
  { minimumFractionDigits: 3, maximumFractionDigits: 3 },
]

describe('watch NumberFormat stand-in', () => {
  it('matches the real en-US Intl.NumberFormat', () => {
    for (const options of OPTIONS) {
      const real = new Intl.NumberFormat('en-US', options)
      for (const value of SAMPLES) expect([value, options, formatEnUs(value, options)]).toEqual([value, options, real.format(value)])
    }
  })

  it('handles values that are not finite', () => {
    const real = new Intl.NumberFormat('en-US')
    for (const value of [NaN, Infinity, -Infinity]) expect(formatEnUs(value)).toBe(real.format(value))
  })

  it('installs only where Intl is missing', () => {
    expect(installNumberFormat({ Intl: {} })).toBe(false)
    const scope = {}
    const saved = Number.prototype.toLocaleString
    try {
      expect(installNumberFormat(scope)).toBe(true)
      expect(new scope.Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(1234.56)).toBe('1,234.6')
      expect((1234.567).toLocaleString('en-US', { maximumFractionDigits: 2 })).toBe('1,234.57')
    } finally {
      Number.prototype.toLocaleString = saved // eslint-disable-line no-extend-native
    }
  })
})
