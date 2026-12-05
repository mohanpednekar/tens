import { BITS_PER_BYTE, BYTES_ID, MONEY_ID, RESOURCE_SYMBOL } from '../layers.js'
import { clampNonNegative } from './core.js'

// Number/currency display formatters — moved verbatim out of engine.js (issue #1274, slice 2; the Data
// Lake cluster had 12 outbound edges into Storage/Reclamation, so this fully leaf block went instead).
// Leaf module: depends only on layers.js and core.js, never on engine.js. engine.js re-exports the
// originally-public names; `formatAmount` is also imported back for engine-internal use.

// Cached at module scope — Intl.NumberFormat construction is relatively expensive and these
// run many times per render/tick.
const plainNumberFormatter = new Intl.NumberFormat('en-US')
const currencyNumberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

// Values at/above this switch from plain comma-grouped digits to exponential notation
// (e.g. "6.5e13") for readability, shared by formatAmount and formatCurrency.
const EXPONENTIAL_NOTATION_THRESHOLD = 10_000 // i.e. plain digits up to 9,999

// Mantissa truncated to 3 decimals (never rounded up) so an exponential display never overstates
// a balance — 19,999 b reads 1.999e4 b, not a misleading 2e4 b beside a 2e4 b cost. A tiny relative
// nudge first absorbs float error from computed powers of ten (getTierCost's `10 ** k` can land on
// 9.999999999999999e82), which must still read 1e83 — not 9.999e82 (and not ICU trunc's malformed
// 0.099e84). Done by hand rather than Intl's `roundingMode: 'trunc'` for exactly that reason. The
// "never overstates" guarantee holds to float precision only: an integer within ~1e-12 (relative) of
// a power of ten, e.g. 999,999,999,999, reads 1e12. The Bits→Bytes snap below is wider: a mantissa
// within EXPONENTIAL_BYTE_MANTISSA_TOLERANCE (1e-9 absolute) of 8 reads as the clean 1eN B.
const SCIENTIFIC_MANTISSA_DECIMALS = 1000
const SCIENTIFIC_FLOAT_NUDGE = 1 + 1e-12
const formatScientific = value => {
  let exponent = Math.floor(Math.log10(value))
  let mantissa = (value / 10 ** exponent) * SCIENTIFIC_FLOAT_NUDGE
  if (mantissa >= 10) { mantissa /= 10; exponent += 1 }
  if (mantissa < 1) { mantissa *= 10; exponent -= 1 }
  const truncated = Math.floor(mantissa * SCIENTIFIC_MANTISSA_DECIMALS) / SCIENTIFIC_MANTISSA_DECIMALS
  return `${Number(truncated.toFixed(3))}e${exponent}`
}

export const formatAmount = value => {
  const safeValue = clampNonNegative(value)

  if (safeValue < EXPONENTIAL_NOTATION_THRESHOLD) return plainNumberFormatter.format(safeValue)
  return formatScientific(safeValue)
}

// A Bits amount at/above the exponential threshold whose scientific mantissa is exactly
// BITS_PER_BYTE (8) is an exact whole-Byte figure at a clean power of ten — e.g. 8e6 bits is
// exactly 1e6 Bytes, no precision lost dividing by 8 — so it reads more naturally converted to
// Bytes ("1e6 B") than left as an arbitrary-looking bit count ("8e6 b"). Any other mantissa is
// left in Bits as-is, since dividing an arbitrary mantissa by 8 wouldn't land on an equally clean
// figure. See docs/DESIGN_HISTORY.md.
const EXPONENTIAL_BYTE_MANTISSA_TOLERANCE = 1e-9
const formatAsCleanBytesIfExactMultiple = safeValue => {
  const exponent = Math.floor(Math.log10(safeValue))
  const mantissa = safeValue / 10 ** exponent
  if (Math.abs(mantissa - BITS_PER_BYTE) > EXPONENTIAL_BYTE_MANTISSA_TOLERANCE) return null
  // The mantissa is within tolerance of 8, so the Byte figure is a clean power of ten; snap to it
  // (dividing the raw value can land a hair below, e.g. 9.99999999e91, and truncate to 9.999e91).
  return `${formatScientific(10 ** exponent)} ${RESOURCE_SYMBOL(BYTES_ID)}`
}

// Comma-grouped currency string below the threshold, exponential above it (same threshold and
// notation as formatAmount) — money can reach 100+ digit balances near the Googol prestige
// requirement, so it can't stay full-digit forever. Floors rather than rounds so a displayed
// amount never overstates the actual spendable balance (e.g. a fractional 1.6 balance from a
// non-integer tick shows as "1 b", not a misleading "2 b"). Suffixed with the base currency's own
// symbol (RESOURCE_SYMBOL(MONEY_ID), "b") rather than a hardcoded "$" prefix — except in the
// exponential range, where an exact-multiple-of-8 mantissa renders converted to Bytes instead (see
// formatAsCleanBytesIfExactMultiple above).
export const formatCurrency = value => {
  const safeValue = Math.floor(clampNonNegative(value))
  const symbol = RESOURCE_SYMBOL(MONEY_ID)
  if (safeValue < EXPONENTIAL_NOTATION_THRESHOLD) return `${currencyNumberFormatter.format(safeValue)} ${symbol}`
  return formatAsCleanBytesIfExactMultiple(safeValue) ?? `${formatScientific(safeValue)} ${symbol}`
}

// Whole-Byte amounts (a Bytes-unit amount — 8 Bits each, see BYTES_ID) — same rounding/exponential rules as
// formatCurrency, suffixed with uppercase "B" via RESOURCE_SYMBOL(BYTES_ID).
export const formatBytes = value => {
  const safeValue = Math.floor(clampNonNegative(value))
  const symbol = RESOURCE_SYMBOL(BYTES_ID)
  return safeValue < EXPONENTIAL_NOTATION_THRESHOLD
    ? `${currencyNumberFormatter.format(safeValue)} ${symbol}`
    : `${formatScientific(safeValue)} ${symbol}`
}

// Money (Bits) balance below which this switches out to formatCurrency's raw Bits display — 8000
// bits, exactly 1000 Bytes (BITS_PER_BYTE), the same real-Byte threshold Disks' own SI B/KB/MB/…
// scale considers "1 KB" (see getSiByteUnit). Below this a Bytes reading would round to 0 or read
// as an unhelpfully tiny fraction, so Bits stays the more legible unit until there's at least a
// full Byte's worth of KB to show.
const MONEY_BYTES_DISPLAY_THRESHOLD = 8000

// MainPage's own main balance readout (MoneyHero) only — every other formatCurrency call (costs,
// production rates, the Prestige-threshold overlay) keeps showing Bits, its actual priced/spent
// denomination. Once the balance itself reaches MONEY_BYTES_DISPLAY_THRESHOLD, the headline number
// reads more naturally converted into whole Bytes (÷ BITS_PER_BYTE, floored — same "never overstate"
// rounding formatCurrency itself uses) than as an ever-growing raw bit count.
export const formatMoneyBalance = value => {
  const safeValue = Math.floor(clampNonNegative(value))
  if (safeValue < MONEY_BYTES_DISPLAY_THRESHOLD) return formatCurrency(safeValue)
  const bytes = Math.floor(safeValue / BITS_PER_BYTE)
  return bytes < EXPONENTIAL_NOTATION_THRESHOLD
    ? `${currencyNumberFormatter.format(bytes)} B`
    : `${formatScientific(bytes)} B`
}

