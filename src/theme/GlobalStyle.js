import { createGlobalStyle } from 'styled-components'
import { DARK_WEB_COLORS } from './darkWeb'

// Absorbs the former src/index.css + src/App.css: the box-sizing reset, base font + smoothing,
// the form-control `font: inherit` rule, and the page background — the last two now driven by
// theme tokens so the whole page repaints when the theme mode changes. Rendered once inside the
// app's ThemeProvider (see theme/index.jsx and App.jsx).
// Game-style page texture under the backdrop glow: a faint 32px grid by default, CRT scanlines,
// a schematic dot grid, or nothing (`theme.game.pattern`). Each layer ends with a comma so it slots
// into the body background list ahead of the base color.
const backdropPattern = ({ frame, pattern = 'grid' }) => {
  const line = `color-mix(in srgb, ${frame} 7%, transparent)`
  if (pattern === 'none') return ''
  if (pattern === 'scanlines') return `repeating-linear-gradient(transparent 0 2px, color-mix(in srgb, ${frame} 9%, transparent) 2px 3px) fixed,`
  if (pattern === 'dots') return `radial-gradient(circle, color-mix(in srgb, ${frame} 16%, transparent) 1px, transparent 1.5px) 0 0 / 24px 24px fixed,`
  return `linear-gradient(transparent 31px, ${line} 32px) 0 0 / 100% 32px fixed,
        linear-gradient(90deg, transparent 31px, ${line} 32px) 0 0 / 32px 100% fixed,`
}

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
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

  button,
  input,
  textarea,
  select {
    font: inherit;
  }
`

export default GlobalStyle
