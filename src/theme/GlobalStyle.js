import { createGlobalStyle } from 'styled-components'
import { DARK_WEB_COLORS } from './darkWeb'

// Absorbs the former src/index.css + src/App.css: the box-sizing reset, base font + smoothing,
// the form-control `font: inherit` rule, and the page background — the last two now driven by
// theme tokens so the whole page repaints when the theme mode changes. Rendered once inside the
// app's ThemeProvider (see theme/index.jsx and App.jsx).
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
        linear-gradient(transparent 31px, color-mix(in srgb, ${props.theme.game.frame} 7%, transparent) 32px) 0 0 / 100% 32px fixed,
        linear-gradient(90deg, transparent 31px, color-mix(in srgb, ${props.theme.game.frame} 7%, transparent) 32px) 0 0 / 32px 100% fixed,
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
