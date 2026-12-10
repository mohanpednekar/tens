import Button, { VisuallyHidden } from 'components/Button'
import StatCard from 'components/StatCard'
import { formatOfflineDuration, getOfflineRewardBonusSeconds } from 'game/engine'
import { useEffect, useState } from 'react'
import { getMonetizationService } from 'services/monetization'
import styled from 'styled-components'

// Offline-progress notice auto-dismiss timing (UI chrome only — not a game/economy constant, so
// it lives here rather than in layers.js).
const OFFLINE_NOTICE_AUTO_DISMISS_MS = 10_000
const OFFLINE_NOTICE_FADE_MS = 400
const OFFLINE_NOTICE_PROGRESS_INTERVAL_MS = 100

// Centers the offline notice as a fixed overlay in the middle of the screen, above the page
// content, rather than an inline card pushed into the normal document flow. `pointer-events: none`
// on the overlay (re-enabled on the card itself, below) keeps the rest of the page clickable
// through the overlay's own padding/whitespace.
const OfflineNoticeOverlay = styled.div`
  align-items: center;
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  pointer-events: none;
  position: fixed;
  right: 0;
  top: 0;
  z-index: 900;
`

// Fades out (rather than disappearing abruptly) once the auto-dismiss countdown reaches zero.
// $fading drives the opacity transition, not a remount, so the fade is visible before the notice
// is actually removed from the DOM by dismissOfflineProgress.
const OfflineNoticeCard = styled(StatCard).attrs({
  role: 'status',
  'aria-live': 'polite',
})`
  align-items: center;
  max-width: 26rem;
  opacity: ${props => (props.$fading ? 0 : 1)};
  pointer-events: auto;
  text-align: center;
  transition: opacity ${OFFLINE_NOTICE_FADE_MS}ms ease;
  width: 100%;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

const NoticeText = styled.p`
  color: ${props => props.theme.color.textMuted};
  margin: 0;
`

const NoticeActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
`

const VIDEO_FAILURE_MESSAGES = {
  busy: 'A video is already loading. Try again in a moment.',
  load_failed: 'No video is available right now. Try again later.',
  failed_to_show: 'The video couldn’t play. Try again later.',
  ads_unavailable: 'No video is available right now. Try again later.',
}
const VIDEO_FAILURE_REASONS = new Set(Object.keys(VIDEO_FAILURE_MESSAGES))

// Shown on whichever page happens to be active when the player returns (MainPage or
// ByteFoundryPage) — offline progress is computed in useIncrementalGame regardless of which page
// the player lands on, so this notice needs to be page-agnostic too. `offlineProgress` is no
// longer strictly one-shot: besides the original mount-time check, useIncrementalGame's tick loop
// also catches up a real-world gap detected between two live ticks (the tab/app having been
// backgrounded or suspended without a remount) any time during the session, each producing a
// fresh `offlineProgress` object — so the countdown/fade timing below is (re)armed by an effect
// keyed on the `offlineProgress` reference itself, rather than computed once via a lazy
// initializer, so a later mid-session event restarts the countdown instead of inheriting the
// first one's already-elapsed (or already dismissed) timing.
//
// When rewarded ads are available (services/monetization) and the absence ran at reduced speed,
// a "Watch video" action tops it up to 100% via `claimOfflineAdReward`. The countdown pauses while
// the video plays, and the claim is keyed on the summary captured at click time.
const OfflineProgressNotice = ({
  offlineProgress,
  dismissOfflineProgress,
  claimOfflineAdReward,
  monetization = getMonetizationService(),
}) => {
  const [pendingAction, setPendingAction] = useState(null)
  const [offer, setOffer] = useState('unavailable')
  const [purchaseError, setPurchaseError] = useState(false)
  const [consentBlocked, setConsentBlocked] = useState(false)
  const [videoMessage, setVideoMessage] = useState(null)
  const adPending = pendingAction !== null
  const adFree = offer === 'owned'
  const canWatchForBonus = Boolean(offlineProgress && claimOfflineAdReward)
    && monetization.adsAvailable
    && (adFree || !consentBlocked)
    && !offlineProgress.rewardClaimed
    && getOfflineRewardBonusSeconds(offlineProgress.elapsedRealSeconds, offlineProgress.capSeconds) > 0

  // Hide the video offer when ad consent rules ads out (ad-free owners still claim without one).
  useEffect(() => {
    if (!offlineProgress || !monetization.adsAvailable || !monetization.adsBlockedByConsent) return undefined
    let live = true
    monetization.adsBlockedByConsent().then(blocked => { if (live) setConsentBlocked(blocked) }).catch(() => {})
    return () => { live = false }
  }, [offlineProgress, monetization])

  useEffect(() => {
    if (!canWatchForBonus || !monetization.getRemoveAdsOffer) return undefined
    let live = true
    let revision = 0
    const refresh = entitlements => {
      const request = ++revision
      if (entitlements?.removeAds) {
        setOffer('owned')
        return
      }
      monetization.getRemoveAdsOffer().then(next => {
        if (live && request === revision) setOffer(next)
      }).catch(() => {})
    }
    const unsubscribe = monetization.subscribeEntitlements?.(refresh)
    refresh()
    return () => {
      live = false
      unsubscribe?.()
    }
  }, [canWatchForBonus, monetization])
  const [offlineNoticeTiming, setOfflineNoticeTiming] = useState(null)
  const [offlineNoticeFading, setOfflineNoticeFading] = useState(false)
  const [offlineNoticeRemainingPercent, setOfflineNoticeRemainingPercent] = useState(100)

  useEffect(() => {
    if (!offlineProgress) return
    const now = Date.now()
    setOfflineNoticeTiming({ start: now, end: now + OFFLINE_NOTICE_AUTO_DISMISS_MS })
    setOfflineNoticeFading(false)
    setOfflineNoticeRemainingPercent(100)
    setPurchaseError(false)
    setVideoMessage(null)
  }, [offlineProgress])

  useEffect(() => {
    // Restart the countdown from full once a video finishes, rather than resuming mid-way.
    if (adPending || !offlineProgress) return
    const now = Date.now()
    setOfflineNoticeTiming(timing => (timing ? { start: now, end: now + OFFLINE_NOTICE_AUTO_DISMISS_MS } : timing))
  }, [adPending, offlineProgress])

  useEffect(() => {
    // Guarded on offlineProgress (not just offlineNoticeTiming) so this effect re-runs — and its
    // interval cleanup fires — the instant the notice is dismissed (manually or via the fade
    // below), rather than leaving a 100ms interval running forever in the background.
    if (!offlineProgress || !offlineNoticeTiming || offlineNoticeFading || adPending) return undefined
    const { start, end } = offlineNoticeTiming
    const total = end - start
    const tick = () => {
      const remaining = end - Date.now()
      if (remaining <= 0) {
        setOfflineNoticeRemainingPercent(0)
        setOfflineNoticeFading(true)
        return
      }
      setOfflineNoticeRemainingPercent(Math.round((remaining / total) * 100))
    }
    tick()
    const interval = setInterval(tick, OFFLINE_NOTICE_PROGRESS_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [offlineProgress, offlineNoticeTiming, offlineNoticeFading, adPending])

  useEffect(() => {
    if (!offlineNoticeFading || adPending) return undefined
    const timeout = setTimeout(dismissOfflineProgress, OFFLINE_NOTICE_FADE_MS)
    return () => clearTimeout(timeout)
  }, [offlineNoticeFading, adPending, dismissOfflineProgress])

  if (!offlineProgress) return null

  const watchForBonus = async () => {
    const summary = offlineProgress
    setOfflineNoticeFading(false)
    setVideoMessage(null)
    setPendingAction('video')
    try {
      const result = await monetization.showRewarded('offline_full_speed')
      if (result.rewarded) claimOfflineAdReward(summary)
      else if (result.reason === 'consent_unavailable') setConsentBlocked(true)
      else if (VIDEO_FAILURE_REASONS.has(result.reason)) setVideoMessage(VIDEO_FAILURE_MESSAGES[result.reason] ?? VIDEO_FAILURE_MESSAGES.load_failed)
    } catch {
      setVideoMessage(VIDEO_FAILURE_MESSAGES.load_failed)
    } finally {
      setPendingAction(null)
    }
  }

  const buyRemoveAds = async () => {
    setOfflineNoticeFading(false)
    setPurchaseError(false)
    setPendingAction('purchase')
    try {
      const result = await monetization.purchase('removeAds')
      if (result.ok && result.entitlements?.removeAds) setOffer('owned')
      else if (!result.cancelled) setPurchaseError(true)
    } catch {
      setPurchaseError(true)
    } finally {
      setPendingAction(null)
    }
  }

  return (
    <OfflineNoticeOverlay data-nav-overlay>
      <OfflineNoticeCard aria-label="offline progress notice" $fading={offlineNoticeFading}>
        <NoticeText>
          Resumed from sleep! You were away for {formatOfflineDuration(offlineProgress.elapsedRealSeconds)}
          {' — simulated '}{formatOfflineDuration(offlineProgress.effectiveSeconds)} of progress at{' '}
          {offlineProgress.rewardClaimed ? (adFree ? '100% speed.' : '100% speed (video bonus).') : '50% speed.'}
        </NoticeText>
        <NoticeActions>
          {canWatchForBonus && (
            <Button
              aria-label={adFree ? 'Claim 100% offline speed without a video' : 'Watch a video to simulate your time away at 100% speed'}
              disabled={adPending}
              onClick={watchForBonus}
              title={adFree ? 'Claim the bonus without a video' : 'Watch a short video to double your offline progress to 100% speed'}
              type="button"
              variant="primary"
            >
              {pendingAction === 'video' && !adFree ? 'Loading video…' : adFree ? 'Claim 100% speed' : '▶ 100% speed'}
            </Button>
          )}
          {canWatchForBonus && offer === 'available' && (
            <Button disabled={adPending} onClick={buyRemoveAds} type="button" variant="ghost">
              {pendingAction === 'purchase' ? 'Opening Store…' : 'Remove ads'}
            </Button>
          )}
          <Button
            disabled={adPending}
            aria-label="Dismiss offline progress notice"
            variant="neutral"
            onClick={dismissOfflineProgress}
            title="Dismiss this notice"
            type="button"
            $progress={offlineNoticeRemainingPercent}
            $progressColor="#525252"
          >
            Dismiss
            <VisuallyHidden
              role="progressbar"
              aria-label="Time until this notice auto-dismisses"
              aria-valuenow={offlineNoticeRemainingPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </Button>
        </NoticeActions>
        {videoMessage && <NoticeText role="status">{videoMessage}</NoticeText>}
        {purchaseError && <NoticeText role="alert">Couldn’t complete the purchase. Please try again.</NoticeText>}
      </OfflineNoticeCard>
    </OfflineNoticeOverlay>
  )
}

export default OfflineProgressNotice
