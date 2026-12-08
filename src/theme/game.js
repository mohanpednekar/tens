import { css } from 'styled-components'

// Game-style chrome helpers. `theme.game` is null for the Classic style, so anything wrapped in
// `gameOnly` contributes no CSS there and the original look renders unchanged; game styles
// (Tens — the default — plus the others in theme/tokens.js THEME_STYLES) fill it with frame/glow/bevel colors.
export const gameOnly = (...args) => props => (props.theme.game ? css(...args) : null)

// A framed game panel: a two-tone frame (style frame color over the surface), an inner top bevel
// highlight, a darker lower bevel and a soft drop shadow. Used by StatCard (so every card/tier row
// picks it up) and the bespoke dialog/overlay cards.
// The `gloss` sheen at the top of a panel: frame and white percentages per mode. Dark mode keeps it
// faint so accent/status text near a panel's top edge stays AA (audited in tokens.contrast.test.js).
export const GLOSS = { light: { frame: 14, white: 20 }, dark: { frame: 10, white: 4 } }

export const gamePanel = gameOnly`
  border: ${p => p.theme.game.frameWidth ?? '1.5px'} solid color-mix(in srgb, ${p => p.theme.game.frame} 55%, ${p => p.theme.color.border});
  border-radius: ${p => p.theme.game.corner ?? p.theme.radius.lg};
  background-image: ${p => (p.theme.game.edge ? `${p.theme.game.edge}, ` : '')}linear-gradient(
    to bottom,
    ${p => (p.theme.game.gloss
    ? `color-mix(in srgb, ${p.theme.game.frame} ${GLOSS[p.theme.mode].frame}%, color-mix(in srgb, white ${GLOSS[p.theme.mode].white}%, transparent)), transparent 1.4rem`
    : `color-mix(in srgb, ${p.theme.game.frame} 9%, transparent), transparent 2.5rem`)}
  );
  ${p => p.theme.game.edge && 'background-size: 100% 2px, auto; background-repeat: no-repeat;'}
  box-shadow:
    inset 0 1px 0 ${p => p.theme.game.bevelHigh},
    inset 0 -2px 0 ${p => p.theme.game.bevelLow},
    0 4px 14px ${p => p.theme.game.depth};
`
