import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createRevenueCatAdapter, toEntitlements } from './revenueCatAdapter'

const methods = vi.hoisted(() => ({
  getProducts: vi.fn(), purchaseStoreProduct: vi.fn(), restorePurchases: vi.fn(),
}))
vi.mock('@capacitor/core', () => ({ Capacitor: { getPlatform: () => 'ios' } }))
vi.mock('@revenuecat/purchases-capacitor', () => ({
  Purchases: methods,
  PRODUCT_CATEGORY: { NON_SUBSCRIPTION: 'NON_SUBSCRIPTION' },
  PURCHASES_ERROR_CODE: { PURCHASE_CANCELLED_ERROR: 'cancelled' },
}))

const customer = (...names) => ({ entitlements: { active: Object.fromEntries(names.map(name => [name, {}])) } })

describe('native paid benefits', () => {
  beforeEach(() => vi.resetAllMocks())

  it('grants the same ad removal for restored Sandbox and the shared paid benefit', async () => {
    const adapter = createRevenueCatAdapter()
    expect(toEntitlements(customer())).toEqual({ sandbox: false, removeAds: false })
    methods.restorePurchases.mockResolvedValueOnce({ customerInfo: customer('sandbox') })
    methods.restorePurchases.mockResolvedValueOnce({ customerInfo: customer('remove_ads') })
    expect(await adapter.restore()).toEqual({ ok: true, entitlements: { sandbox: true, removeAds: true } })
    expect(await adapter.restore()).toEqual({ ok: true, entitlements: { sandbox: false, removeAds: true } })
  })

  it('buys the new support SKU and recognizes its shared entitlement', async () => {
    const product = { identifier: 'tens_support' }
    methods.getProducts.mockResolvedValue({ products: [product] })
    methods.purchaseStoreProduct.mockResolvedValue({ customerInfo: customer('remove_ads') })
    const adapter = createRevenueCatAdapter()
    expect(await adapter.purchase('supportTens')).toEqual({ ok: true, entitlements: { sandbox: false, removeAds: true } })
    expect(methods.getProducts).toHaveBeenCalledWith({ productIdentifiers: ['tens_support'], type: 'NON_SUBSCRIPTION' })
    expect(methods.purchaseStoreProduct).toHaveBeenCalledWith({ product })
  })

  it('does not grant the benefit after cancellation, pending checkout or missing mapping', async () => {
    methods.getProducts.mockResolvedValue({ products: [{ identifier: 'tens_support' }] })
    methods.purchaseStoreProduct.mockRejectedValueOnce({ code: 'cancelled' })
    methods.purchaseStoreProduct.mockRejectedValueOnce({ code: 'pending' })
    methods.purchaseStoreProduct.mockResolvedValueOnce({ customerInfo: customer() })
    const adapter = createRevenueCatAdapter()
    expect(await adapter.purchase('supportTens')).toEqual({ ok: false, cancelled: true })
    expect(await adapter.purchase('supportTens')).toEqual({ ok: false, reason: 'purchase_failed' })
    expect(await adapter.purchase('supportTens')).toEqual({
      ok: false, reason: 'entitlement_unavailable', entitlements: { sandbox: false, removeAds: false },
    })
  })
})
