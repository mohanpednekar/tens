// en-US Intl.NumberFormat stand-in for JavaScript hosts without Intl (QuickJS on Apple Watch).
// Covers the options the game's formatters use: minimum/maximumFractionDigits with grouping.
// Like ICU it rounds the shortest decimal form of a number half away from zero, so 1.005 with
// two digits reads 1.01. numberFormat.test.js checks it against the real Intl.

const expand = value => {
  // Shortest round-trip decimal digits, without exponent notation.
  const [mantissa, exp = '0'] = String(value).split('e')
  const [int, frac = ''] = mantissa.split('.')
  const digits = int + frac
  const point = int.length + Number(exp)
  if (point <= 0) return { int: '0', frac: '0'.repeat(-point) + digits }
  if (point >= digits.length) return { int: digits + '0'.repeat(point - digits.length), frac: '' }
  return { int: digits.slice(0, point), frac: digits.slice(point) }
}

const increment = digits => {
  const out = digits.split('')
  for (let i = out.length - 1; i >= 0; i--) {
    if (out[i] !== '9') { out[i] = String(Number(out[i]) + 1); return out.join('') }
    out[i] = '0'
  }
  return '1' + out.join('')
}

const group = int => int.replace(/\B(?=(\d{3})+(?!\d))/g, ',')

export const formatEnUs = (input, { minimumFractionDigits, maximumFractionDigits } = {}) => {
  const value = Number(input)
  const min = minimumFractionDigits ?? 0
  const max = Math.max(min, maximumFractionDigits ?? Math.max(min, 3))
  if (Number.isNaN(value)) return 'NaN'
  const sign = value < 0 || Object.is(value, -0) ? '-' : ''
  if (!Number.isFinite(value)) return `${sign}∞`
  let { int, frac } = expand(Math.abs(value))
  if (frac.length > max) {
    const up = frac.charCodeAt(max) >= 53 // '5'
    frac = frac.slice(0, max)
    if (up) {
      const bumped = increment(int + frac)
      int = bumped.slice(0, bumped.length - max)
      frac = bumped.slice(bumped.length - max)
    }
  }
  frac = frac.replace(/0+$/, '')
  if (frac.length < min) frac = frac.padEnd(min, '0')
  int = int.replace(/^0+(?=\d)/, '')
  return `${sign}${group(int)}${frac ? `.${frac}` : ''}`
}

export const installNumberFormat = (scope = globalThis) => {
  if (typeof scope.Intl !== 'undefined') return false
  class NumberFormat {
    constructor(locale, options = {}) { this.options = { ...options } }
    format(value) { return formatEnUs(value, this.options) }
  }
  scope.Intl = { NumberFormat }
  // eslint-disable-next-line no-extend-native
  Number.prototype.toLocaleString = function toLocaleString(locale, options) { return formatEnUs(this, options) }
  return true
}
