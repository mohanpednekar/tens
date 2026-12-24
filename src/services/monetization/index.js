import { loadAdsModule, loadWebAdsModule, loadIapModule } from 'virtual:tens-features'
import { DEMO_ADS_ONLY } from 'services/config'
import { NO_ENTITLEMENTS, createNoopMonetizationService } from './noop'

const supportKeys = ['supportTip', 'sponsorTip']

/**
 * Composes the enabled adapters behind the MonetizationService contract (see ./noop.js). Adapters
 * are injected as loaders so tests can exercise the composition without the native plugins.
 * Being ad-free (remove-ads, All themes, or any active subscription) turns every rewarded placement
 * into an instant reward (no ad shown) — ads are opt-in and never block content.
 */
export const createMonetizationService = ({ loadAds = null, loadIap = null, demoAds = false, webMode = false } = {}) => {
  if (!loadAds && !loadIap) return createNoopMonetizationService()

  let initPromise = null
  let ads = null
  let iap = null
  let checkoutPending = false
  let entitlements = NO_ENTITLEMENTS
  const entitlementListeners = new Set()

  const init = () => {
    initPromise ??= (async () => {
      const [adsAdapter, iapAdapter] = await Promise.all([
        loadAds ? loadAds().catch(() => null) : null,
        loadIap ? loadIap().catch(() => null) : null,
      ])
      if (iapAdapter) {
        try {
          await iapAdapter.init()
          iap = iapAdapter
          setEntitlements(await iap.getEntitlements())
          iap.listen?.(setEntitlements)
        } catch {
          iap = null
        }
      }
      if (adsAdapter) {
        try {
          await adsAdapter.init()
          ads = adsAdapter
        } catch {
          ads = null
        }
      }
    })()
    return initPromise
  }

  const setEntitlements = next => {
    entitlements = next
    entitlementListeners.forEach(listener => listener(entitlements))
  }

  const withEntitlements = result => {
    if (result?.entitlements) setEntitlements(result.entitlements)
    return result
  }

  return {
    adsAvailable: Boolean(loadAds),
    iapAvailable: Boolean(loadIap),
    removeAdsAvailable: Boolean(loadAds) && !demoAds,
    init,
    showRewarded: placement => {
      const run = () => {
        if (entitlements.adFree || entitlements.removeAds) return Promise.resolve({ shown: false, rewarded: true, reason: 'ad_free' })
        if (!ads) return Promise.resolve({ shown: false, rewarded: false, reason: 'ads_unavailable' })
        return ads.showRewarded(placement)
      }
      // An H5 placement must run within the actual click, not after awaiting initialization.
      if (webMode) return ads ? run() : Promise.resolve({ shown: false, rewarded: false, reason: 'load_failed' })
      return init().then(run)
    },
    adPrivacyOptionsRequired: async () => {
      await init()
      return ads?.privacyOptionsRequired?.() === true
    },
    adsBlockedByConsent: async () => {
      await init()
      return ads?.consentBlocksAds?.() === true
    },
    showAdPrivacyOptions: async () => {
      await init()
      return ads?.showPrivacyOptions?.() ?? { ok: false, reason: 'ads_unavailable' }
    },
    purchase: async productKey => {
      if (productKey === 'removeAds' && (!loadAds || demoAds)) return { ok: false, reason: 'ads_unavailable' }
      await init()
      if (!iap) return { ok: false, reason: 'iap_unavailable' }
      if (productKey === 'removeAds' && entitlements.removeAds) return { ok: true, entitlements }
      if (supportKeys.includes(productKey) && !entitlements.fullStack) {
        return { ok: false, reason: 'full_stack_required' }
      }
      if (checkoutPending) return { ok: false, cancelled: true, reason: 'checkout_in_progress' }
      checkoutPending = true
      try {
        return withEntitlements(await iap.purchase(productKey))
      } finally {
        checkoutPending = false
      }
    },
    restore: async () => {
      await init()
      if (!iap) return { ok: false, reason: 'iap_unavailable' }
      return withEntitlements(await iap.restore())
    },
    subscribeEntitlements: listener => {
      entitlementListeners.add(listener)
      return () => { entitlementListeners.delete(listener) }
    },
    getSupportOffers: async () => {
      await init()
      if (!iap || !entitlements.fullStack) return []
      const offers = await Promise.all(supportKeys.map(async key => ({ key, price: await iap.getProductPrice(key) })))
      return entitlements.fullStack ? offers.filter(offer => offer.price) : []
    },
    getRemoveAdsOffer: async () => {
      await init()
      if (entitlements.removeAds || entitlements.themeBundle || entitlements.adFree) return 'owned'
      if (!iap || ads?.isDemo !== false) return 'unavailable'
      return await iap.hasProduct('removeAds') ? 'available' : 'unavailable'
    },
    getPrices: async productKeys => {
      await init()
      if (!iap?.getPrices) return {}
      return iap.getPrices(productKeys)
    },
    getEntitlements: async () => {
      await init()
      return entitlements
    },
  }
}

let service = null

/** App-wide singleton. Each module loader is null (and its code unbundled) when its flag is off. */
export const getMonetizationService = () => {
  service ??= createMonetizationService({
    demoAds: DEMO_ADS_ONLY || Boolean(loadWebAdsModule),
    webMode: Boolean(loadWebAdsModule),
    loadAds: loadAdsModule
      ? (() => loadAdsModule().then(m => m.createAdMobAdapter()))
      : loadWebAdsModule && (() => loadWebAdsModule().then(m => m.createWebRewardedAdapter())),
    loadIap: loadIapModule && (() => loadIapModule().then(m => m.createRevenueCatAdapter())),
  })
  return service
}
