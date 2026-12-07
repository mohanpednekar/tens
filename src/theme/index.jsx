import './fonts' // side-effect import: registers the bundled @font-face rules (see fonts.js)
import GlobalStyle from './GlobalStyle'
import { breakpoints, buildTheme, DEFAULT_MODE, DEFAULT_THEME_STYLE, MODES, THEME_STYLE_IDS, THEME_STYLES, styledThemes, themes } from './tokens'
import { ThemeProvider as StyledThemeProvider } from 'styled-components'

export const getSystemThemeMode = () => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return DEFAULT_MODE
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export const resolveThemeMode = preference => {
  if (preference === 'light' || preference === 'dark') return preference
  return getSystemThemeMode()
}

// App-level theme provider. `mode` is the resolved light/dark palette; preference (system/light/dark)
// lives in Settings and `tens_theme_preference` (#140). `themeStyle` is the visual style (Tens by
// default — original colours with game chrome; Classic is the original flat look), from `tens_theme_style`.
export const ThemeProvider = ({ mode = DEFAULT_MODE, themeStyle = DEFAULT_THEME_STYLE, children }) => (
  <StyledThemeProvider theme={styledThemes[`${themeStyle}:${mode}`] ?? themes[mode] ?? themes[DEFAULT_MODE]}>
    {children}
  </StyledThemeProvider>
)

export { LayoutProvider, useLayoutClass, useViewportLayout } from './LayoutContext'
export { getLayoutClass, isSplitEligible, media, LAYOUT_CLASSES } from './layout'
export { gameOnly } from './game'
export { breakpoints, GlobalStyle, buildTheme, themes, MODES, DEFAULT_MODE, DEFAULT_THEME_STYLE, THEME_STYLES, THEME_STYLE_IDS }
