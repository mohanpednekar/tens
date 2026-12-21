import { getContrastRatio, AA_LARGE_TEXT, AA_NORMAL_TEXT, AA_UI_COMPONENT } from './contrast'
import { MODES, THEME_STYLE_IDS, buildTheme } from './tokens'
import { GLOSS } from './game'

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
    'good on surfaceRaised (Keep heading in prestige dialogs)': ['good', 'surfaceRaised'],
    'warn on surfaceRaised (Lose heading in prestige dialogs)': ['warn', 'surfaceRaised'],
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

  // Game styles also render accent text (primary buttons, active nav), danger button text and info
  // text on their own tinted surfaces.
  const GAME_VARIANTS = VARIANTS.filter(([style]) => style !== 'classic')
  test.each([
    ['accent', 'surface'], ['accent', 'surfaceSunken'], ['textMuted', 'surfaceSunken'],
    ['danger', 'surfaceSunken'], ['info', 'surface'],
  ])('%s on %s meets 4.5:1 in every game style', (fg, bg) => {
    for (const [style, mode] of GAME_VARIANTS) {
      const c = buildTheme(mode, style).color
      expect({ style, mode, ratio: getContrastRatio(c[fg], c[bg]) >= AA_NORMAL_TEXT }).toEqual({ style, mode, ratio: true })
    }
  })

  // The Purge label spans a solid 38% accent mix and the transparent (page-colored) unused track.
  // Alternate goals still use the shared progressFill gradient.
  it('text on the Purge bar accent fill meets 4.5:1 in every style', () => {
    const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
    const blend = (fg, alpha, bg) => `#${rgb(fg).map((v, i) => Math.round(v * alpha + rgb(bg)[i] * (1 - alpha)).toString(16).padStart(2, '0')).join('')}`
    for (const [style, mode] of VARIANTS) {
      const c = buildTheme(mode, style).color
      const fill = blend(c.accent, 0.38, c.surfaceSunken)
      for (const color of [fill, c.page, blend(c.accent, 0x61 / 255, c.surfaceSunken)]) {
        expect({ style, mode, ok: getContrastRatio(c.text, color) >= AA_NORMAL_TEXT }).toEqual({ style, mode, ok: true })
      }
    }
  })

  // Sprint automation "on" chips (ArenaPage/SprintsTab Chip) draw `good` text on an 18% `good`
  // tint over `surface` (color-mix in srgb), at 0.8rem / 600, so normal-text AA applies.
  it('good on its 18% tint over surface meets 4.5:1 in every style', () => {
    const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
    const blend = (fg, alpha, bg) => `#${rgb(fg).map((v, i) => Math.round(v * alpha + rgb(bg)[i] * (1 - alpha)).toString(16).padStart(2, '0')).join('')}`
    for (const [style, mode] of VARIANTS) {
      const c = buildTheme(mode, style).color
      const tint = blend(c.good, 0.18, c.surface)
      expect({ style, mode, ok: getContrastRatio(c.good, tint) >= AA_NORMAL_TEXT }).toEqual({ style, mode, ok: true })
    }
  })

  // Glossy styles (game.gloss) lay a frame + white sheen over a panel's top edge (gamePanel in
  // theme/game.js, color-mix in srgb). Text and status colors must stay AA at the strongest point.
  it('text stays 4.5:1 on the gloss sheen at the top of a panel', () => {
    const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
    for (const [style, mode] of VARIANTS) {
      const { color: c, game } = buildTheme(mode, style)
      if (!game?.gloss) continue
      const f = GLOSS[mode].frame / 100
      const w = (1 - f) * (GLOSS[mode].white / 100)
      for (const bg of ['surface', 'surfaceRaised']) {
        const top = `#${rgb(c[bg]).map((v, i) => Math.round(f * rgb(game.frame)[i] + w * 255 + v * (1 - f - w)).toString(16).padStart(2, '0')).join('')}`
        for (const fg of ['text', 'textMuted', 'accent', 'good', 'warn', 'danger']) {
          expect({ style, mode, bg, fg, ok: getContrastRatio(c[fg], top) >= AA_NORMAL_TEXT }).toEqual({ style, mode, bg, fg, ok: true })
        }
      }
    }
  })
})
