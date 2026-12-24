import { describe, expect, it, vi } from 'vitest'
import { createMonetizationService, getMonetizationService } from 'services/monetization'
import { NO_ENTITLEMENTS, createNoopMonetizationService } from 'services/monetization/noop'

const fakeAds = (overrides = {}) => ({
  init: vi.fn(async () => {}),
  showRewarded: vi.fn(async () => ({ shown: true, rewarded: true })),
  ...overrides,
})

const fakeIap = (overrides = {}) => ({
  init: vi.fn(async () => {}),
  getEntitlements: vi.fn(async () => ({ removeAds: false })),
  hasProduct: vi.fn(async () => true),
  getProductPrice: vi.fn(async key => key === 'supportTip' ? '$19.00' : '$99.00'),
  purchase: vi.fn(async () => ({ ok: true, entitlements: { removeAds: true } })),
  restore: vi.fn(async () => ({ ok: true, entitlements: { removeAds: true } })),
  ...overrides,
})

describe('MonetizationService', () => {
  it('is the no-op service in this (flags-off) build', async () => {
    const service = getMonetizationService()
    expect(service.adsAvailable).toBe(false)
    expect(service.iapAvailable).toBe(false)
    expect(await service.showRewarded('any')).toEqual({ shown: false, rewarded: false, reason: 'ads_disabled' })
    expect(await service.purchase('removeAds')).toEqual({ ok: false, reason: 'iap_disabled' })
    expect(await service.restore()).toEqual({ ok: false, reason: 'iap_disabled' })
    expect(await service.getEntitlements()).toEqual(NO_ENTITLEMENTS)
    expect(await service.getPrices(['themeBundle'])).toEqual({})
  })

  it('falls back to the no-op service when no adapter loader is given', () => {
    expect(Object.keys(createMonetizationService())).toEqual(Object.keys(createNoopMonetizationService()))
  })

  it('initializes each adapter once and delegates rewarded ads', async () => {
    const ads = fakeAds()
    const loadAds = vi.fn(async () => ads)
    const service = createMonetizationService({ loadAds })
    await Promise.all([service.init(), service.init()])
    expect(loadAds).toHaveBeenCalledTimes(1)
    expect(ads.init).toHaveBeenCalledTimes(1)
    expect(await service.showRewarded('bonus')).toEqual({ shown: true, rewarded: true })
    expect(ads.showRewarded).toHaveBeenCalledWith('bonus')
  })

  it('grants rewards without an ad once remove-ads is owned', async () => {
    const ads = fakeAds()
    const service = createMonetizationService({
      loadAds: async () => ads,
      loadIap: async () => fakeIap({ getEntitlements: async () => ({ removeAds: true }) }),
    })
    expect(await service.showRewarded('bonus')).toEqual({ shown: false, rewarded: true, reason: 'ad_free' })
    expect(ads.showRewarded).not.toHaveBeenCalled()
  })

  it('only offers Remove ads with a real ad adapter and an initialized purchase adapter', async () => {
    for (const isDemo of [true, false]) {
      const service = createMonetizationService({
        loadAds: async () => fakeAds({ isDemo }),
        loadIap: async () => fakeIap(),
      })
      expect(await service.getRemoveAdsOffer()).toBe(isDemo ? 'unavailable' : 'available')
    }
    const adsOnly = createMonetizationService({ loadAds: async () => fakeAds({ isDemo: false }) })
    expect(await adsOnly.getRemoveAdsOffer()).toBe('unavailable')
    const iapOnly = createMonetizationService({ loadIap: async () => fakeIap() })
    expect(await iapOnly.getRemoveAdsOffer()).toBe('unavailable')
    const missingProduct = createMonetizationService({
      loadAds: async () => fakeAds({ isDemo: false }),
      loadIap: async () => fakeIap({ hasProduct: async () => false }),
    })
    expect(await missingProduct.getRemoveAdsOffer()).toBe('unavailable')
  })

  it('gates both optional tips on permanent Full Stack ownership, including after restore', async () => {
    const iap = fakeIap({
      restore: async () => ({ ok: true, entitlements: { fullStack: true, removeAds: true } }),
    })
    const service = createMonetizationService({ loadIap: async () => iap })
    const notify = vi.fn()
    const unsubscribe = service.subscribeEntitlements(notify)
    expect(await service.getSupportOffers()).toEqual([])
    for (const tip of ['supportTip', 'sponsorTip']) {
      expect(await service.purchase(tip)).toEqual({ ok: false, reason: 'full_stack_required' })
    }
    expect(iap.purchase).not.toHaveBeenCalled()
    iap.getProductPrice.mockImplementation(async key => key === 'supportTip' ? '19,00 €' : null)
    await service.restore()
    expect(notify).toHaveBeenCalledWith({ fullStack: true, removeAds: true })
    expect(await service.getSupportOffers()).toEqual([{ key: 'supportTip', price: '19,00 €' }])
    iap.getProductPrice.mockImplementation(async key => key === 'supportTip' ? '$19.00' : '$99.00')
    expect(await service.getSupportOffers()).toEqual([{ key: 'supportTip', price: '$19.00' }, { key: 'sponsorTip', price: '$99.00' }])
    await service.purchase('sponsorTip')
    expect(iap.purchase).toHaveBeenCalledWith('sponsorTip')
    unsubscribe()
  })

  it('tracks entitlements returned by purchase and restore', async () => {
    const iap = fakeIap()
    const service = createMonetizationService({ loadAds: async () => fakeAds(), loadIap: async () => iap })
    expect(await service.getEntitlements()).toEqual({ removeAds: false })
    expect(await service.purchase('removeAds')).toMatchObject({ ok: true })
    expect(iap.purchase).toHaveBeenCalledWith('removeAds')
    expect(await service.getEntitlements()).toEqual({ removeAds: true })
    expect(await service.restore()).toMatchObject({ ok: true })
  })

  it('reports an ad-free subscriber as owning the waiver', async () => {
    const service = createMonetizationService({ loadIap: async () => fakeIap({ getEntitlements: vi.fn(async () => ({ removeAds: false, adFree: true })) }) })
    await service.init()
    expect(await service.getRemoveAdsOffer()).toBe('owned')
  })

  it('does not sell an ad waiver in no-ad or demo-only builds', async () => {
    const iap = fakeIap()
    for (const options of [{}, { demoAds: true, loadAds: async () => fakeAds() }]) {
      const service = createMonetizationService({ ...options, loadIap: async () => iap })
      expect(service.removeAdsAvailable).toBe(false)
      expect(await service.purchase('removeAds')).toMatchObject({ ok: false })
    }
    expect(iap.purchase).not.toHaveBeenCalled()
  })

  it('reports unavailable instead of throwing when an adapter fails to load or init', async () => {
    const service = createMonetizationService({
      loadAds: async () => { throw new Error('plugin missing') },
      loadIap: async () => fakeIap({ init: async () => { throw new Error('no api key') } }),
    })
    expect(await service.showRewarded('bonus')).toEqual({ shown: false, rewarded: false, reason: 'ads_unavailable' })
    expect(await service.purchase('supportTip')).toEqual({ ok: false, reason: 'iap_unavailable' })
    expect(await service.restore()).toEqual({ ok: false, reason: 'iap_unavailable' })
  })

  it('grants rewards without an ad and stops offering Remove ads once All themes is owned', async () => {
    const ads = fakeAds({ isDemo: false })
    const service = createMonetizationService({
      loadAds: async () => ads,
      loadIap: async () => fakeIap({ getEntitlements: async () => ({ adFree: true, themeBundle: true, themes: [] }) }),
    })
    expect(await service.showRewarded('bonus')).toEqual({ shown: false, rewarded: true, reason: 'ad_free' })
    expect(ads.showRewarded).not.toHaveBeenCalled()
    expect(await service.getRemoveAdsOffer()).toBe('owned')
  })

  it('still shows rewarded ads to players who only bought single styles', async () => {
    const ads = fakeAds()
    const service = createMonetizationService({
      loadAds: async () => ads,
      loadIap: async () => fakeIap({ getEntitlements: async () => ({ adFree: false, themeBundle: false, themes: ['arcade'] }) }),
    })
    await service.showRewarded('bonus')
    expect(ads.showRewarded).toHaveBeenCalledWith('bonus')
  })

  it('tells entitlement subscribers about store-side changes', async () => {
    let storeChange = null
    const iap = fakeIap({ listen: vi.fn(onChange => { storeChange = onChange }) })
    const service = createMonetizationService({ loadIap: async () => iap })
    const seen = vi.fn()
    const unsubscribe = service.subscribeEntitlements(seen)
    await service.getEntitlements()
    storeChange({ themeBundle: true, adFree: true, themes: [] })
    expect(seen).toHaveBeenLastCalledWith({ themeBundle: true, adFree: true, themes: [] })
    expect(await service.getEntitlements()).toMatchObject({ themeBundle: true })
    unsubscribe()
  })

  it('asks the store adapter for prices and answers empty without one', async () => {
    const withPrices = createMonetizationService({
      loadIap: async () => fakeIap({ getPrices: vi.fn(async keys => Object.fromEntries(keys.map(key => [key, '$9.99']))) }),
    })
    expect(await withPrices.getPrices(['themeBundle'])).toEqual({ themeBundle: '$9.99' })
    const without = createMonetizationService({ loadIap: async () => fakeIap() })
    expect(await without.getPrices(['themeBundle'])).toEqual({})
  })
})

it('never asynchronously initiates a cold web ad and preserves a ready user gesture', async () => {
  const ads = fakeAds()
  const service = createMonetizationService({ loadAds: async () => ads, webMode: true, demoAds: true })
  expect((await service.showRewarded('offline_full_speed')).rewarded).toBe(false)
  expect(ads.showRewarded).not.toHaveBeenCalled()
  await service.init()
  const result = service.showRewarded('offline_full_speed')
  expect(ads.showRewarded).toHaveBeenCalledTimes(1)
  expect((await result).rewarded).toBe(true)
  expect(service.iapAvailable).toBe(false)
  expect(service.removeAdsAvailable).toBe(false)
})
