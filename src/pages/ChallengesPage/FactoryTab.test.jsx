import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from 'theme'
import { describe, expect, it, vi } from 'vitest'
import ChallengeBanner from 'components/ChallengeBanner'
import { createInitialGameState, enterChallenge, getAutobuyerSpeedUpgradeMaxLevel, getTierTickspeedIntervalMaxLevel, getScaleUpRequirement, scaleUpGame } from 'game/engine'
import { CHALLENGE_DEFINITIONS, DAILY_CHALLENGES_FEATURE, MONEY_ID, PURGE_THRESHOLD, TIER_DEFINITIONS } from 'game/layers'
import ChallengesPage from './index'
import { ChallengeStartDialog } from './FactoryTab'
import PerksPage from 'pages/PerksPage'
import ComputeFlopsPage from 'pages/ComputeFlopsPage'

const owned = () => ({
  ...createInitialGameState(),
  autoGlobalTickspeed: true,
  autoScaleUp: true,
  autoXpTickspeed: true,
  autoOverclock: true,
  autoPurge: 1,
  purge: { ...createInitialGameState().purge, points: 1e9, count: 1000 },
  autobuyers: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 1])),
  tierTickspeedAutobuyer: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, true])),
})
const wrap = ui => render(<ThemeProvider mode="dark">{ui}</ThemeProvider>)
const wrapFactory = wrap
const makeGame = state => ({ state, actions: new Proxy({}, { get: (target, key) => target[key] ?? (target[key] = vi.fn()) }) })

describe('Firmware Challenges tab', () => {
  it('keeps the challenge guide collapsed until requested', async () => {
    wrapFactory(<ChallengesPage game={makeGame(owned())} />)
    const summary = screen.getByText('How challenges work', { exact: true })
    const guide = summary.closest('details')
    expect(guide).not.toHaveAttribute('open')
    await userEvent.click(summary)
    expect(guide).toHaveAttribute('open')
    expect(within(guide).getByText(/separate Factory run with a twist/)).toBeVisible()
    expect(within(guide).getByText(/main Factory pauses/)).toBeVisible()
    expect(within(guide).getByText(/first clear unlocks speed upgrades/)).toBeVisible()
    await userEvent.click(summary)
    expect(guide).not.toHaveAttribute('open')
  })

  it.each(CHALLENGE_DEFINITIONS.map(def => [def.id, def]))('%s lists its name before the beneficiary and rule', async (id, def) => {
    wrapFactory(<ChallengesPage game={makeGame(owned())} />)
    await userEvent.click(screen.getByRole('button', { name: `${id} ${def.codename}, ready` }))
    const row = screen.getByLabelText(`challenge ${id}`)
    expect(within(row).getByText(`${id} · ${def.codename}`)).toBeVisible()
    expect(within(row).getByRole('group', { name: 'Reward' })).toBeVisible()
    expect(row.textContent).toContain(def.rule)
    expect(within(row).getByRole('group', { name: 'Goal' })).toHaveTextContent(/then Purge/)
  })

  it.each([
    [true, 120, false, true],
    [true, undefined, false, false],
    [true, 120, true, false],
    [false, undefined, false, false],
  ])('shows the replay reward hint only for an eligible first repeat', (completed, best, earned, hintVisible) => {
    const base = owned()
    const state = {
      ...base,
      challenges: { ...base.challenges, completed: { F21: completed }, bestSeconds: { F21: best } },
      achievements: { ...base.achievements, earned: { brokenPencil: earned } },
    }
    wrapFactory(<ChallengeStartDialog def={CHALLENGE_DEFINITIONS.find(def => def.id === 'F21')} state={state}
      onCancel={vi.fn()} onConfirm={vi.fn()} />)
    const dialog = screen.getByRole('dialog')
    expect(Boolean(within(dialog).queryByText('Win the repeat to earn Broken Pencil.'))).toBe(hintVisible)
    expect(Boolean(within(dialog).queryByText(/Repeats award no PP/))).toBe(completed)
  })

  it('names a locked challenge and lists its beneficiary without revealing the rule or a Start button', async () => {
    wrapFactory(<ChallengesPage game={makeGame(createInitialGameState())} />)
    const tile = screen.getByRole('button', { name: 'F2 Write Lock, locked' })
    expect(tile.textContent).toBe('F2🔒 P10')
    await userEvent.click(tile)
    const row = screen.getByLabelText('challenge F2')
    expect(within(row).getByText('F2 · Write Lock')).toBeVisible()
    expect(within(within(row).getByRole('group', { name: 'Reward' })).getByText(/Megabytes autobuyer speed upgrades/)).toBeVisible()
    expect(within(row).getByText(/Unlocks at Purge 10/)).toBeVisible()
    expect(within(row).queryByText(/Buying Megabytes/)).not.toBeInTheDocument()
    expect(within(row).queryByRole('button', { name: /Start/ })).not.toBeInTheDocument()
  })

  it('starts a challenge only after confirming', () => {
    const game = makeGame(owned())
    wrapFactory(<ChallengesPage game={game} />)
    fireEvent.click(screen.getByRole('button', { name: 'F21 Base Clock, ready' }))
    fireEvent.click(screen.getByRole('button', { name: /^Start challenge F21/ }))
    expect(game.actions.enterChallenge).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Start challenge' }))
    expect(game.actions.enterChallenge).toHaveBeenCalledWith('F21')
  })

  it('disables other start controls while a challenge is active', () => {
    wrapFactory(<ChallengesPage game={makeGame(enterChallenge('F21')(owned()))} />)
    expect(screen.getByRole('button', { name: 'F21 Base Clock, active' })).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(screen.getByRole('button', { name: 'F22 Scale Out, ready' }))
    expect(screen.getByRole('button', { name: /^Start challenge F22/ })).toBeDisabled()
  })
})

describe('Factory challenge banner', () => {
  it('guides F1 through early purchases and the final Purge, without showing tips on replays or in other challenges', () => {
    const state = enterChallenge('F1')(owned())
    const view = next => <ThemeProvider mode="dark"><ChallengeBanner state={next} onExit={vi.fn()} /></ThemeProvider>
    const { rerender } = render(view(state))
    const tip = () => screen.getByText('F1?').closest('summary')
    expect(tip()).toHaveTextContent('Get Kilobytes')
    expect(tip().closest('details')).not.toHaveAttribute('open')
    fireEvent.click(tip())
    expect(screen.getByText('Let the Foundry supply your first Kilobytes.')).toBeVisible()
    const growing = { ...state, owned: { ...state.owned, tier01: 1 } }
    rerender(view(growing))
    expect(tip()).toHaveTextContent('Scale Up')
    const scaled = scaleUpGame({ ...growing, purchaseLevels: { ...growing.purchaseLevels, tier01: getScaleUpRequirement(growing) + 1 } })
    expect(scaled.scaleUpCount).toBe(1)
    rerender(view(scaled))
    expect(tip()).toHaveTextContent('Rebuild Kilobytes')
    expect(tip().closest('details')).not.toHaveAttribute('open')
    rerender(view({ ...scaled, scaleUpCount: 2 }))
    expect(screen.queryByText('F1?')).toBeNull()
    const revealed = {
      ...scaled,
      purchaseLevels: { ...scaled.purchaseLevels, tier01: 3 },
    }
    rerender(view(revealed))
    expect(tip()).toHaveTextContent('Buy Megabytes')
    const underway = { ...revealed, owned: { ...revealed.owned, tier02: 1 } }
    rerender(view(underway))
    expect(screen.queryByText('F1?')).toBeNull()
    const finish = { ...underway, resources: { ...underway.resources, [MONEY_ID]: PURGE_THRESHOLD } }
    rerender(view(finish))
    expect(tip()).toHaveTextContent('Purge')
    rerender(view({ ...finish, challenges: { ...finish.challenges, completed: { F1: true } } }))
    expect(screen.queryByText('F1?')).toBeNull()
    rerender(view(enterChallenge('F2')(owned())))
    expect(screen.queryByText('F1?')).toBeNull()
  })

  it('only shows Write Lock production status while it is halted', () => {
    const state = enterChallenge('F2')(owned())
    const withTheme = state => <ThemeProvider mode="dark"><ChallengeBanner state={state} onExit={vi.fn()} /></ThemeProvider>
    const { rerender } = render(withTheme(state))
    expect(screen.queryByText('Production running')).not.toBeInTheDocument()
    rerender(withTheme({ ...state, challenges: { ...state.challenges, run: { ...state.challenges.run, haltSeconds: 3 } } }))
    expect(screen.getByText('Production halted: 3s left')).toBeVisible()
  })

  it('hides Exit until the banner title is tapped, then it is confirm-guarded', () => {
    const { container } = wrap(<ChallengeBanner onExit={vi.fn()} state={owned()} />)
    expect(container.textContent).toBe('')
    const onExit = vi.fn()
    wrap(<ChallengeBanner onExit={onExit} state={enterChallenge('F25')(owned())} />)
    expect(screen.getByRole('button', { name: 'F25 Scope Creep details' })).toBeVisible()
    expect(screen.getByText(/Purge target:/)).toBeVisible()
    expect(screen.queryByRole('button', { name: /^Exit challenge F25/ })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'F25 Scope Creep details' }))
    fireEvent.click(screen.getByRole('button', { name: /^Exit challenge F25/ }))
    expect(onExit).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Exit challenge' }))
    expect(onExit).toHaveBeenCalledTimes(1)
  })
})

describe('Challenges page Exit', () => {
  it('opens the active challenge in the detail panel with a confirm-guarded Exit', () => {
    const game = makeGame(enterChallenge('F25')(owned()))
    wrapFactory(<ChallengesPage game={game} />)
    expect(screen.queryByLabelText('challenge F24')).toBeNull()
    fireEvent.click(within(screen.getByLabelText('challenge F25')).getByRole('button', { name: /^Exit challenge F25/ }))
    expect(game.actions.exitChallenge).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Exit challenge' }))
    expect(game.actions.exitChallenge).toHaveBeenCalledTimes(1)
  })
})

describe('Firmware challenge gate', () => {
  it('shows a disabled lock (no codename) while the automation is owned but the challenge is not unlocked', () => {
    const state = { ...owned(), purge: { ...owned().purge, count: 39 } }
    wrap(<PerksPage game={makeGame(state)} />)
    expect(screen.queryByRole('button', { name: 'Challenge F21 unlocks at purge 40' })).toBeNull()
    fireEvent.click(screen.getByRole('tab', { name: 'open upgrade controls' }))
    const lock = screen.getByRole('button', { name: 'Challenge F21 unlocks at purge 40' })
    expect(lock).toBeDisabled()
    expect(screen.queryByRole('button', { name: /^Start challenge F21/ })).toBeNull()
    expect(document.body.textContent).not.toContain('Base Clock')
  })
})

describe('Firmware tier autobuyers once all automations are owned (#1140)', () => {
  const maxed = () => {
    const state = owned()
    return {
      ...state,
      autobuyerIntervalLevels: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, getAutobuyerSpeedUpgradeMaxLevel(tier.id)])),
      tierTickspeedIntervalLevels: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, getTierTickspeedIntervalMaxLevel()])),
      tierTickspeedAutobuyerEnabled: { tier03: false },
      challenges: { ...state.challenges, completed: Object.fromEntries(CHALLENGE_DEFINITIONS.map(def => [def.id, true])) },
    }
  }

  it('keeps the headed table while any automation is still locked', () => {
    const state = owned()
    state.tierTickspeedAutobuyer.tier10 = false
    wrap(<PerksPage game={makeGame(state)} />)
    expect(screen.queryByRole('group', { name: 'tier autobuyer tiles' })).toBeNull()
    expect(screen.getByLabelText('Kilobytes automation')).toBeInTheDocument()
  })

  it('compacts owned automations before speed upgrades are maxed, but shows speeds in Upgrades', () => {
    wrap(<PerksPage game={makeGame(owned())} />)
    expect(screen.getByRole('group', { name: 'tier autobuyer tiles' })).toBeVisible()
    fireEvent.click(screen.getByRole('tab', { name: 'open upgrade controls' }))
    expect(screen.queryByRole('group', { name: 'tier autobuyer tiles' })).toBeNull()
    expect(screen.getByLabelText('Kilobytes autobuyer')).toHaveTextContent('1s')
  })

  it('continues showing current speeds and bulk quantities on Upgrades after maxing them', () => {
    wrap(<PerksPage game={makeGame(maxed())} />)
    fireEvent.click(screen.getByRole('tab', { name: 'open upgrade controls' }))
    expect(screen.getByLabelText('Kilobytes autobuyer')).toHaveTextContent('10ms')
    expect(screen.getByLabelText('Kilobytes autobuyer')).toHaveTextContent('×1024')
  })

  it('collapses to a tile grid of pause toggles that call the same actions', () => {
    const game = makeGame(maxed())
    wrap(<PerksPage game={game} />)
    const grid = screen.getByRole('group', { name: 'tier autobuyer tiles' })
    expect(within(grid).getAllByLabelText(/ automation$/)).toHaveLength(TIER_DEFINITIONS.length)
    const gbTick = within(grid).getByRole('button', { name: "Gigabytes's tickspeed autobuyer" })
    expect(gbTick).toHaveAttribute('aria-pressed', 'false')
    expect(within(grid).getByLabelText("Gigabytes's tickspeed autobuyer paused")).toBeInTheDocument()
    fireEvent.click(gbTick)
    expect(game.actions.setTierTickspeedAutobuyerEnabled).toHaveBeenCalledWith('tier03', true)
    fireEvent.click(within(grid).getByRole('button', { name: "Kilobytes's autobuyer" }))
    expect(game.actions.setAutobuyerEnabled).toHaveBeenCalledWith('tier01', false)
  })
})

describe('Compute (Flops) rows (#1138)', () => {
  it('opens a tier\'s name and effect only from its symbol', async () => {
    const user = userEvent.setup()
    const state = { ...owned(), computeFlops: { ...owned().computeFlops, pageUnlocked: true, owned: { flop01: 3 } } }
    wrap(<ComputeFlopsPage game={makeGame(state)} />)
    const row = screen.getByLabelText('Cores · KFlops compute tier')
    expect(row.textContent).not.toContain('Cores')
    expect(row.textContent).toContain('Owned: 3')
    const symbol = within(row).getByRole('button', { name: 'KF: Cores (KFlops) details' })
    await user.click(within(row).getByText('3', { exact: true }))
    expect(symbol).toHaveAttribute('aria-expanded', 'false')

    await user.click(symbol)
    expect(symbol).toHaveFocus()
    expect(symbol).toHaveAttribute('aria-expanded', 'true')
    expect(row.textContent).toContain('Cores · KFlops')

    await user.keyboard('{Enter}')
    expect(symbol).toHaveAttribute('aria-expanded', 'false')
    expect(row.textContent).not.toContain('Cores · KFlops')
    await user.keyboard(' ')
    expect(symbol).toHaveAttribute('aria-expanded', 'true')
  })
})

describe('Firmware: shared Default Boost', () => {
  it.each([true, false])('uses the same picker with Sprints enabled = %s', enabled => {
    const previous = DAILY_CHALLENGES_FEATURE.enabled
    DAILY_CHALLENGES_FEATURE.enabled = enabled
    try {
      const state = createInitialGameState()
      const game = makeGame({
        ...state,
        purge: { ...state.purge, count: 1 },
        intro: { ...state.intro, capacity: 1e30 },
      })
      wrap(<PerksPage game={game} />)
      fireEvent.click(screen.getByRole('tab', { name: 'open automation' }))
      const picker = screen.getByRole('group', { name: 'default boost preference' })
      expect(within(picker).getByRole('button', { name: 'set default boost to eco' })).toHaveAttribute('aria-pressed', 'true')
      fireEvent.click(within(picker).getByRole('button', { name: 'set default boost to balanced' }))
      expect(game.actions.setDefaultComputeBoostType).toHaveBeenCalledWith('standard')
      fireEvent.click(screen.getByRole('tab', { name: 'open prestige' }))
      expect(screen.queryByRole('group', { name: 'sprint reward choice' })).not.toBeInTheDocument()
    } finally {
      DAILY_CHALLENGES_FEATURE.enabled = previous
    }
  })
})
