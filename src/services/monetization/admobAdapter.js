import { AdMob, AdmobConsentStatus, RewardAdPluginEvents } from '@capacitor-community/admob'
import { Capacitor } from '@capacitor/core'
import { DEMO_ADS_ONLY, getRewardedAdUnit } from 'services/config'
import { createRewardedAdCache } from './rewardedAdCache'

const unavailable = reason => ({ shown: false, rewarded: false, reason })

// Loaded only when ADS_ENABLED (services/config.js) — never part of a web bundle.
export const createAdMobAdapter = ({ plugin = AdMob, platform = Capacitor.getPlatform(), demoOnly = DEMO_ADS_ONLY,
  unit = getRewardedAdUnit(platform, { demoOnly }) } = {}) => {
  let consent = null
  let initialized = false
  let busy = false
  const canRequestAds = () => consent?.canRequestAds === true
  const privacyOptionsRequired = () => consent?.privacyOptionsRequirementStatus === 'REQUIRED'
  const cache = createRewardedAdCache(() => {
    if (!canRequestAds()) throw new Error('No current consent to request ads')
    return plugin.prepareRewardVideoAd({ adId: unit.adId, isTesting: unit.isTesting })
  })

  const initializeSdk = async () => {
    if (initialized || !canRequestAds()) return
    // Demo ads do not need tracking permission. UMP may already have handled ATT in real builds.
    if (platform === 'ios' && !demoOnly) {
      try {
        const { status } = await plugin.trackingAuthorizationStatus()
        if (status === 'notDetermined') await plugin.requestTrackingAuthorization()
      } catch { /* ATT is optional; UMP still gates requests. */ }
    }
    await plugin.initialize({ initializeForTesting: unit.isTesting })
    initialized = true
  }

  let consentError = false
  const loadConsent = async () => {
    try {
      consent = await plugin.requestConsentInfo()
      if (consent?.isConsentFormAvailable && consent.status === AdmobConsentStatus.REQUIRED) {
        consent = await plugin.showConsentForm()
      }
      consentError = false
    } catch {
      // Keep a known privacy entry point, but do not reuse stale permission after an error.
      consent = { privacyOptionsRequirementStatus: consent?.privacyOptionsRequirementStatus }
      consentError = true
    }
  }

  const warm = () => { if (initialized && canRequestAds()) cache.preload().catch(() => {}) }

  return {
    isDemo: unit.isTesting,
    init: async () => {
      await loadConsent()
      try {
        await initializeSdk()
        warm()
      } catch { /* A user-initiated attempt can retry SDK startup without blocking normal progress. */ }
    },
    privacyOptionsRequired,
    // True only when UMP has answered and refuses ad requests; unknown or errored consent is retried on tap.
    consentBlocksAds: () => consent !== null && !consentError && !canRequestAds(),
    showPrivacyOptions: async () => {
      if (busy) return { ok: false, reason: 'busy' }
      if (!privacyOptionsRequired()) return { ok: false, reason: 'not_required' }
      busy = true
      const requirement = consent.privacyOptionsRequirementStatus
      consent = { privacyOptionsRequirementStatus: requirement }
      const retired = cache.invalidate()
      try {
        await plugin.showPrivacyOptionsForm()
        // The plugin's privacy options method returns void. Refresh UMP before any ad request.
        consent = await plugin.requestConsentInfo()
        consentError = false
        await initializeSdk()
        return { ok: true }
      } catch {
        // A failed form leaves consent unknown, so the next video attempt asks UMP again.
        consent = { privacyOptionsRequirementStatus: requirement }
        consentError = true
        return { ok: false, reason: 'privacy_unavailable' }
      } finally {
        // A retired native preload can still populate the native slot; finish it before reloading.
        await retired
        busy = false
        warm()
      }
    },
    showRewarded: async () => {
      if (busy) return unavailable('busy')
      busy = true
      const handles = []
      try {
        // Startup consent may have failed or been unknown; ask again before giving up.
        if (!canRequestAds() && (consentError || consent === null)) await loadConsent()
        if (!canRequestAds()) return unavailable('consent_unavailable')
        await initializeSdk()
        await cache.take()
        let ended
        const done = new Promise(resolve => { ended = resolve })
        handles.push(await plugin.addListener(RewardAdPluginEvents.Dismissed, () => ended('dismissed')))
        handles.push(await plugin.addListener(RewardAdPluginEvents.FailedToShow, () => ended('failed_to_show')))
        // The pinned native plugin resolves only on the earned reward callback and rejects skips.
        // Wait for the overlay to close before letting the game apply the once-per-session bonus.
        await plugin.showRewardVideoAd()
        const outcome = await done
        return outcome === 'dismissed'
          ? { shown: true, rewarded: true }
          : unavailable(outcome)
      } catch (error) {
        return error?.code === 'REWARDED_AD_CANCELLED'
          ? { shown: true, rewarded: false, reason: 'dismissed' }
          : unavailable('load_failed')
      } finally {
        await Promise.allSettled(handles.map(async handle => handle.remove()))
        busy = false
        warm()
      }
    },
  }
}
