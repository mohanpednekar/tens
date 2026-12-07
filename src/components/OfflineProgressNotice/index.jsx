import Button, { VisuallyHidden } from 'components/Button'
import StatCard from 'components/StatCard'
import { formatOfflineDuration, getOfflineRewardBonusSeconds } from 'game/engine'
import { useEffect, useState } from 'react'
import { getMonetizationService } from 'services/monetization'
import styled, { useTheme } from 'styled-components'

// Offline-progress notice auto-dismiss timing (UI chrome only — not a game/economy constant, so
// it lives here rather than in layers.js). The notice stays up twice as long while it offers the
// 100% bonus, so there's time to read it and decide.
const OFFLINE_NOTICE_AUTO_DISMISS_MS = 10_000
const OFFLINE_NOTICE_OFFER_AUTO_DISMISS_MS = 20_000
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
const OfflineNoticeCard = styled(StatCard).attrs({
  role: 'status',
  'aria-live': 'polite',
  $raised: true,
})`
  align-items: stretch;
  gap: ${props => props.theme.space.md};
  max-width: 24rem;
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
  grid-template-columns: 1fr 1fr;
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

const DismissButton = styled(Button)`
  width: 100%;
`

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
// When the absence ran at reduced speed and rewarded ads are available (services/monetization), a
// "Watch a video" action tops it up to 100% via `claimOfflineAdReward`; ad-free players (remove-ads
// or any active subscription — `adFree`/`removeAds` entitlements) get a "Claim" action instead,
// with no video, in any build with purchases. Web builds have neither, so no offer shows there. The
// countdown pauses while the video plays, and the claim is keyed on the summary captured at click time.
const isAdFree = entitlements => Boolean(entitlements?.adFree || entitlements?.removeAds)

const OfflineProgressNotice = ({
  offlineProgress,
  dismissOfflineProgress,
  claimOfflineAdReward,
  monetization = getMonetizationService(),
}) => {
  const theme = useTheme()
  const [adPending, setAdPending] = useState(false)
  const [adFree, setAdFree] = useState(false)
  const [offlineNoticeTiming, setOfflineNoticeTiming] = useState(null)
  const [offlineNoticeFading, setOfflineNoticeFading] = useState(false)
  const [offlineNoticeRemainingPercent, setOfflineNoticeRemainingPercent] = useState(100)

  const bonusSeconds = offlineProgress
    ? getOfflineRewardBonusSeconds(offlineProgress.elapsedRealSeconds, offlineProgress.capSeconds)
    : 0
  // Ad-free players (remove-ads, or any active subscription) get the bonus without a video, so the
  // offer shows for them even in a build without the ad network.
  const canClaimBonus = Boolean(claimOfflineAdReward)
    && Boolean(offlineProgress)
    && !offlineProgress.rewardClaimed
    && bonusSeconds > 0
    && (monetization.adsAvailable || adFree)
  const autoDismissMs = canClaimBonus ? OFFLINE_NOTICE_OFFER_AUTO_DISMISS_MS : OFFLINE_NOTICE_AUTO_DISMISS_MS

  useEffect(() => {
    let live = true
    monetization.getEntitlements?.()
      .then(entitlements => { if (live) setAdFree(isAdFree(entitlements)) })
      .catch(() => {})
    const unsubscribe = monetization.subscribe?.(entitlements => { if (live) setAdFree(isAdFree(entitlements)) })
    return () => {
      live = false
      unsubscribe?.()
    }
  }, [monetization])

  useEffect(() => {
    if (!offlineProgress) return
    const now = Date.now()
    setOfflineNoticeTiming({ start: now, end: now + autoDismissMs })
    setOfflineNoticeFading(false)
    setOfflineNoticeRemainingPercent(100)
    // Only a new summary re-arms the whole notice; offer changes just restart the clock (below).
  }, [offlineProgress]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    // Restart the countdown from full once a video finishes (rather than resuming mid-way), and when
    // the offer appears or goes (the ad-free check answers late, or the bonus was claimed).
    if (adPending || !offlineProgress) return
    const now = Date.now()
    setOfflineNoticeTiming(timing => (timing ? { start: now, end: now + autoDismissMs } : timing))
  }, [adPending, offlineProgress, autoDismissMs])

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

  const { elapsedRealSeconds, effectiveSeconds, capSeconds, rewardClaimed } = offlineProgress
  const capped = Number.isFinite(capSeconds) && elapsedRealSeconds > capSeconds
  const countedSeconds = capped ? capSeconds : elapsedRealSeconds
  const speedPercent = rewardClaimed || countedSeconds <= 0
    ? 100
    : Math.min(100, Math.round((effectiveSeconds / countedSeconds) * 100))

  const claimBonus = async () => {
    const summary = offlineProgress
    setOfflineNoticeFading(false)
    setAdPending(true)
    try {
      const result = await monetization.showRewarded('offline_full_speed')
      if (result.rewarded) claimOfflineAdReward(summary)
    } finally {
      setAdPending(false)
    }
  }

  const dismissFromBackdrop = event => {
    if (event.target === event.currentTarget && !adPending) dismissOfflineProgress()
  }

  return (
    <OfflineNoticeOverlay data-nav-overlay $fading={offlineNoticeFading} onClick={dismissFromBackdrop}>
      <OfflineNoticeCard aria-label="offline progress notice">
        <NoticeTitle>💤 Resumed from sleep</NoticeTitle>
        <NoticeStats>
          <NoticeStat>
            <dt>Away</dt>
            <dd>{formatOfflineDuration(elapsedRealSeconds)}</dd>
          </NoticeStat>
          <NoticeStat>
            <dt>Progress made</dt>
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
            {rewardClaimed
              ? 'Caught up at 100% speed with the bonus.'
              : `Caught up at ${speedPercent}% speed.`}
          </NoticeText>
        </SpeedMeter>
        {capped && (
          <NoticeHint>
            Sleep mode covers up to {formatOfflineDuration(capSeconds)} away. Raise the cap in Upgrades → Prestige.
          </NoticeHint>
        )}
        <NoticeActions>
          {canClaimBonus && (
            <OfferButton
              aria-label={adFree
                ? 'Claim your time away at 100% speed, no video needed'
                : 'Watch a video to simulate your time away at 100% speed'}
              disabled={adPending}
              onClick={claimBonus}
              title={adFree
                ? 'Ad-free: get the full 100% speed without a video'
                : 'Watch a short video to double your offline progress to 100% speed'}
              type="button"
              variant="primary"
            >
              {adPending
                ? (adFree ? 'Claiming…' : 'Loading video…')
                : (adFree ? '⚡ Claim 100% speed' : '▶ Watch a video for 100% speed')}
              {!adPending && <OfferDetail>+{formatOfflineDuration(bonusSeconds)} more progress</OfferDetail>}
            </OfferButton>
          )}
          <DismissButton
            aria-label="Dismiss offline progress notice"
            variant="neutral"
            onClick={dismissOfflineProgress}
            title="Close this notice"
            type="button"
            $progress={offlineNoticeRemainingPercent}
            $progressColor={theme.color.textFaint}
          >
            {canClaimBonus ? 'No thanks' : 'Continue'}
            <VisuallyHidden
              role="progressbar"
              aria-label="Time until this notice auto-dismisses"
              aria-valuenow={offlineNoticeRemainingPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </DismissButton>
        </NoticeActions>
      </OfflineNoticeCard>
    </OfflineNoticeOverlay>
  )
}

export default OfflineProgressNotice
