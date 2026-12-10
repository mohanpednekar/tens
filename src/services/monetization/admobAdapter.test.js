import { describe, expect, it, vi } from 'vitest'
import { RewardAdPluginEvents } from '@capacitor-community/admob'
import { createAdMobAdapter } from './admobAdapter'
import { ADMOB_TEST_REWARDED_IDS, getRewardedAdUnit } from 'services/config'

const mockNative = (consent = { canRequestAds: true }) => {
  const listeners = new Map()
  const emit = event => listeners.get(event)?.()
  const plugin = {
    requestConsentInfo: vi.fn(async () => consent),
    showConsentForm: vi.fn(async () => ({ canRequestAds: true })),
    showPrivacyOptionsForm: vi.fn(async () => {}),
    trackingAuthorizationStatus: vi.fn(async () => ({ status: 'notDetermined' })),
    requestTrackingAuthorization: vi.fn(async () => {}),
    initialize: vi.fn(async () => {}),
    prepareRewardVideoAd: vi.fn(async () => {}),
    showRewardVideoAd: vi.fn(async () => { emit(RewardAdPluginEvents.Dismissed); return { type: 'reward', amount: 1 } }),
    addListener: vi.fn(async (event, fn) => {
      listeners.set(event, fn)
      return { remove: async () => listeners.delete(event) }
    }),
  }
  return { plugin, emit, adapter: createAdMobAdapter({ plugin, platform: 'ios', demoOnly: true }) }
}

describe('rewarded videos', () => {
  it('forces the Google sample unit even when a real ID is configured', () => {
    expect(getRewardedAdUnit('ios', { dev: false, demoOnly: true, ids: { ios: 'real-ad-id' } }))
      .toEqual({ adId: ADMOB_TEST_REWARDED_IDS.ios, isTesting: true })
  })

  it('does not initialize or load on unknown, missing or denied UMP consent', async () => {
    for (const info of [null, {}, { canRequestAds: false, status: 'REQUIRED' }]) {
      const { plugin, adapter } = mockNative(info)
      await adapter.init()
      expect(plugin.initialize).not.toHaveBeenCalled()
      expect(plugin.prepareRewardVideoAd).not.toHaveBeenCalled()
      expect(await adapter.showRewarded()).toMatchObject({ rewarded: false, reason: 'consent_unavailable' })
    }
  })

  it('uses the form result rather than the old UMP result and skips ATT for demo ads', async () => {
    const { plugin, adapter } = mockNative({ canRequestAds: false, isConsentFormAvailable: true, status: 'REQUIRED' })
    await adapter.init()
    expect(plugin.showConsentForm).toHaveBeenCalledOnce()
    expect(plugin.prepareRewardVideoAd).toHaveBeenCalled()
    expect(plugin.trackingAuthorizationStatus).not.toHaveBeenCalled()
  })

  it('invalidates a loaded ad when the privacy form removes consent', async () => {
    const { plugin, adapter } = mockNative({ canRequestAds: true, privacyOptionsRequirementStatus: 'REQUIRED' })
    await adapter.init()
    expect(adapter.privacyOptionsRequired()).toBe(true)
    plugin.requestConsentInfo.mockResolvedValue({ canRequestAds: false, privacyOptionsRequirementStatus: 'REQUIRED' })
    expect(await adapter.showPrivacyOptions()).toEqual({ ok: true })
    expect(plugin.showPrivacyOptionsForm).toHaveBeenCalledOnce()
    expect(await adapter.showRewarded()).toMatchObject({ rewarded: false })
    expect(plugin.prepareRewardVideoAd).toHaveBeenCalledOnce()
    expect(plugin.showRewardVideoAd).not.toHaveBeenCalled()
  })

  it('accepts one earned callback and does not start concurrent shows', async () => {
    const { plugin, adapter } = mockNative()
    await adapter.init()
    const run = adapter.showRewarded()
    expect(await adapter.showRewarded()).toMatchObject({ rewarded: false, reason: 'busy' })
    expect(await run).toEqual({ shown: true, rewarded: true })
    expect(plugin.showRewardVideoAd).toHaveBeenCalledOnce()
  })

  it('does not reward dismissed or failed ads', async () => {
    const { plugin, adapter, emit } = mockNative()
    await adapter.init()
    plugin.showRewardVideoAd.mockImplementationOnce(async () => {
      emit(RewardAdPluginEvents.Dismissed)
      throw Object.assign(new Error('skipped'), { code: 'REWARDED_AD_CANCELLED' })
    })
    expect(await adapter.showRewarded()).toMatchObject({ shown: true, rewarded: false })
    plugin.showRewardVideoAd.mockRejectedValueOnce(new Error('no fill'))
    expect(await adapter.showRewarded()).toMatchObject({ shown: false, rewarded: false })
  })

  it('re-requests consent on tap when startup consent info failed', async () => {
    const { plugin, adapter } = mockNative()
    plugin.requestConsentInfo.mockRejectedValueOnce(new Error('offline'))
    await adapter.init()
    expect(adapter.consentBlocksAds()).toBe(false)
    expect(await adapter.showRewarded()).toEqual({ shown: true, rewarded: true })
    expect(plugin.requestConsentInfo).toHaveBeenCalledTimes(2)
  })

  it('treats a failed privacy form as unknown consent and re-asks on the next video', async () => {
    const { plugin, adapter } = mockNative({ canRequestAds: true, privacyOptionsRequirementStatus: 'REQUIRED' })
    await adapter.init()
    plugin.showPrivacyOptionsForm.mockRejectedValueOnce(new Error('form failed'))
    expect(await adapter.showPrivacyOptions()).toMatchObject({ ok: false, reason: 'privacy_unavailable' })
    expect(adapter.consentBlocksAds()).toBe(false)
    const calls = plugin.requestConsentInfo.mock.calls.length
    expect(await adapter.showRewarded()).toEqual({ shown: true, rewarded: true })
    expect(plugin.requestConsentInfo.mock.calls.length).toBe(calls + 1)
  })

  it('clears the unknown-consent state once a later privacy refresh succeeds', async () => {
    const { plugin, adapter } = mockNative({ canRequestAds: true, privacyOptionsRequirementStatus: 'REQUIRED' })
    await adapter.init()
    plugin.showPrivacyOptionsForm.mockRejectedValueOnce(new Error('form failed'))
    await adapter.showPrivacyOptions()
    plugin.requestConsentInfo.mockResolvedValue({ canRequestAds: false, privacyOptionsRequirementStatus: 'REQUIRED' })
    expect(await adapter.showPrivacyOptions()).toEqual({ ok: true })
    expect(adapter.consentBlocksAds()).toBe(true)
  })

  it('reports consent as blocking only once UMP has answered no', async () => {
    const { adapter } = mockNative({ canRequestAds: false })
    await adapter.init()
    expect(adapter.consentBlocksAds()).toBe(true)
  })
})
