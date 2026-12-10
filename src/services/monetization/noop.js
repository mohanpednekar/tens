/**
 * MonetizationService contract (services/monetization/index.js returns one of these):
 *
 *   init(): Promise<void>                       — safe to call more than once
 *   showRewarded(placement): Promise<{ shown, rewarded, reason? }>
 *                                               — grant the reward only when `rewarded` is true
 *   purchase(productKey): Promise<{ ok, cancelled?, reason?, entitlements? }>
 *                                               — productKey is a key of IAP_PRODUCTS
 *   restore(): Promise<{ ok, reason?, entitlements? }>
 *   getRemoveAdsOffer(): Promise<'available' | 'owned' | 'unavailable'>
 *   getSupportOffers(): Promise<{ key: string, price: string }[]> — store-formatted tips available to Full Stack owners
 *   subscribeEntitlements(callback): () => void
 *   getEntitlements(): Promise<Entitlements>    — see NO_ENTITLEMENTS for the shape
 *   getPrices(productKeys): Promise<{ [key]: priceString }>
 *                                               — the store's localized prices; missing keys = unknown
 *   adsAvailable / iapAvailable: boolean        — whether UI should offer those actions at all
 *
 * The no-op implementation backs web builds and native builds with both flags off.
 */
// adFree: what skips rewarded videos (remove-ads, All themes, or any active subscription).
// themeBundle: All themes is owned. themes: paid styles bought one by one.
export const NO_ENTITLEMENTS = Object.freeze({
  removeAds: false,
  sandbox: false,
  fullStack: false,
  adFree: false,
  themeBundle: false,
  themes: Object.freeze([]),
})

export const createNoopMonetizationService = () => ({
  adsAvailable: false,
  iapAvailable: false,
  removeAdsAvailable: false,
  init: async () => {},
  showRewarded: async () => ({ shown: false, rewarded: false, reason: 'ads_disabled' }),
  adPrivacyOptionsRequired: async () => false,
  showAdPrivacyOptions: async () => ({ ok: false, reason: 'ads_disabled' }),
  purchase: async () => ({ ok: false, reason: 'iap_disabled' }),
  restore: async () => ({ ok: false, reason: 'iap_disabled' }),
  getSupportOffers: async () => [],
  subscribeEntitlements: () => () => {},
  getRemoveAdsOffer: async () => 'unavailable',
  getPrices: async () => ({}),
  getEntitlements: async () => NO_ENTITLEMENTS,
})
