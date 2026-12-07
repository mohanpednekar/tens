import { getContrastRatio, AA_LARGE_TEXT, AA_NORMAL_TEXT, AA_UI_COMPONENT } from './contrast'
import { MODES, THEME_STYLE_IDS, buildTheme } from './tokens'

// Every theme style (Classic + the game styles) in both modes must pass the same audit.
const VARIANTS = THEME_STYLE_IDS.flatMap(style => MODES.map(mode => [style, mode]))

// AA audit for the design-token color pairs actually rendered as plain (unblended) text/UI
// surfaces in the tier row (see #138's "Both themes AA" acceptance criterion) plus the
// foundational body text/page pairing every surface descends from. Deliberately excludes Button's
// progress-fill states — those blend a token color at a tuned alpha over `surfaceSunken` and are
// already validated by the alpha choices documented next to `progressFill` in
// `src/components/Button/index.jsx`; recomputing that blended contrast here would duplicate that
// reasoning rather than testing a plain token pair.
describe('theme token AA contrast', () => {
  // Normal text (WCAG 4.5:1): body copy, tier names, owned labels, production figures, and
  // unblended button text/borders (Button's `color`/`border` share one value).
  const normalTextPairs = {
    'text on page (GlobalStyle body text)': ['text', 'page'],
    'text on surface (StatCard / tier row default text)': ['text', 'surface'],
    'textMuted on surface (owned/production labels, details list)': ['textMuted', 'surface'],
    'text on surfaceRaised (prestige full-screen card body)': ['text', 'surfaceRaised'],
    'textMuted on surfaceRaised (prestige overlay copy)': ['textMuted', 'surfaceRaised'],
    'good on surface (semantic positive / affordability accents)': ['good', 'surface'],
    'text on surfaceSunken (unblended Buy/Upgrade button text)': ['text', 'surfaceSunken'],
    'good on surfaceSunken (unblended tickspeed-upgrade button text)': ['good', 'surfaceSunken'],
    'warn on surfaceSunken (prestige button text)': ['warn', 'surfaceSunken'],
    'violet on surfaceSunken (unblended XP-consume button text)': ['violet', 'surfaceSunken'],
  }

  test.each(Object.entries(normalTextPairs))('%s meets 4.5:1 in both themes', (_label, [fg, bg]) => {
    for (const [style, mode] of VARIANTS) {
      const c = buildTheme(mode, style).color
      expect({ style, mode, ratio: getContrastRatio(c[fg], c[bg]) >= AA_NORMAL_TEXT }).toEqual({ style, mode, ratio: true })
    }
  })

  const largeTextPairs = {
    'warn on surfaceRaised (prestige overlay h2 — type.scale.xl, bold)': ['warn', 'surfaceRaised'],
  }

  test.each(Object.entries(largeTextPairs))('%s meets 3:1 in both themes', (_label, [fg, bg]) => {
    for (const [style, mode] of VARIANTS) {
      const c = buildTheme(mode, style).color
      expect({ style, mode, ratio: getContrastRatio(c[fg], c[bg]) >= AA_LARGE_TEXT }).toEqual({ style, mode, ratio: true })
    }
  })

  // Non-text UI components (WCAG 1.4.11, 3:1): the per-tier accent stripe (decorative scanability
  // only, never carries text) and the autobuyer-status badge icon (redundant with $dimmed opacity
  // and an aria-label — not the sole way the state is conveyed).
  it('every tierAccents hue meets 3:1 against surface in both themes', () => {
    for (const [style, mode] of VARIANTS) {
      const theme = buildTheme(mode, style)
      for (const hex of theme.tierAccents) {
        expect({ style, mode, hex, ok: getContrastRatio(hex, theme.color.surface) >= AA_UI_COMPONENT }).toEqual({ style, mode, hex, ok: true })
      }
    }
  })

  it('warn on surface meets 3:1 in both themes (PpUpgradeBadge paused-state icon)', () => {
    for (const [style, mode] of VARIANTS) {
      const c = buildTheme(mode, style).color
      expect({ style, mode, ok: getContrastRatio(c.warn, c.surface) >= AA_UI_COMPONENT }).toEqual({ style, mode, ok: true })
    }
  })

  // Game styles also render accent text (primary buttons, active nav) on their own surfaces.
  test.each([['accent', 'surface'], ['accent', 'surfaceSunken'], ['textMuted', 'surfaceSunken']])('%s on %s meets 4.5:1 in every game style', (fg, bg) => {
    for (const [style, mode] of VARIANTS.filter(([style]) => style !== 'classic')) {
      const c = buildTheme(mode, style).color
      expect({ style, mode, ratio: Number(getContrastRatio(c[fg], c[bg]).toFixed(2)) >= AA_NORMAL_TEXT }).toEqual({ style, mode, ratio: true })
    }
  })
})
