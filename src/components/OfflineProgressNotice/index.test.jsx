import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import OfflineProgressNotice from 'components/OfflineProgressNotice'
import { ThemeProvider } from 'theme'

const summary = { elapsedRealSeconds: 2 * 3600, effectiveSeconds: 3600 }
const WATCH = 'Watch a video to simulate your time away at 100% speed'

const renderNotice = props => render(
  <ThemeProvider mode="dark">
    <OfflineProgressNotice dismissOfflineProgress={() => {}} offlineProgress={summary} {...props} />
  </ThemeProvider>,
)

const adsService = showRewarded => ({ adsAvailable: true, showRewarded: vi.fn(showRewarded) })

describe('OfflineProgressNotice rewarded bonus', () => {
  it('offers no video when ads are off (default no-op service)', () => {
    renderNotice({ claimOfflineAdReward: vi.fn() })
    expect(screen.queryByRole('button', { name: WATCH })).toBeNull()
  })

  it('claims the 100% speed bonus for the summary shown once the video rewards', async () => {
    const claim = vi.fn()
    const monetization = adsService(async () => ({ shown: true, rewarded: true }))
    renderNotice({ claimOfflineAdReward: claim, monetization })
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    expect(monetization.showRewarded).toHaveBeenCalledWith('offline_full_speed')
    await waitFor(() => expect(claim).toHaveBeenCalledWith(summary))
  })

  it('grants nothing when the video is closed early', async () => {
    const claim = vi.fn()
    renderNotice({ claimOfflineAdReward: claim, monetization: adsService(async () => ({ shown: true, rewarded: false })) })
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    await waitFor(() => expect(screen.getByRole('button', { name: WATCH })).toBeEnabled())
    expect(claim).not.toHaveBeenCalled()
  })

  it('hides the offer once claimed or when the absence already ran at full speed', () => {
    const monetization = adsService(async () => ({ rewarded: true }))
    const { unmount } = renderNotice({
      claimOfflineAdReward: vi.fn(),
      monetization,
      offlineProgress: { ...summary, effectiveSeconds: 7200, rewardClaimed: true },
    })
    expect(screen.queryByRole('button', { name: WATCH })).toBeNull()
    expect(screen.getByText(/100% speed \(video bonus\)/)).toBeInTheDocument()
    unmount()
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization, offlineProgress: { elapsedRealSeconds: 300, effectiveSeconds: 300 } })
    expect(screen.queryByRole('button', { name: WATCH })).toBeNull()
  })
})

describe('OfflineProgressNotice consent and failure feedback', () => {
  it('hides the video offer when consent rules ads out', async () => {
    const monetization = { ...adsService(async () => ({ rewarded: true })), adsBlockedByConsent: vi.fn(async () => true) }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    await waitFor(() => expect(screen.queryByRole('button', { name: WATCH })).toBeNull())
  })

  it('keeps the bonus for ad-free subscribers even when consent refuses ads', async () => {
    const monetization = {
      ...adsService(async () => ({ shown: false, rewarded: true, reason: 'ad_free' })),
      adsBlockedByConsent: vi.fn(async () => true),
      getRemoveAdsOffer: vi.fn(async () => 'owned'),
      subscribeEntitlements: vi.fn(() => () => {}),
    }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    expect(await screen.findByRole('button', { name: 'Claim 100% offline speed without a video' })).toBeInTheDocument()
  })

  it('hides the offer after a consent_unavailable result', async () => {
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization: adsService(async () => ({ shown: false, rewarded: false, reason: 'consent_unavailable' })) })
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    await waitFor(() => expect(screen.queryByRole('button', { name: WATCH })).toBeNull())
  })

  it.each(['busy', 'load_failed'])('says so when the video fails with %s', async reason => {
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization: adsService(async () => ({ shown: false, rewarded: false, reason })) })
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    expect(await screen.findByText(/already loading|No video is available/)).toBeInTheDocument()
  })

  it('stays quiet when the player just skips the video', async () => {
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization: adsService(async () => ({ shown: true, rewarded: false, reason: 'dismissed' })) })
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    await waitFor(() => expect(screen.getByRole('button', { name: WATCH })).toBeEnabled())
    expect(screen.queryByText(/already loading|No video is available|couldn’t play/)).toBeNull()
  })
})

describe('Remove ads beside the offline bonus', () => {
  it('offers the purchase only when eligible and lets owners claim without a video label', async () => {
    const claim = vi.fn()
    const monetization = {
      ...adsService(async () => ({ shown: false, rewarded: true, reason: 'ad_free' })),
      getRemoveAdsOffer: vi.fn(async () => 'available'),
      purchase: vi.fn(async () => ({ ok: true, entitlements: { removeAds: true } })),
    }
    renderNotice({ claimOfflineAdReward: claim, monetization })
    expect(screen.getByRole('button', { name: WATCH })).toBeVisible()
    await userEvent.click(await screen.findByRole('button', { name: 'Remove ads' }))
    expect(monetization.purchase).toHaveBeenCalledWith('removeAds')
    expect(claim).not.toHaveBeenCalled()
    expect(screen.queryByRole('button', { name: 'Remove ads' })).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Claim 100% offline speed without a video' }))
    await waitFor(() => expect(claim).toHaveBeenCalledWith(summary))
  })

  it('replaces the purchase action if Remove ads is restored while the same notice is open', async () => {
    let updates
    const monetization = {
      ...adsService(async () => ({ shown: false, rewarded: true, reason: 'ad_free' })),
      getRemoveAdsOffer: vi.fn(async () => 'available'),
      subscribeEntitlements: callback => { updates = callback; return () => {} },
      purchase: vi.fn(),
    }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    expect(await screen.findByRole('button', { name: 'Remove ads' })).toBeVisible()
    await act(async () => { updates({ removeAds: true }) })
    expect(screen.queryByRole('button', { name: 'Remove ads' })).toBeNull()
    expect(screen.getByRole('button', { name: 'Claim 100% offline speed without a video' })).toBeVisible()
    expect(monetization.purchase).not.toHaveBeenCalled()
  })

  it('never offers a purchase for demo, unavailable ads, or an ineligible bonus', async () => {
    const monetization = {
      ...adsService(async () => ({ shown: false })),
      getRemoveAdsOffer: vi.fn(async () => 'unavailable'),
    }
    const { rerender } = renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    await waitFor(() => expect(monetization.getRemoveAdsOffer).toHaveBeenCalledOnce())
    expect(screen.queryByRole('button', { name: 'Remove ads' })).toBeNull()
    rerender(<ThemeProvider mode="dark"><OfflineProgressNotice offlineProgress={{...summary, rewardClaimed: true}} claimOfflineAdReward={vi.fn()} monetization={monetization} /></ThemeProvider>)
    expect(screen.queryByRole('button', { name: 'Remove ads' })).toBeNull()
    expect(monetization.getRemoveAdsOffer).toHaveBeenCalledOnce()
  })
})

describe('OfflineProgressNotice countdown during a video', () => {
  it('does not auto-dismiss while the rewarded video is playing', async () => {
    vi.useFakeTimers()
    const dismiss = vi.fn()
    let finish
    const monetization = adsService(() => new Promise(resolve => { finish = resolve }))
    const { unmount } = render(
      <ThemeProvider mode="dark">
        <OfflineProgressNotice claimOfflineAdReward={vi.fn()} dismissOfflineProgress={dismiss} monetization={monetization} offlineProgress={summary} />
      </ThemeProvider>,
    )
    await act(async () => { screen.getByRole('button', { name: WATCH }).click() })
    await act(async () => { vi.advanceTimersByTime(30_000) })
    expect(dismiss).not.toHaveBeenCalled()
    await act(async () => { finish({ shown: true, rewarded: false }) })
    await act(async () => { vi.advanceTimersByTime(11_000) })
    expect(dismiss).toHaveBeenCalled()
    unmount()
    vi.useRealTimers()
  })
})

describe('OfflineProgressNotice fade during a video', () => {
  it('does not finish fading out while a video started in the fade window is playing', async () => {
    vi.useFakeTimers()
    const dismiss = vi.fn()
    let finish
    const monetization = adsService(() => new Promise(resolve => { finish = resolve }))
    const { unmount } = render(
      <ThemeProvider mode="dark">
        <OfflineProgressNotice claimOfflineAdReward={vi.fn()} dismissOfflineProgress={dismiss} monetization={monetization} offlineProgress={summary} />
      </ThemeProvider>,
    )
    await act(async () => { vi.advanceTimersByTime(10_100) }) // countdown done → fading
    await act(async () => { screen.getByRole('button', { name: WATCH }).click() })
    await act(async () => { vi.advanceTimersByTime(5_000) }) // well past the 400 ms fade
    expect(dismiss).not.toHaveBeenCalled()
    await act(async () => { finish({ shown: true, rewarded: false }) })
    unmount()
    vi.useRealTimers()
  })
})
