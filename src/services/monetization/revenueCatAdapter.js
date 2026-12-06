import { Capacitor } from '@capacitor/core'
import { PRODUCT_CATEGORY, PURCHASES_ERROR_CODE, Purchases } from '@revenuecat/purchases-capacitor'
import { IAP_PRODUCTS, REMOVE_ADS_ENTITLEMENT, REVENUECAT_API_KEYS, SANDBOX_ENTITLEMENT } from 'services/config'

// Loaded only when IAP_ENABLED (services/config.js) — never part of a web bundle. RevenueCat's
// Android SDK (purchases-capacitor 13.x) uses Play Billing Library 8; android/app/build.gradle
// fails the release build if an older billing client ever resolves.
export const toEntitlements = customerInfo => {
  const active = customerInfo?.entitlements?.active
  const sandbox = Boolean(active?.[SANDBOX_ENTITLEMENT])
  // Sandbox purchasers keep this benefit after restore, even for purchases made
  // before the Sandbox product was also mapped to remove_ads in RevenueCat.
  return { sandbox, removeAds: sandbox || Boolean(active?.[REMOVE_ADS_ENTITLEMENT]) }
}

export const createRevenueCatAdapter = () => {
  const apiKey = REVENUECAT_API_KEYS[Capacitor.getPlatform()]

  return {
    init: async () => {
      if (!apiKey) throw new Error('RevenueCat API key missing for this platform')
      await Purchases.configure({ apiKey })
    },
    getEntitlements: async () => toEntitlements((await Purchases.getCustomerInfo()).customerInfo),
    purchase: async productKey => {
      const product = IAP_PRODUCTS[productKey]
      if (!product) return { ok: false, reason: 'unknown_product' }
      try {
        const { products } = await Purchases.getProducts({
          productIdentifiers: [product.id],
          type: PRODUCT_CATEGORY.NON_SUBSCRIPTION,
        })
        if (!products.length) return { ok: false, reason: 'product_not_found' }
        const { customerInfo } = await Purchases.purchaseStoreProduct({ product: products[0] })
        const entitlements = toEntitlements(customerInfo)
        const receivedBenefit = productKey === 'sandbox' ? entitlements.sandbox
          : productKey === 'supportTip' || entitlements.removeAds
        return receivedBenefit
          ? { ok: true, entitlements }
          : { ok: false, reason: 'entitlement_unavailable', entitlements }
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
