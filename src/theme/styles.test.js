import { DEFAULT_THEME_STYLE, MODES, THEME_STYLE_IDS, buildTheme, styledThemes, themes } from './tokens'
import { THEME_STYLE_VALUES } from 'game/storage'

describe('theme styles', () => {
  it('defaults to Classic, which is the original palette with no game chrome', () => {
    expect(DEFAULT_THEME_STYLE).toBe('classic')
    for (const mode of MODES) {
      const classic = buildTheme(mode, 'classic')
      expect(classic.game).toBeNull()
      expect(classic.color).toEqual(themes[mode].color)
      expect(buildTheme(mode)).toEqual(classic)
    }
  })

  it('falls back to Classic for an unknown style id', () => {
    expect(buildTheme('dark', 'nope').style).toBe('classic')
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

  it('pre-builds every style × mode and keeps storage ids in sync', () => {
    expect(Object.keys(styledThemes)).toHaveLength(THEME_STYLE_IDS.length * MODES.length)
    expect(THEME_STYLE_VALUES).toEqual(THEME_STYLE_IDS)
  })
})
