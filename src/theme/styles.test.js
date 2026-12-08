import { DEFAULT_THEME_STYLE, MODES, THEME_STYLE_IDS, THEME_STYLE_SECTIONS, buildTheme, styledThemes, themes } from './tokens'
import { THEME_STYLE_VALUES } from 'game/storage'
import { getContrastRatio } from './contrast'

describe('theme styles', () => {
  it('defaults to Tens, the original palette with game chrome on top', () => {
    expect(DEFAULT_THEME_STYLE).toBe('tens')
    for (const mode of MODES) {
      const tens = buildTheme(mode, 'tens')
      expect(buildTheme(mode)).toEqual(tens)
      // Only the accent and the shared game status colors (danger, info) differ from Classic.
      const { accent, danger, info, ...rest } = tens.color
      const { accent: classicAccent, danger: _d, info: _i, ...classicRest } = buildTheme(mode, 'classic').color
      expect(rest).toEqual(classicRest)
      expect(danger).toBe(mode === 'dark' ? '#ff8f8f' : '#b42323')
      expect(accent).toBe(mode === 'dark' ? classicAccent : '#3451c7')
      expect(tens.game).not.toBeNull()
    }
  })

  it('keeps Classic as the original flat look with no game chrome', () => {
    for (const mode of MODES) expect(buildTheme(mode, 'classic').game).toBeNull()
  })

  it('falls back to the default style for an unknown style id', () => {
    expect(buildTheme('dark', 'nope').style).toBe(DEFAULT_THEME_STYLE)
  })

  it('gives every style a distinct dark and light variant', () => {
    for (const style of THEME_STYLE_IDS) {
      const dark = buildTheme('dark', style)
      const light = buildTheme('light', style)
      expect([dark.mode, light.mode]).toEqual(['dark', 'light'])
      expect(dark.color.page).not.toBe(light.color.page)
      expect(dark.color.text).not.toBe(light.color.text)
      if (dark.game) expect(dark.game.backdrop).not.toEqual(light.game.backdrop)
    }
  })

  it('gives every game style game chrome and a complete palette in both modes', () => {
    const keys = Object.keys(themes.dark.color).sort()
    for (const style of THEME_STYLE_IDS.filter(id => id !== 'classic')) {
      for (const mode of MODES) {
        const theme = buildTheme(mode, style)
        expect(theme.style).toBe(style)
        expect(theme.game).toEqual(expect.objectContaining({
          frame: expect.any(String), glow: expect.any(String), heading: expect.any(String), backdrop: expect.any(Array),
          bevelHigh: expect.any(String), bevelLow: expect.any(String), depth: expect.any(String),
        }))
        expect(Object.keys(theme.color).sort()).toEqual(keys)
      }
    }
  })

  it('keeps optional game chrome fields to known values', () => {
    for (const style of THEME_STYLE_IDS) {
      for (const mode of MODES) {
        const { game } = buildTheme(mode, style)
        if (!game) continue
        if (game.pattern !== undefined) expect(['grid', 'scanlines', 'dots', 'stripes', 'bubbles', 'chips', 'none']).toContain(game.pattern)
        if (game.corner !== undefined) expect(game.corner).toMatch(/^(0|\d+px)$/)
        if (game.frameWidth !== undefined) expect(game.frameWidth).toMatch(/^\d+(\.\d+)?px$/)
        if (game.edge !== undefined) expect(game.edge).toMatch(/^linear-gradient\(/)
        if (game.gloss !== undefined) expect(typeof game.gloss).toBe('boolean')
      }
    }
  })

  it('pre-builds every style × mode and keeps storage ids in sync', () => {
    expect(Object.keys(styledThemes)).toHaveLength(THEME_STYLE_IDS.length * MODES.length)
    expect(THEME_STYLE_VALUES).toEqual(THEME_STYLE_IDS)
  })

  it('puts every style in exactly one Settings section', () => {
    const listed = THEME_STYLE_SECTIONS.flatMap(section => section.styles)
    expect([...listed].sort()).toEqual([...THEME_STYLE_IDS].sort())
    expect(new Set(listed).size).toBe(listed.length)
  })

  it('keeps Tens Pop on the Tens palette with round, glossy, dotted chrome', () => {
    for (const mode of MODES) {
      const pop = buildTheme(mode, 'tenspop')
      expect(pop.color).toEqual(buildTheme(mode, 'tens').color)
      expect(pop.game).toMatchObject({ corner: '16px', pattern: 'dots', gloss: true })
    }
  })

  it('keeps Tens Neon and Tens Retro on the Tens palette with their own chrome', () => {
    for (const mode of MODES) {
      const tens = buildTheme(mode, 'tens').color
      expect(buildTheme(mode, 'tensneon').color).toEqual(tens)
      expect(buildTheme(mode, 'tensneon').game.edge).toMatch(/^linear-gradient\(/)
      expect(buildTheme(mode, 'tensretro').color).toEqual(tens)
      expect(buildTheme(mode, 'tensretro').game).toMatchObject({ corner: '0', pattern: 'scanlines' })
    }
  })

  it('keeps every High Contrast text and status color at AAA (7:1) on its surfaces and button faces', () => {
    for (const mode of MODES) {
      const c = buildTheme(mode, 'highcontrast').color
      for (const fg of ['text', 'textMuted', 'accent', 'good', 'warn', 'info', 'violet', 'danger']) {
        for (const bg of ['page', 'surface', 'surfaceRaised', 'surfaceSunken']) {
          expect({ mode, fg, bg, ok: getContrastRatio(c[fg], c[bg]) >= 7 }).toEqual({ mode, fg, bg, ok: true })
        }
      }
    }
  })
})
