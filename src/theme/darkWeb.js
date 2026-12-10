// Separate from the player's normal light/dark palette. Only the Dark web pane
// and, when it is the primary pane, the surrounding chrome use this palette.
export const DARK_WEB_COLORS = {
  page: '#241539',
  surface: '#201631',
  surfaceRaised: '#2d1e46',
  surfaceSunken: '#32224e',
  border: '#50386e',
  borderStrong: '#715391',
  text: '#ece8ff',
  textMuted: '#c3b4dd',
  textFaint: '#a99ac4',
  accent: '#c9aaff',
  warn: '#c9aaff',
  good: '#7ee0a3',
}

export const DARK_WEB_BACKGROUND = `linear-gradient(145deg, #372052 0, ${DARK_WEB_COLORS.page} 28rem)`
// The Dark web keeps its own look in every theme style, so game chrome is switched off there.
export const withDarkWebColors = theme => ({ ...theme, game: null, color: { ...theme.color, ...DARK_WEB_COLORS } })
export const withDarkWebMonospace = theme => ({
  ...withDarkWebColors(theme),
  font: { ...theme.font, display: theme.font.mono, body: theme.font.mono },
})
