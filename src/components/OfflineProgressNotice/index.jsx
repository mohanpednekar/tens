import Button, { VisuallyHidden } from 'components/Button'
import StatCard from 'components/StatCard'
import { useModalFocus } from 'components/ConfirmDialog/useModalFocus'
import { formatOfflineDuration, getOfflineRewardBonusSeconds } from 'game/engine'
import { OFFLINE_PROGRESS_SPEED_MULTIPLIER } from 'game/layers'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { getMonetizationService } from 'services/monetization'
import { WEB_ADS_ENABLED } from 'services/config'
import { isolateAppWhileAdPending } from 'services/monetization/webAdPause'
import styled, { useTheme } from 'styled-components'

// Offline-progress notice auto-dismiss timing (UI chrome only — not a game/economy constant, so
// it lives here rather than in layers.js).
const OFFLINE_NOTICE_AUTO_DISMISS_MS = 10_000
const OFFLINE_NOTICE_FADE_MS = 400
const OFFLINE_NOTICE_PROGRESS_INTERVAL_MS = 100

// Dims the page behind a centered card, like ConfirmDialog, so the notice reads clearly over a
// busy screen in every theme style. Tapping the dimmed area dismisses it (the card stops the click).
const OfflineNoticeOverlay = styled.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.6);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  opacity: ${props => (props.$fading ? 0 : 1)};
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  transition: opacity ${OFFLINE_NOTICE_FADE_MS}ms ease;
  z-index: 900;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

// $fading drives the overlay's opacity transition, not a remount, so the fade is visible before the
// notice is actually removed from the DOM by dismissOfflineProgress.
const OfflineNoticeCard = styled(StatCard).attrs({ $raised: true })`
  align-items: stretch;
  gap: ${props => props.theme.space.md};
  max-block-size: 100%;
  max-inline-size: 24rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
`

const NoticeTitle = styled.h2`
  color: ${props => props.theme.color.text};
  font-family: ${props => props.theme.font.display};
  font-size: ${props => props.theme.type.scale.lg.size};
  line-height: ${props => props.theme.type.scale.lg.lineHeight};
  margin: 0;
`

// Two big figures side by side: how long the player was away and how much progress that became.
const NoticeStats = styled.dl`
  display: grid;
  gap: ${props => props.theme.space.sm};
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
`

const NoticeStat = styled.div`
  background: ${props => props.theme.color.surfaceSunken};
  border-radius: ${props => props.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.55rem 0.5rem;

  dt {
    color: ${props => props.theme.color.textMuted};
    font-size: ${props => props.theme.type.scale.sm.size};
    font-weight: 600;
  }

  dd {
    color: ${props => props.theme.color.text};
    font-family: ${props => props.theme.font.display};
    font-size: ${props => props.theme.type.scale.xl.size};
    font-variant-numeric: ${props => props.theme.type.numeric};
    font-weight: 700;
    line-height: ${props => props.theme.type.scale.xl.lineHeight};
    margin: 0;
  }
`

// Catch-up speed as a bar: half full at the normal 50%, full once the bonus is claimed.
const SpeedMeter = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`

const SpeedTrack = styled.div`
  background: ${props => props.theme.color.surfaceSunken};
  border-radius: 999px;
  height: 0.5rem;
  overflow: hidden;
`

const SpeedFill = styled.div`
  background: ${props => (props.$full ? props.theme.color.good : props.theme.color.accent)};
  border-radius: inherit;
  height: 100%;
  width: ${props => props.$percent}%;
`

const NoticeText = styled.p`
  color: ${props => props.theme.color.text};
  font-size: ${props => props.theme.type.scale.md.size};
  line-height: ${props => props.theme.type.scale.md.lineHeight};
  margin: 0;
`

const NoticeHint = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: ${props => props.theme.type.scale.sm.size};
  line-height: ${props => props.theme.type.scale.sm.lineHeight};
  margin: 0;
`

const NoticeActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.sm};
`

const OfferButton = styled(Button)`
  flex-direction: column;
  font-size: 1.05em;
  gap: 0.1rem;
  padding: 0.7em 0.9em;
  width: 100%;
`

const OfferDetail = styled.span`
  font-size: 0.8em;
  font-weight: 500;
`

const CloseButton = styled(Button)`
  width: 100%;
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
// When the absence ran at reduced speed and the bonus can be granted, the 100% offer *is* the
// close button: one full-width button carrying the 10 s countdown fill. Tapping it plays a rewarded
// video ("Watch a video") or, for remove-ads owners, claims with no video ("Claim"), via
// `claimOfflineAdReward`; letting the countdown run out (or tapping the dimmed area) keeps 50%.
// The offer shows where rewarded ads are built in (monetization.adsAvailable) or the player owns
// remove-ads; the web build has neither, so it shows a plain "Continue" countdown instead. The
// countdown pauses while the video plays, and the claim is keyed on the summary captured at click
// time. A "Remove ads" purchase sits under the offer while the store has the product.
const reducedSpeedPercent = Math.round(OFFLINE_PROGRESS_SPEED_MULTIPLIER * 100)
const isAdFree = entitlements => Boolean(entitlements?.adFree || entitlements?.removeAds)

const OfflineProgressNotice = ({
  offlineProgress,
  dismissOfflineProgress,
  claimOfflineAdReward,
  capRaisable = false,
  requiredChoice = false,
  onRewardPending,
  monetization = getMonetizationService(),
}) => {
  const theme = useTheme()
  const [pendingAction, setPendingAction] = useState(null)
  const [adFree, setAdFree] = useState(false)
  const [removeAdsOffer, setRemoveAdsOffer] = useState('unavailable')
  const [purchaseError, setPurchaseError] = useState(false)
  const [offlineNoticeTiming, setOfflineNoticeTiming] = useState(null)
  const [offlineNoticeFading, setOfflineNoticeFading] = useState(false)
  const [offlineNoticeRemainingPercent, setOfflineNoticeRemainingPercent] = useState(100)
  const [consentBlocked, setConsentBlocked] = useState(false)
  const [videoMessage, setVideoMessage] = useState(null)
  const adPending = pendingAction !== null
  const modalRef = useRef(null)
  const titleRef = useRef(null)

  // Release only the dialog's focus lock for the provider iframe; keep the rest of
  // the game inert until the optional video returns. SDK body siblings stay interactive.
  useLayoutEffect(() => {
    if (WEB_ADS_ENABLED && pendingAction === 'video' && modalRef.current) {
      return isolateAppWhileAdPending(modalRef.current)
    }
    return undefined
  }, [pendingAction])

  useModalFocus({
    active: Boolean(offlineProgress) && !(WEB_ADS_ENABLED && pendingAction === 'video'),
    modalRef,
    initialFocusRef: titleRef,
    onEscape: () => { if (!requiredChoice && !adPending) dismissOfflineProgress() },
  })

  const bonusSeconds = offlineProgress
    ? getOfflineRewardBonusSeconds(offlineProgress.elapsedRealSeconds, offlineProgress.capSeconds)
    : 0
  const bonusEligible = Boolean(claimOfflineAdReward)
    && Boolean(offlineProgress)
    && !offlineProgress.rewardClaimed
    && bonusSeconds > 0
  const canClaimBonus = bonusEligible && ((monetization.adsAvailable && !consentBlocked) || adFree)

  // Hide the video offer when ad consent rules ads out (ad-free players still claim without one).
  useEffect(() => {
    if (!offlineProgress || !monetization.adsAvailable || !monetization.adsBlockedByConsent) return undefined
    let live = true
    monetization.adsBlockedByConsent().then(blocked => { if (live) setConsentBlocked(blocked) }).catch(() => {})
    return () => { live = false }
  }, [offlineProgress, monetization])

  useEffect(() => {
    if (!bonusEligible) return undefined
    let live = true
    let revision = 0
    const refresh = entitlements => {
      const request = ++revision
      if (entitlements) setAdFree(isAdFree(entitlements))
      if (isAdFree(entitlements)) {
        setRemoveAdsOffer('owned')
        return
      }
      monetization.getEntitlements?.()
        .then(next => { if (live && request === revision) setAdFree(isAdFree(next)) })
        .catch(() => {})
      if (!monetization.adsAvailable || !monetization.getRemoveAdsOffer) return
      monetization.getRemoveAdsOffer()
        .then(next => { if (live && request === revision) setRemoveAdsOffer(next) })
        .catch(() => {})
    }
    const unsubscribe = monetization.subscribeEntitlements?.(next => { if (live) refresh(next) })
    refresh()
    return () => {
      live = false
      unsubscribe?.()
    }
  }, [bonusEligible, monetization])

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
    // Restart the countdown from full once a video or purchase finishes, rather than resuming mid-way.
    if (adPending || !offlineProgress) return
    const now = Date.now()
    setOfflineNoticeTiming(timing => (timing ? { start: now, end: now + OFFLINE_NOTICE_AUTO_DISMISS_MS } : timing))
  }, [adPending, offlineProgress])

  useEffect(() => {
    // Guarded on offlineProgress (not just offlineNoticeTiming) so this effect re-runs — and its
    // interval cleanup fires — the instant the notice is dismissed (manually or via the fade
    // below), rather than leaving a 100ms interval running forever in the background.
    if (requiredChoice || !offlineProgress || !offlineNoticeTiming || offlineNoticeFading || adPending) return undefined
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
  }, [offlineProgress, offlineNoticeTiming, offlineNoticeFading, adPending, requiredChoice])

  useEffect(() => {
    if (requiredChoice || !offlineNoticeFading || adPending) return undefined
    const timeout = setTimeout(dismissOfflineProgress, OFFLINE_NOTICE_FADE_MS)
    return () => clearTimeout(timeout)
  }, [offlineNoticeFading, adPending, dismissOfflineProgress, requiredChoice])

  if (!offlineProgress) return null

  const { elapsedRealSeconds, effectiveSeconds, capSeconds, rewardClaimed } = offlineProgress
  const capped = Number.isFinite(capSeconds) && elapsedRealSeconds > capSeconds
  const countedSeconds = capped ? capSeconds : elapsedRealSeconds
  const speedPercent = rewardClaimed || countedSeconds <= 0
    ? 100
    : Math.min(100, Math.round((effectiveSeconds / countedSeconds) * 100))

  const claimBonus = async () => {
    const summary = offlineProgress
    setOfflineNoticeFading(false)
    setVideoMessage(null)
    setPendingAction('video')
    onRewardPending?.(true)
    try {
      const result = await monetization.showRewarded('offline_full_speed')
      if (result.rewarded) await claimOfflineAdReward(summary)
      else if (result.reason === 'consent_unavailable') {
        // Only a real consent refusal hides the offer; a failed consent lookup stays retryable.
        const blocked = monetization.adsBlockedByConsent
          ? await monetization.adsBlockedByConsent().catch(() => false)
          : true
        if (blocked) setConsentBlocked(true)
        else setVideoMessage(VIDEO_FAILURE_MESSAGES.load_failed)
      }
      else if (VIDEO_FAILURE_REASONS.has(result.reason)) setVideoMessage(VIDEO_FAILURE_MESSAGES[result.reason] ?? VIDEO_FAILURE_MESSAGES.load_failed)
    } catch {
      setVideoMessage(VIDEO_FAILURE_MESSAGES.load_failed)
    } finally {
      onRewardPending?.(false)
      setPendingAction(null)
    }
  }

  const buyRemoveAds = async () => {
    setOfflineNoticeFading(false)
    setPurchaseError(false)
    setPendingAction('purchase')
    try {
      const result = await monetization.purchase('removeAds')
      if (result.ok && result.entitlements?.removeAds) {
        setAdFree(true)
        setRemoveAdsOffer('owned')
      } else if (!result.cancelled) setPurchaseError(true)
    } catch {
      setPurchaseError(true)
    } finally {
      setPendingAction(null)
    }
  }

  const dismissFromBackdrop = event => {
    if (!requiredChoice && event.target === event.currentTarget && !adPending) dismissOfflineProgress()
  }

  const countdown = requiredChoice ? null : (
    <VisuallyHidden
      role="progressbar"
      aria-label="Time until this notice auto-dismisses"
      aria-valuenow={offlineNoticeRemainingPercent}
      aria-valuemin={0}
      aria-valuemax={100}
    />
  )

  return (
    <OfflineNoticeOverlay data-modal-viewport data-nav-overlay $fading={offlineNoticeFading} onClick={dismissFromBackdrop}>
      <OfflineNoticeCard ref={modalRef} role="dialog" aria-modal="true" aria-label="offline progress notice" tabIndex={-1}>
        <NoticeTitle ref={titleRef} tabIndex={-1}>💤 Resumed from sleep</NoticeTitle>
        <NoticeStats>
          <NoticeStat>
            <dt>Away</dt>
            <dd>{formatOfflineDuration(elapsedRealSeconds)}</dd>
          </NoticeStat>
          <NoticeStat>
            <dt>{requiredChoice ? 'Available progress' : 'Progress made'}</dt>
            <dd>{formatOfflineDuration(effectiveSeconds)}</dd>
          </NoticeStat>
        </NoticeStats>
        <SpeedMeter>
          <SpeedTrack
            aria-label="Offline progress speed"
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={speedPercent}
            role="meter"
          >
            <SpeedFill $full={speedPercent >= 100} $percent={speedPercent} />
          </SpeedTrack>
          <NoticeText>
            {requiredChoice ? `Ready to catch up at ${speedPercent}% speed.`
              : rewardClaimed ? 'Caught up at 100% speed with the bonus.'
                : `Caught up at ${speedPercent}% speed.`}
          </NoticeText>
        </SpeedMeter>
        {capped && (
          <NoticeHint>
            Sleep mode covers up to {formatOfflineDuration(capSeconds)} away.{capRaisable ? ' Raise the cap in Upgrades → Prestige.' : ''}
          </NoticeHint>
        )}
        <NoticeActions>
          {canClaimBonus && (
            <OfferButton
              aria-label={adFree
                ? 'Claim 100% speed for your time away, without a video'
                : 'Watch a video for 100% speed on your time away'}
              disabled={adPending}
              onClick={claimBonus}
              title={adFree
                ? `Claim the bonus without a video. If you leave it, you keep ${reducedSpeedPercent}%.`
                : `Watch a short video for 100% speed. If you leave it, you keep ${reducedSpeedPercent}%.`}
              type="button"
              variant="primary"
              $progress={offlineNoticeRemainingPercent}
              $progressColor={theme.color.borderStrong}
            >
              {pendingAction === 'video'
                ? (adFree ? 'Claiming…' : 'Loading video…')
                : (adFree ? '⚡ Claim 100% speed' : '▶ Watch a video for 100% speed')}
              {!adPending && <OfferDetail>+{formatOfflineDuration(bonusSeconds)} more progress · or keep {reducedSpeedPercent}%{WEB_ADS_ENABLED && ' · Test ad'}</OfferDetail>}
              {countdown}
            </OfferButton>
          )}
          {(requiredChoice || !canClaimBonus) && (
            <CloseButton
              aria-label={requiredChoice ? `Continue at ${speedPercent}% speed` : "Continue: dismiss offline progress notice"}
              disabled={adPending}
              variant={requiredChoice && !canClaimBonus ? 'primary' : 'neutral'}
              onClick={dismissOfflineProgress}
              title={requiredChoice ? 'Commit the selected offline progress' : 'Close this notice'}
              type="button"
              $progress={offlineNoticeRemainingPercent}
              $progressColor={theme.color.textFaint}
            >
              {requiredChoice ? `Continue at ${speedPercent}%` : 'Continue'}
              {countdown}
            </CloseButton>
          )}
          {!requiredChoice && canClaimBonus && removeAdsOffer === 'available' && (
            <Button disabled={adPending} onClick={buyRemoveAds} type="button" variant="ghost">
              {pendingAction === 'purchase' ? 'Opening Store…' : 'Remove ads'}
            </Button>
          )}
        </NoticeActions>
        {videoMessage && <NoticeHint role="status">{videoMessage}</NoticeHint>}
        {purchaseError && <NoticeHint role="alert">Couldn’t complete the purchase. Please try again.</NoticeHint>}
      </OfflineNoticeCard>
    </OfflineNoticeOverlay>
  )
}

export default OfflineProgressNotice
