import { createGlobalStyle } from 'styled-components'
import { DARK_WEB_COLORS } from './darkWeb'

// Absorbs the former src/index.css + src/App.css: the box-sizing reset, base font + smoothing,
// the form-control `font: inherit` rule, and the page background — the last two now driven by
// theme tokens so the whole page repaints when the theme mode changes. Rendered once inside the
// app's ThemeProvider (see theme/index.jsx and App.jsx).
// Game-style page texture under the backdrop glow: a faint 32px grid by default, CRT scanlines,
// a dot grid, diagonal candy stripes, rings of bubbles, scattered chips (in the heading
// colour), or nothing (`theme.game.pattern`). Each layer ends with a comma so it slots
// into the body background list ahead of the base color.
const backdropPattern = ({ frame, heading, pattern = 'grid' }) => {
  const line = `color-mix(in srgb, ${frame} 7%, transparent)`
  if (pattern === 'none') return ''
  if (pattern === 'scanlines') return `repeating-linear-gradient(transparent 0 2px, color-mix(in srgb, ${frame} 9%, transparent) 2px 3px) fixed,`
  if (pattern === 'dots') return `radial-gradient(circle, color-mix(in srgb, ${frame} 16%, transparent) 1px, transparent 1.5px) 0 0 / 24px 24px fixed,`
  if (pattern === 'stripes') return `repeating-linear-gradient(135deg, color-mix(in srgb, ${frame} 8%, transparent) 0 12px, transparent 12px 24px) fixed,`
  if (pattern === 'bubbles') {
    const ring = `color-mix(in srgb, ${frame} 18%, transparent)`
    return `radial-gradient(circle, transparent 5px, ${ring} 5.5px 6.5px, transparent 7px) 0 0 / 56px 56px fixed,
        radial-gradient(circle, transparent 2.5px, ${ring} 3px 3.8px, transparent 4.3px) 28px 30px / 56px 56px fixed,`
  }
  if (pattern === 'chips') {
    const chip = `color-mix(in srgb, ${heading} 16%, transparent)`
    return `radial-gradient(3px 2px, ${chip} 90%, transparent) 0 0 / 40px 40px fixed,
        radial-gradient(2px 3px, ${chip} 90%, transparent) 20px 26px / 40px 40px fixed,`
  }
  return `linear-gradient(transparent 31px, ${line} 32px) 0 0 / 100% 32px fixed,
        linear-gradient(90deg, transparent 31px, ${line} 32px) 0 0 / 32px 100% fixed,`
}

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    /* iPhone titles leave 6px of breathing room below the full system inset. */
    ${props => props.$iPhone && '--tens-phone-page-top: calc(env(safe-area-inset-top, 0px) + .375rem);'}
    margin: 0;
    font-family: ${props => props.theme.font.body};
    font-variant-numeric: ${props => props.theme.type.numeric};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${props => props.$darkWeb ? DARK_WEB_COLORS.page : props.theme.color.page};
    color: ${props => props.theme.color.text};
  }

  ${props => !props.$darkWeb && props.theme.game && `
    body {
      background:
        radial-gradient(120% 60% at 50% 0%, ${props.theme.game.backdrop[0]} 0%, transparent 70%) fixed,
        ${backdropPattern(props.theme.game)}
        ${props.theme.game.backdrop[1]};
    }
  `}

  ${props => props.$foldSingle && `
    html { background: ${props.$darkWeb ? DARK_WEB_COLORS.page : props.theme.color.page}; }
    body {
      /*
       * The physical left panel is the one with navigation. Give the shell
       * and body portals the same containing block so fixed HUD and overlays
       * stay on that panel, even with compact/bottom navigation.
       */
      --tens-fixed-width: var(--tens-primary-segment-width);
      width: var(--tens-fixed-width);
      height: 100dvh;
      overflow: hidden;
      contain: layout paint;
    }

  `}

  ${props => props.$maskedHinge && `
    body { --tens-primary-segment-width: env(viewport-segment-right 0 0, 100vw); }

    /* Keep the full input-blocking scrim; shift only its content area. The
       percentage uses the fixed containing block, already segment-width in
       the unpaired layout. Anchored, non-modal dialog popovers never opt in. */
    body :is([data-modal-viewport], [data-toast-viewport]) {
      padding-right: calc(var(--tens-modal-inline-padding, 1rem) + max(0px, calc(100% - var(--tens-primary-segment-width))));
    }

    body [data-notice-center] {
      inset-inline: auto;
      left: min(50%, calc(var(--tens-primary-segment-width) / 2));
      max-width: calc(var(--tens-primary-segment-width) - 2rem);
    }

    /* Keep viewport-centered top-layer dialogs on the primary side even when both panes remain visible. */
    body dialog:modal {
      right: calc(100vw - var(--tens-primary-segment-width));
      max-width: calc(var(--tens-primary-segment-width) - 2rem);
      margin-left: auto;
      margin-right: auto;
    }
  `}

  button,
  input,
  textarea,
  select {
    font: inherit;
  }
`

export default GlobalStyle
