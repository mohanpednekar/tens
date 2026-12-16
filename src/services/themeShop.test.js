import { describe, expect, it } from 'vitest'
import { FREE_THEME_STYLES, IAP_PRODUCTS, PAID_THEME_STYLES, themeProductKey } from 'services/config'
import { THEMES_FOR_SALE, isThemeStyleOffered, isThemeStyleUnlocked, resolveAppliedThemeStyle } from 'services/themeShop'
import { DEFAULT_THEME_STYLE, THEME_STYLE_IDS } from 'theme/tokens'

const owning = (overrides = {}) => ({ themeBundle: false, themes: [], ...overrides })

describe('theme shop', () => {
  it('keeps Tens, Classic and High Contrast free and sells every other style', () => {
    expect(FREE_THEME_STYLES).toEqual(['tens', 'classic', 'highcontrast'])
    expect(FREE_THEME_STYLES).toContain(DEFAULT_THEME_STYLE)
    expect([...FREE_THEME_STYLES, ...PAID_THEME_STYLES].sort()).toEqual([...THEME_STYLE_IDS].sort())
    for (const style of PAID_THEME_STYLES) {
      expect(IAP_PRODUCTS[themeProductKey(style)]).toEqual({ id: `tens_theme_${style}`, type: 'non_consumable' })
      // App Store product ids: letters, digits, underscores and periods only.
      expect(IAP_PRODUCTS[themeProductKey(style)].id).toMatch(/^[A-Za-z0-9_.]+$/)
    }
    expect(IAP_PRODUCTS.themeBundle).toEqual({ id: 'tens_theme_all', type: 'non_consumable' })
    expect(Object.values(IAP_PRODUCTS).some(product => product.type === 'subscription')).toBe(false)
  })

  it('sells nothing in this (web, flags-off) build', () => {
    expect(THEMES_FOR_SALE).toBe(false)
    for (const style of THEME_STYLE_IDS) expect(isThemeStyleUnlocked(style, owning())).toBe(true)
  })

  it('locks paid styles in a store build until bought one by one or covered by All themes', () => {
    const [paid, other] = PAID_THEME_STYLES
    expect(isThemeStyleUnlocked('highcontrast', owning(), true)).toBe(true)
    expect(isThemeStyleUnlocked(paid, owning(), true)).toBe(false)
    expect(isThemeStyleUnlocked(paid, owning({ themes: [paid] }), true)).toBe(true)
    expect(isThemeStyleUnlocked(other, owning({ themes: [paid] }), true)).toBe(false)
    expect(isThemeStyleUnlocked(other, owning({ themeBundle: true }), true)).toBe(true)
    // All themes covers styles added after it was bought.
    expect(isThemeStyleUnlocked('a-style-from-next-year', owning({ themeBundle: true }), true)).toBe(true)
    expect(isThemeStyleUnlocked(other, null, true)).toBe(true)
  })

  it('withholds paid native release styles even for a saved style or preview', () => {
    const [paid] = PAID_THEME_STYLES
    expect(FREE_THEME_STYLES.every(style => isThemeStyleOffered(style, true))).toBe(true)
    expect(PAID_THEME_STYLES.every(style => !isThemeStyleOffered(style, true))).toBe(true)
    expect(isThemeStyleOffered(paid, false)).toBe(true)
    const release = { entitlements: null, forSale: false, hidePaid: true }
    expect(resolveAppliedThemeStyle({ ...release, saved: paid, preview: paid })).toBe(DEFAULT_THEME_STYLE)
    expect(resolveAppliedThemeStyle({ ...release, saved: 'classic', preview: paid })).toBe('classic')
  })

  it('draws the preview first, else the saved style while it is owned, else the default', () => {
    const [paid, other] = PAID_THEME_STYLES
    const base = { saved: paid, entitlements: owning(), forSale: true }
    expect(resolveAppliedThemeStyle(base)).toBe(DEFAULT_THEME_STYLE)
    expect(resolveAppliedThemeStyle({ ...base, preview: other })).toBe(other)
    expect(resolveAppliedThemeStyle({ ...base, entitlements: owning({ themeBundle: true }) })).toBe(paid)
    expect(resolveAppliedThemeStyle({ ...base, entitlements: null })).toBe(paid)
  })
})
