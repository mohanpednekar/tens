import { Capacitor } from '@capacitor/core'
import { PRODUCT_CATEGORY, PURCHASES_ERROR_CODE, Purchases } from '@revenuecat/purchases-capacitor'
import {
  FULL_STACK_ENTITLEMENT,
  IAP_PRODUCTS,
  PAID_THEME_STYLES,
  REMOVE_ADS_ENTITLEMENT,
  REVENUECAT_API_KEYS,
  SANDBOX_ENTITLEMENT,
  themeProductKey,
} from 'services/config'

// Loaded only when IAP_ENABLED (services/config.js) — never part of a web bundle. RevenueCat's
// Android SDK (purchases-capacitor 13.x) uses Play Billing Library 8; android/app/build.gradle
// fails the release build if an older billing client ever resolves.
//
// Theme ownership is read from product ids, not entitlements, so a new style needs only its store
// product: bought styles and All themes are in allPurchasedProductIdentifiers. All themes covers
// every paid style, later ones included, and makes the game ad-free; a single style does neither.
// Any active subscription also makes the game ad-free (none is sold today).
export const toEntitlements = customerInfo => {
  const active = customerInfo?.entitlements?.active ?? {}
  const removeAds = Boolean(active[REMOVE_ADS_ENTITLEMENT])
  const purchased = new Set(customerInfo?.allPurchasedProductIdentifiers ?? [])
  const themeBundle = purchased.has(IAP_PRODUCTS.themeBundle.id)
  return {
    fullStack: Boolean(active[FULL_STACK_ENTITLEMENT]),
    sandbox: Boolean(active[SANDBOX_ENTITLEMENT]),
    removeAds,
    adFree: removeAds || themeBundle || (customerInfo?.activeSubscriptions?.length ?? 0) > 0,
    themeBundle,
    themes: PAID_THEME_STYLES.filter(style => purchased.has(IAP_PRODUCTS[themeProductKey(style)].id)),
  }
}

export const createRevenueCatAdapter = () => {
  const apiKey = REVENUECAT_API_KEYS[Capacitor.getPlatform()]

  const findProduct = async productKey => {
    const product = IAP_PRODUCTS[productKey]
    if (!product) return undefined
    const { products } = await Purchases.getProducts({
      productIdentifiers: [product.id],
      type: PRODUCT_CATEGORY.NON_SUBSCRIPTION,
    })
    return products[0]
  }

  return {
    init: async () => {
      if (!apiKey) throw new Error('RevenueCat API key missing for this platform')
      await Purchases.configure({ apiKey })
    },
    getEntitlements: async () => toEntitlements((await Purchases.getCustomerInfo()).customerInfo),
    // Purchases made elsewhere (another device, Family Sharing, refunds) arrive here while the app runs.
    listen: onChange => {
      Promise.resolve(Purchases.addCustomerInfoUpdateListener(customerInfo => onChange(toEntitlements(customerInfo)))).catch(() => {})
    },
    // One store lookup for many products: { productKey: localized price } for those found.
    getPrices: async productKeys => {
      const wanted = productKeys.map(key => [key, IAP_PRODUCTS[key]]).filter(([, product]) => product)
      try {
        const { products } = await Purchases.getProducts({
          productIdentifiers: wanted.map(([, product]) => product.id),
          type: PRODUCT_CATEGORY.NON_SUBSCRIPTION,
        })
        const priceById = new Map(products.map(product => [product.identifier, product.priceString?.trim()]))
        return Object.fromEntries(wanted.filter(([, product]) => priceById.get(product.id)).map(([key, product]) => [key, priceById.get(product.id)]))
      } catch {
        return {}
      }
    },
    getProductPrice: async productKey => {
      try { return (await findProduct(productKey))?.priceString?.trim() || null } catch { return null }
    },
    hasProduct: async productKey => {
      try { return Boolean(await findProduct(productKey)) } catch { return false }
    },
    purchase: async productKey => {
      if (!IAP_PRODUCTS[productKey]) return { ok: false, reason: 'unknown_product' }
      try {
        const product = await findProduct(productKey)
        if (!product) return { ok: false, reason: 'product_not_found' }
        const { customerInfo } = await Purchases.purchaseStoreProduct({ product })
        return { ok: true, entitlements: toEntitlements(customerInfo) }
      } catch (error) {
        if (error?.code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR || error?.userCancelled) {
          return { ok: false, cancelled: true }
        }
        return { ok: false, reason: 'purchase_failed' }
      }
    },
    restore: async () => {
      try {
        const { customerInfo } = await Purchases.restorePurchases()
        return { ok: true, entitlements: toEntitlements(customerInfo) }
      } catch {
        return { ok: false, reason: 'restore_failed' }
      }
    },
  }
}
