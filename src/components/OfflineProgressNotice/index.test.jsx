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
    expect(screen.getByText(/100% speed with the bonus/)).toBeInTheDocument()
    unmount()
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization, offlineProgress: { elapsedRealSeconds: 300, effectiveSeconds: 300 } })
    expect(screen.queryByRole('button', { name: WATCH })).toBeNull()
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
    await act(async () => { vi.advanceTimersByTime(21_000) }) // 20 s while the offer still shows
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
    await act(async () => { vi.advanceTimersByTime(20_100) }) // offer countdown done → fading
    await act(async () => { screen.getByRole('button', { name: WATCH }).click() })
    await act(async () => { vi.advanceTimersByTime(5_000) }) // well past the 400 ms fade
    expect(dismiss).not.toHaveBeenCalled()
    await act(async () => { finish({ shown: true, rewarded: false }) })
    unmount()
    vi.useRealTimers()
  })
})

const CLAIM = 'Claim your time away at 100% speed, no video needed'

describe('OfflineProgressNotice layout and ad-free offer', () => {
  it('shows time away, progress made and the catch-up speed', () => {
    renderNotice({})
    expect(screen.getByRole('heading', { name: /Resumed from sleep/ })).toBeInTheDocument()
    expect(screen.getByText('2h 0m')).toBeInTheDocument()
    expect(screen.getByText('1h 0m')).toBeInTheDocument()
    expect(screen.getByRole('meter', { name: 'Offline progress speed' })).toHaveAttribute('aria-valuenow', '50')
    expect(screen.getByText('Caught up at 50% speed.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Dismiss offline progress notice' })).toHaveTextContent('Continue')
  })

  it('says when the Sleep mode cap cut the time short', () => {
    renderNotice({ offlineProgress: { elapsedRealSeconds: 6 * 3600, effectiveSeconds: 2 * 3600, capSeconds: 4 * 3600 } })
    expect(screen.getByText(/covers up to 4h 0m away/)).toBeInTheDocument()
    expect(screen.getByRole('meter', { name: 'Offline progress speed' })).toHaveAttribute('aria-valuenow', '50')
  })

  it('names the extra progress on the video offer', () => {
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization: adsService(async () => ({ rewarded: true })) })
    expect(screen.getByRole('button', { name: WATCH })).toHaveTextContent('+1h 0m more progress')
    expect(screen.getByRole('button', { name: 'Dismiss offline progress notice' })).toHaveTextContent('No thanks')
  })

  it('offers an ad-free player the bonus without a video, even with no ad network', async () => {
    const claim = vi.fn()
    const monetization = {
      adsAvailable: false,
      getEntitlements: async () => ({ removeAds: false, adFree: true }),
      showRewarded: vi.fn(async () => ({ shown: false, rewarded: true, reason: 'ad_free' })),
    }
    renderNotice({ claimOfflineAdReward: claim, monetization })
    const button = await screen.findByRole('button', { name: CLAIM })
    expect(button).toHaveTextContent('Claim 100% speed')
    expect(screen.queryByRole('button', { name: WATCH })).toBeNull()
    await userEvent.click(button)
    await waitFor(() => expect(claim).toHaveBeenCalledWith(summary))
  })

  it('follows entitlement changes while open', async () => {
    let notify
    const monetization = {
      adsAvailable: false,
      getEntitlements: async () => ({ removeAds: false }),
      subscribe: listener => { notify = listener; return () => {} },
      showRewarded: vi.fn(),
    }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    await waitFor(() => expect(notify).toBeDefined())
    expect(screen.queryByRole('button', { name: CLAIM })).toBeNull()
    await act(async () => { notify({ removeAds: true }) })
    expect(screen.getByRole('button', { name: CLAIM })).toBeInTheDocument()
  })

  it('closes when the dimmed area outside the card is tapped, but not the card itself', async () => {
    const dismiss = vi.fn()
    renderNotice({ dismissOfflineProgress: dismiss })
    const card = screen.getByRole('status', { name: 'offline progress notice' })
    await userEvent.click(card)
    expect(dismiss).not.toHaveBeenCalled()
    await userEvent.click(card.parentElement)
    expect(dismiss).toHaveBeenCalledTimes(1)
  })
})
