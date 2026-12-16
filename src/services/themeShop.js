import { DEFAULT_THEME_STYLE } from 'theme/tokens'
import { FREE_THEME_STYLES, HIDE_PAID_THEMES, IAP_ENABLED, IS_NATIVE_BUILD } from 'services/config'

// Paid theme styles are sold only where the store can take payment (native builds with IAP on).
// The web game keeps its existing styles. If the production native store is off,
// paid styles are withheld instead of being unlocked by the missing store.
export const THEMES_FOR_SALE = IS_NATIVE_BUILD && IAP_ENABLED

export const isThemeStyleOffered = (style, hidePaid = HIDE_PAID_THEMES) =>
  !hidePaid || FREE_THEME_STYLES.includes(style)

/** Whether `style` may be applied. `entitlements` null = not known yet, so nothing is locked. */
export const isThemeStyleUnlocked = (style, entitlements, forSale = THEMES_FOR_SALE) =>
  !forSale
  || FREE_THEME_STYLES.includes(style)
  || entitlements === null
  || Boolean(entitlements?.themeBundle)
  || Boolean(entitlements?.themes?.includes(style))

/**
 * The style to draw: a live preview wins; otherwise the saved style if the player still owns it
 * (a refunded style falls back to the default, and the saved choice comes back if it is bought again).
 */
export const resolveAppliedThemeStyle = ({ saved, preview = null, entitlements, forSale = THEMES_FOR_SALE, hidePaid = HIDE_PAID_THEMES }) => {
  if (preview && isThemeStyleOffered(preview, hidePaid)) return preview
  return isThemeStyleOffered(saved, hidePaid) && isThemeStyleUnlocked(saved, entitlements, forSale)
    ? saved
    : DEFAULT_THEME_STYLE
}
