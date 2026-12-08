import { beforeEach, describe, expect, it, vi } from 'vitest'

const purchases = vi.hoisted(() => ({
  configure: vi.fn(async () => {}),
  getProducts: vi.fn(),
  purchaseStoreProduct: vi.fn(),
  getCustomerInfo: vi.fn(),
  restorePurchases: vi.fn(),
  addCustomerInfoUpdateListener: vi.fn(async () => 'listener-1'),
}))

vi.mock('@capacitor/core', () => ({ Capacitor: { getPlatform: () => 'ios' } }))
vi.mock('@revenuecat/purchases-capacitor', () => ({
  PRODUCT_CATEGORY: { NON_SUBSCRIPTION: 'NON_SUBSCRIPTION', SUBSCRIPTION: 'SUBSCRIPTION' },
  PURCHASES_ERROR_CODE: { PURCHASE_CANCELLED_ERROR: '1' },
  Purchases: purchases,
}))

const { createRevenueCatAdapter, toEntitlements } = await import('services/monetization/revenueCatAdapter')

describe('RevenueCat adapter', () => {
  beforeEach(() => vi.clearAllMocks())

  it('reads bought styles without making the game ad-free', () => {
    expect(toEntitlements({
      entitlements: { active: {} },
      allPurchasedProductIdentifiers: ['tens_theme_arcade', 'tens_sandbox'],
      activeSubscriptions: [],
    })).toEqual({ fullStack: false, sandbox: false, removeAds: false, adFree: false, themeBundle: false, themes: ['arcade'] })
  })

  it('makes All themes, remove-ads or any active subscription ad-free', () => {
    expect(toEntitlements({ allPurchasedProductIdentifiers: ['tens_theme_bundle'] })).toMatchObject({ adFree: true, themeBundle: true, removeAds: false })
    expect(toEntitlements({ entitlements: { active: { remove_ads: {} } } })).toMatchObject({ adFree: true, removeAds: true, themeBundle: false })
    expect(toEntitlements({ activeSubscriptions: ['some_future_sub'] })).toMatchObject({ adFree: true, themeBundle: false })
  })

  it('buys styles and All themes as one-time products', async () => {
    const adapter = createRevenueCatAdapter()
    purchases.getProducts.mockResolvedValue({ products: [{ identifier: 'x' }] })
    purchases.purchaseStoreProduct.mockResolvedValue({ customerInfo: { allPurchasedProductIdentifiers: ['tens_theme_bundle'] } })
    expect(await adapter.purchase('themeBundle')).toMatchObject({ ok: true, entitlements: { themeBundle: true, adFree: true } })
    expect(purchases.getProducts).toHaveBeenLastCalledWith({ productIdentifiers: ['tens_theme_bundle'], type: 'NON_SUBSCRIPTION' })
    await adapter.purchase('theme:arcade')
    expect(purchases.getProducts).toHaveBeenLastCalledWith({ productIdentifiers: ['tens_theme_arcade'], type: 'NON_SUBSCRIPTION' })
  })

  it('returns the store price for each known product key in one lookup', async () => {
    purchases.getProducts.mockResolvedValue({
      products: [{ identifier: 'tens_theme_bundle', priceString: '$9.99' }, { identifier: 'tens_theme_arcade', priceString: '$0.99' }],
    })
    expect(await createRevenueCatAdapter().getPrices(['themeBundle', 'theme:arcade', 'theme:forge', 'nope']))
      .toEqual({ themeBundle: '$9.99', 'theme:arcade': '$0.99' })
    expect(purchases.getProducts).toHaveBeenCalledTimes(1)
    purchases.getProducts.mockRejectedValue(new Error('offline'))
    expect(await createRevenueCatAdapter().getPrices(['themeBundle'])).toEqual({})
  })

  it('forwards store-side customer info changes as entitlements', () => {
    const onChange = vi.fn()
    createRevenueCatAdapter().listen(onChange)
    purchases.addCustomerInfoUpdateListener.mock.calls[0][0]({ allPurchasedProductIdentifiers: ['tens_theme_bundle'] })
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ themeBundle: true, adFree: true }))
  })
})
