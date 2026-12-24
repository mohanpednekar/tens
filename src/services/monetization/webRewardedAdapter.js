import { setWebAdPlaying } from 'services/monetization/webAdPause'

// Test-only SDK. The production build never references this module.
export const loadH5 = ({ publisher, win = window, doc = document }) => new Promise((resolve, reject) => {
  if (!/^ca-pub-\d{16}$/.test(publisher ?? '')) {
    reject(new Error('Invalid H5 publisher'))
    return
  }
  win.adsbygoogle ||= []
  const push = options => win.adsbygoogle.push(options)
  const script = doc.createElement('script')
  script.async = true
  script.crossOrigin = 'anonymous'
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`
  script.dataset.adbreakTest = 'on'
  script.dataset.adFrequencyHint = '30s'
  let settled = false
  const finish = ok => {
    if (settled) return
    settled = true
    clearTimeout(timer)
    if (ok) resolve(push)
    else { script.remove(); reject(new Error('H5 unavailable')) }
  }
  const timer = setTimeout(() => finish(false), 12_000)
  script.onerror = () => finish(false)
  push({ preloadAdBreaks: 'on', sound: 'off', onReady: () => finish(true) })
  doc.head.append(script)
})

export const createWebRewardedAdapter = ({
  publisher = import.meta.env.VITE_TENS_WEB_ADS_PUBLISHER_ID,
  load = () => loadH5({ publisher }), pause = setWebAdPlaying,
  requestTimeoutMs = 15_000, shownTimeoutMs = 180_000,
} = {}) => {
  let initPromise, adBreak, owner
  const fail = (reason, shown = false) => ({ shown, rewarded: false, reason })
  return {
    isDemo: true,
    init: () => initPromise ??= Promise.resolve().then(load).then(api => { adBreak = api }),
    showRewarded(placement) {
      if (placement !== 'offline_full_speed' || !adBreak) return Promise.resolve(fail('load_failed'))
      if (owner) return Promise.resolve(fail('busy'))
      const token = {}
      owner = token
      return new Promise(resolve => {
        let done = false, offered = false, shown = false, earned = false, dismissed = false, timer
        const release = () => {
          if (owner !== token) return
          owner = null
          pause(false)
        }
        const finish = (reason, success = false, releaseNow = true) => {
          if (done) { if (releaseNow) release(); return }
          done = true
          clearTimeout(timer)
          if (releaseNow) release()
          else if (owner === token) pause(false)
          resolve(success ? { shown: true, rewarded: true } : fail(reason, shown))
        }
        timer = setTimeout(() => finish('load_failed'), requestTimeoutMs)
        try {
          adBreak({
            type: 'reward', name: placement,
            beforeReward(showAdFn) {
              if (done || offered || owner !== token) return
              offered = true
              clearTimeout(timer)
              timer = setTimeout(() => finish('failed_to_show', false, false), shownTimeoutMs)
              try { showAdFn() } catch { finish('failed_to_show') }
            },
            beforeAd() {
              if (!done && offered && owner === token) { shown = true; pause(true) }
            },
            afterAd() { if (owner === token) pause(false) },
            adViewed() { if (!done && shown && !dismissed && owner === token) earned = true },
            adDismissed() { if (!done && owner === token) { dismissed = true; earned = false } },
            adBreakDone(info) {
              finish(info?.breakStatus === 'dismissed' ? 'dismissed' : shown ? 'failed_to_show' : 'load_failed',
                shown && earned && !dismissed && info?.breakStatus === 'viewed')
            },
          })
        } catch { finish('failed_to_show') }
      })
    },
  }
}
