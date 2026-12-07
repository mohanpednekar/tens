import styled, { css, keyframes } from 'styled-components'
import { gameOnly } from 'theme/game'

// Semantic variant → theme color-token key. A small, closed vocabulary so callers can express
// *intent* ("this is the primary action", "this is dangerous") rather than picking a raw hex —
// see CLAUDE.md → "Theming"/"components/Button" for the full rationale. `prestige` resolves to
// `warn`, the token whose own palette comment already documents it as "prestige gold / caution".
// `plain` resolves to `text` — for a control whose enabled state should read as ordinary body
// text rather than an accent color (e.g. the tier row's Buy button, whose visual weight comes
// from its bold label/progress fill/pulse, not its text color).
const VARIANT_TOKEN = {
  primary: 'accent',
  success: 'good',
  prestige: 'warn',
  info: 'info',
  smart: 'violet',
  neutral: 'textMuted',
  ghost: 'textMuted',
  danger: 'danger',
  plain: 'text',
}

// `variant` (theme-driven) takes precedence over the older raw `color` prop, which stays
// supported — and is the only option — for every call site that hasn't migrated to a variant
// yet (see CLAUDE.md's Button entry: `color` is deprecated, not removed). A `variant` paired with
// `disabled` automatically resolves to `theme.color.disabled` instead of its normal token, so a
// caller expressing an affordability-style toggle (enabled → semantic color, disabled → muted)
// only needs to pass `variant` + `disabled` rather than also ternary-picking between the variant's
// token and `theme.color.disabled` by hand. Raw `color` callers get no such override — they keep
// full manual control of their disabled-state color, matching existing behavior.
const resolveColor = ({ variant, color, theme, disabled }) => {
  const tokenKey = variant && VARIANT_TOKEN[variant]
  if (!tokenKey) return color
  return disabled ? theme.color.disabled : theme.color[tokenKey]
}

// Named CSS-keyword colors still reaching this component via the legacy `color` prop (e.g.
// `white`) don't parse as hex, so they get a small fallback table; every theme token color is a
// hex string, so resolveColor's output always hits the hexToRgb path below regardless of variant
// or theme mode — this is what makes the glow "work for every variant in both themes" without
// hardcoding a triple per token.
const NAMED_GLOW_RGB = {
  white: '255, 255, 255',
  darkgrey: '169, 169, 169',
}

const hexToRgb = hex => {
  const normalized = hex.replace('#', '')
  const full = normalized.length === 3 ? normalized.split('').map(c => c + c).join('') : normalized
  const value = parseInt(full, 16)
  return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`
}

const getGlowRgb = color => {
  if (!color) return '255, 255, 255'
  return color.startsWith('#') ? hexToRgb(color) : (NAMED_GLOW_RGB[color] ?? '255, 255, 255')
}

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: 0 0 8px 2px rgba(var(--glow-rgb), 0.55); }
`

// Game styles keep the chunky "depth" ledge under the button while it pulses.
const gamePulse = keyframes`
  0%, 100% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 10px 2px rgba(var(--glow-rgb), 0.6); }
`

// Game-style chrome (theme.game set — never in Classic): a beveled face with a solid ledge under
// it (the button's own color, darkened) that the button sinks into when pressed, a slightly
// rounder 2px frame, and a faint top sheen layered over whatever fill (plain or progress) is set.
const gameButton = gameOnly`
  --game-bevel: inset 0 1px 0 ${p => p.theme.game.bevelHigh};
  --game-ledge: color-mix(in srgb, ${p => resolveColor(p) ?? p.theme.color.borderStrong} 45%, ${p => p.theme.game.depth});
  border-width: 2px;
  border-radius: ${p => p.theme.game.corner ?? '9px'};
  background-image: ${p => (p.$progress == null && p.$secondaryProgress == null
    ? `linear-gradient(to bottom, ${p.theme.game.bevelHigh}, transparent 60%)`
    : null)};
  box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge);
  animation: ${p => (p.$pulse && !p.disabled ? css`${gamePulse} 1.8s ease-in-out infinite` : 'none')};
  transition: filter 0.15s ease, transform 0.06s ease, box-shadow 0.06s ease;

  &:disabled {
    box-shadow: var(--game-bevel), 0 2px 0 var(--game-ledge);
  }

  &:active:not(:disabled) {
    transform: translateY(3px);
    box-shadow: var(--game-bevel), 0 0 0 var(--game-ledge);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const clampPercent = value => Math.min(100, Math.max(0, value ?? 0))

// Renders $progress/$secondaryProgress as a two-stop gradient fill painted behind the
// button's own text — a live "how close am I" meter on the control itself rather than a
// separate bar. Absent both props this contributes nothing and the button stays flat.
// Disabled buttons always render their text in a muted/disabled color; a full-strength fill
// would drag that text's contrast below WCAG AA (measured ~2.6:1 at the normal alpha), so
// disabled fills use a much lower alpha that keeps disabled text >=4.5:1 against the blended
// background. Defaults (when a caller passes neither prop) fall back to the `good`/`warn`
// tokens — the same semantic pairing the old `#4ade80`/`#fbbf24` hardcoded defaults stood in for.
// Exported so bespoke, non-Button styled components (e.g. ByteFoundryPage's own big TapArea) can
// apply the same progress-fill convention without duplicating this gradient math.
export const progressFill = ({ disabled, $progress, $secondaryProgress, $progressColor, $secondaryProgressColor, theme }) => {
  if ($progress == null && $secondaryProgress == null) return null
  const progressColor = $progressColor ?? theme.color.good
  const secondaryProgressColor = $secondaryProgressColor ?? theme.color.warn
  const primaryAlpha = disabled ? '20' : '61'
  const secondaryAlpha = disabled ? '20' : '52'
  // The fill's stops come from --fill-start/--fill-end, set inline by withProgressVars, so a
  // ticking progress value only changes an inline style and never mints a new CSS class.
  return css`
    background: linear-gradient(
      to right,
      ${progressColor}${primaryAlpha} 0%,
      ${progressColor}${primaryAlpha} var(--fill-start, 0%),
      ${secondaryProgressColor}${secondaryAlpha} var(--fill-start, 0%),
      ${secondaryProgressColor}${secondaryAlpha} var(--fill-end, 0%),
      transparent var(--fill-end, 0%),
      transparent 100%
    ), ${theme.color.surfaceSunken};
  `
}

// styled-components `.attrs` helper that pairs with progressFill: puts the clamped fill stops on
// the element's inline style. Anything that uses progressFill must also use this.
export const withProgressVars = ({ style, $progress, $secondaryProgress }) => {
  if ($progress == null && $secondaryProgress == null) return { style }
  const start = clampPercent($progress)
  const end = clampPercent(start + ($secondaryProgress ?? 0))
  return { style: { ...style, '--fill-start': `${start}%`, '--fill-end': `${end}%` } }
}

// Disabled state is signaled by color (every caller pairs `disabled` with a muted/disabled
// `color` or `variant`) and cursor alone, deliberately NOT by dimming overall opacity — group
// opacity blends both the text and its background toward the same backdrop, which compresses
// their contrast ratio no matter how light the text color is (measured: disabled-color text on a
// disabled button already fell to ~3.2:1 at the previous opacity:0.6, below WCAG AA, even with no
// progress fill involved).
const Button = styled.button.withConfig({
  shouldForwardProp: prop => prop !== 'variant',
}).attrs(withProgressVars)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95em;
  font-weight: 600;
  margin: 0;
  padding: 0.5em 0.9em;
  border-radius: 6px;
  color: ${resolveColor};
  border: 1.5px solid ${resolveColor};
  background: ${props => props.theme.color.surfaceSunken};
  ${progressFill}
  cursor: ${props => (props.disabled ? 'not-allowed' : 'pointer')};
  --glow-rgb: ${props => getGlowRgb(resolveColor(props))};
  animation: ${props => (props.$pulse && !props.disabled ? css`${pulse} 1.8s ease-in-out infinite` : 'none')};
  transition: filter 0.15s ease, transform 0.05s ease;

  &:hover:not(:disabled) {
    filter: brightness(1.25);
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid ${resolveColor};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  ${gameButton}
`

// A button's leading icon glyph, pinned to a fixed-width flex slot on the left — paired with
// ButtonLabel (flex: 1, centered) so the icon never drifts with the label's length while the
// label itself still reads as centered in the remaining space, rather than the whole string
// (icon included) sliding left/right together as one block.
export const ButtonIcon = styled.span.attrs({
  'aria-hidden': true,
})`
  flex: 0 0 auto;
`

export const ButtonLabel = styled.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`

// Splits a button's compact visible text ("🛒 Lv.10 $100") into a fixed-position ButtonIcon and
// a centered ButtonLabel at the first space — but only when the text actually starts with an icon
// glyph (anything that isn't a letter/digit/currency/bracket). Plain-word labels ("Redeem code",
// "Ascend Era…") stay one centered ButtonLabel; splitting them at the first word used to push that
// word to the far left and leave a wide gap ("Dummy      checkout (free)").
//
// `children` is an array whenever the caller's JSX mixes literal text with an embedded
// {expression}; plain string/number segments are joined with '' (not Array#toString's commas).
// Element children (e.g. <Money>) are rendered as-is inside one ButtonLabel — stringifying them
// printed "[object Object]".
const ICON_START = /^[^\p{L}\p{N}$€£(\[{"'“‘…+\-−×]/u

export const ButtonContent = ({ children }) => {
  const parts = Array.isArray(children) ? children : [children]
  const allText = parts.every(part => typeof part === 'string' || typeof part === 'number')
  if (!allText) return <ButtonLabel>{children}</ButtonLabel>
  const text = parts.join('')
  const spaceIndex = text.indexOf(' ')
  if (spaceIndex === -1 || !ICON_START.test(text)) return <ButtonLabel>{text}</ButtonLabel>
  return (
    <>
      <ButtonIcon>{text.slice(0, spaceIndex + 1)}</ButtonIcon>
      <ButtonLabel>{text.slice(spaceIndex + 1)}</ButtonLabel>
    </>
  )
}

// Visually hidden (clip-rect, not display/visibility) so an element can carry real
// accessibility semantics (a role="progressbar", or supplementary descriptive text via
// aria-describedby) without a second, separately-positioned visible node.
export const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`

export default Button
