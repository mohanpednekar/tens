import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { ThemeProvider } from 'styled-components'
import ProgressTabs from 'components/AppMenu'
import { createInitialGameState } from 'game/engine'
import { ACHIEVEMENTS_FEATURE, ACHIEVEMENT_DEFINITIONS, ACHIEVEMENT_STAR_PRODUCTION_BONUS } from 'game/layers'
import InfoPage from 'pages/InfoPage'
import { buildTheme } from 'theme/tokens'
import AchievementsPage from '.'

const renderWithTheme = ui => render(<ThemeProvider theme={buildTheme('dark')}>{ui}</ThemeProvider>)
// Groups in progress start open, the rest collapsed; most tests open every group first (`renderOpen`).
const groupButton = name => new RegExp(`^${name}( · .+)? · \\d+/\\d+.* group$`)
const openAll = () => screen.queryAllByRole('button', { expanded: false, name: / group$/ }).forEach(button => fireEvent.click(button))
const renderOpen = ui => { const result = renderWithTheme(ui); openAll(); return result }
// A series (merged or not) opens its levels from its name.
const openSeries = name => fireEvent.click(screen.getByLabelText(new RegExp(`, ${name} details$`)))
const gameWith = (earned, patch = {}) => ({ state: { ...createInitialGameState(), achievements: { earned, counters: { pings: 0 } }, ...patch } })
// A save past the Foundry gate, so the Factory/Foundry groups are no longer spoilers.
const mainGame = initial => ({ intro: { ...initial.intro, mainGameUnlocked: true } })
const gameInMain = (earned, patch = {}) => {
  const initial = createInitialGameState()
  return gameWith(earned, { ...mainGame(initial), ...patch })
}

beforeEach(() => { ACHIEVEMENTS_FEATURE.enabled = true })
afterEach(() => { ACHIEVEMENTS_FEATURE.enabled = false })

describe('AchievementsPage', () => {
  it('opens groups in progress and collapses untouched or finished ones; the heading toggles', () => {
    renderWithTheme(<AchievementsPage game={gameInMain({ ...Object.fromEntries(ACHIEVEMENT_DEFINITIONS.filter(def => def.group === 'firstSession').map(def => [def.id, true])), reclaim1: true })} />)
    const heading = name => screen.getByRole('button', { name: groupButton(name) })
    // Finished: collapsed, count and bonus on the heading.
    expect(heading('First session').getAttribute('aria-expanded')).toBe('false')
    expect(within(screen.getByLabelText('First session achievement group')).queryAllByLabelText(/achievement/)).toHaveLength(0)
    // In progress: open.
    expect(heading('Foundry').getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByLabelText('Reclamation achievement level 1 of 5')).toBeTruthy()
    // Untouched: collapsed until tapped.
    expect(heading('Level power').getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByLabelText('Level power achievement level 0 of 10')).toBeNull()
    fireEvent.click(heading('Level power'))
    expect(screen.getByLabelText('Level power achievement level 0 of 10')).toBeTruthy()
    // The heading's accessible name carries its visible text.
    expect(heading('Foundry').getAttribute('aria-label')).toBe('Foundry · Flush with success · 1/5 group')
    fireEvent.click(heading('Foundry'))
    expect(screen.queryByLabelText('Reclamation achievement level 1 of 5')).toBeNull()
    // Finished rows carry a ✓ announced as "done".
    fireEvent.click(heading('First session'))
    expect(within(screen.getByLabelText('First session achievement group')).getAllByRole('img', { name: 'done' })[0].textContent).toBe('✓')
  })

  it('keeps each group default open state when an achievement is earned while the page is shown', () => {
    const { rerender } = renderWithTheme(<AchievementsPage game={gameInMain({ reclaim1: true })} />)
    const all = Object.fromEntries(ACHIEVEMENT_DEFINITIONS.filter(def => def.group === 'foundry').map(def => [def.id, true]))
    rerender(<ThemeProvider theme={buildTheme('dark')}><AchievementsPage game={gameInMain({ ...all, levelPower1: true })} /></ThemeProvider>)
    // Foundry finished and Level power started meanwhile: neither changes until tapped.
    expect(screen.getByRole('button', { name: groupButton('Foundry') }).getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByRole('button', { name: groupButton('Level power') }).getAttribute('aria-expanded')).toBe('false')
  })

  it('starts fresh group defaults for a new save epoch (App keys the page by it)', () => {
    const all = Object.fromEntries(ACHIEVEMENT_DEFINITIONS.filter(def => def.group === 'foundry').map(def => [def.id, true]))
    const page = (game, epoch) => <ThemeProvider theme={buildTheme('dark')}><AchievementsPage game={game} key={epoch} /></ThemeProvider>
    const { rerender } = render(page(gameInMain({ reclaim1: true }), 0))
    expect(screen.getByRole('button', { name: groupButton('Foundry') }).getAttribute('aria-expanded')).toBe('true')
    // Same epoch: the default holds. New epoch (slot switch, import, reset): recomputed for the new save.
    rerender(page(gameInMain(all), 0))
    expect(screen.getByRole('button', { name: groupButton('Foundry') }).getAttribute('aria-expanded')).toBe('true')
    rerender(page(gameInMain(all), 1))
    expect(screen.getByRole('button', { name: groupButton('Foundry') }).getAttribute('aria-expanded')).toBe('false')
  })

  it('lists groups with earned counts and marks earned vs unearned', () => {
    renderOpen(<AchievementsPage game={gameWith({ helloWorld: true })} />)
    expect(screen.getByLabelText('First session 1 of 7 earned')).toBeTruthy()
    expect(screen.queryByLabelText('Hello, World achievement earned')).toBeNull()
    expect(screen.getByLabelText('Ping achievement level 1 of 2')).toBeTruthy()
    fireEvent.click(screen.getByLabelText(/Ping details$/))
    expect(screen.getByLabelText('Ping level 1 earned')).toBeTruthy()
    expect(screen.getByLabelText('Ping level 2 not yet earned')).toBeTruthy()
  })

  it('shows total stars with a bonus for fully completed groups', () => {
    const first = ACHIEVEMENT_DEFINITIONS.filter(def => def.group === 'firstSession')
    const earned = Object.fromEntries(first.map(def => [def.id, true]))
    renderOpen(<AchievementsPage game={gameWith({ ...earned, levelPower1: true })} />)
    // 7 first-session stars + 1 completion bonus (10%, rounded up) + 1 level power star
    expect(screen.getByLabelText(/^total stars 9 of /)).toBeTruthy()
    // Section shows only its completion bonus once complete (no per-section star counts)
    expect(screen.getByText('7/7 · +1 star')).toBeTruthy()
    expect(screen.queryByText(/stars? \d+\/\d+/, { selector: 'span' })).toBeNull()
    // Header: "<earned>/<max> stars · +N%" on one line.
    expect(screen.getByLabelText(/^total stars 9 of \d+, including 1 bonus$/).textContent).toMatch(/^9\/\d+ stars$/)
  })

  it('collapses the tier purchases into one leveled row', () => {
    renderOpen(<AchievementsPage game={gameWith({ tier01Bought: true, tier02Bought: true, tier03Bought: true })} />)
    expect(screen.getByLabelText('First purchase achievement level 3 of 10')).toBeTruthy()
    expect(screen.getByLabelText('Quetta broke achievement not yet earned')).toBeTruthy()
  })

  it('collapses ordered steps into one leveled row', () => {
    renderOpen(<AchievementsPage game={gameWith({ levelPower1: true, levelPower2: true, overclockStep1: true })} />)
    // Single-series groups merge with their series: the row shows without expanding, under the group heading.
    expect(within(screen.getByLabelText('Level power achievement group')).getAllByLabelText(/achievement level/)).toHaveLength(1)
    expect(screen.getByLabelText('Level power achievement level 2 of 10')).toBeTruthy()
    // The heading names the group's latest earned witty name.
    expect(screen.getByLabelText('Level power latest Five alive').textContent).toBe('Five alive')
    expect(screen.getByLabelText('Overclock step achievement level 1 of 3')).toBeTruthy()
  })

  it('keeps an earned row in its definition place (not moved down), marked with a ✓', () => {
    renderOpen(<AchievementsPage game={gameWith({ helloWorld: true, itCompiles: true })} />)
    const labels = within(screen.getByLabelText('First session achievement group'))
      .getAllByLabelText(/ achievement (level|earned|not yet earned)/).map(row => row.getAttribute('aria-label'))
    // It compiles (earned) still sits between the Ping series and Kibi, not Kilo (unearned), as in the registry.
    expect(labels.indexOf('It compiles, ship it achievement earned')).toBeLessThan(labels.indexOf('Kibi, not Kilo achievement not yet earned'))
    expect(labels.indexOf('It compiles, ship it achievement earned')).toBeGreaterThan(labels.findIndex(label => label.startsWith('Ping achievement level')))
    expect(within(screen.getByLabelText('It compiles, ship it achievement earned')).getByRole('img', { name: 'done' })).toBeTruthy()
  })

  it('masks secret achievements until earned and hides platform-dependent ones', () => {
    const original = [...ACHIEVEMENT_DEFINITIONS]
    ACHIEVEMENT_DEFINITIONS.push(
      { id: 'testSecret', name: 'Hidden Name', group: 'firstSession', trigger: 'Hidden trigger', secret: true, platformDependent: false, bonus: null, condition: { kind: 'none' } },
      { id: 'testPlatform', name: 'Platform Name', group: 'firstSession', trigger: 'Platform trigger', secret: false, platformDependent: true, bonus: null, condition: { kind: 'none' } },
    )
    try {
      const { unmount } = renderOpen(<AchievementsPage game={gameWith({})} />)
      expect(screen.getByLabelText('??? achievement not yet earned')).toBeTruthy()
      expect(screen.queryByText('Hidden trigger')).toBeNull()
      expect(screen.queryByText('Platform Name')).toBeNull()
      expect(screen.queryByLabelText('Platform Name details')).toBeNull()
      unmount()
      renderOpen(<AchievementsPage game={gameWith({ testSecret: true })} />)
      // Earned: the row stays in its place in the group, marked with a ✓.
      const row = screen.getByLabelText('Hidden Name achievement earned')
      expect(within(row).getByRole('img', { name: 'done' }).textContent).toBe('✓')
      const rows = within(screen.getByLabelText('First session achievement group')).getAllByLabelText(/ achievement (level|earned|not yet earned)/)
      expect(rows[rows.length - 1]).toBe(row)
      fireEvent.click(screen.getByLabelText('Hidden Name details'))
      expect(screen.getByText(/Hidden trigger/)).toBeTruthy()
    } finally {
      ACHIEVEMENT_DEFINITIONS.length = 0
      ACHIEVEMENT_DEFINITIONS.push(...original)
    }
  })
})

describe('Progress achievements subtab', () => {
  it('is shown only while the feature is on', () => {
    const { unmount } = renderWithTheme(<ProgressTabs currentPage="milestones" onNavigate={() => {}} />)
    expect(screen.getByLabelText('open achievements')).toBeTruthy()
    unmount()
    ACHIEVEMENTS_FEATURE.enabled = false
    renderWithTheme(<ProgressTabs currentPage="milestones" onNavigate={() => {}} />)
    expect(screen.queryByLabelText('open achievements')).toBeNull()
  })

  it('shows requirement progress, and only real rewards, before and after earning', () => {
    const state = { ...createInitialGameState(), achievements: { earned: { helloWorld: true }, counters: { pings: 100 } } }
    renderOpen(<AchievementsPage game={{ state }} />)
    expect(screen.getByText(/Next: Ping of Death · Ping ×256 · 100\/256/)).toBeTruthy()
    fireEvent.click(screen.getByLabelText(/Ping details$/))
    // No bonus => no reward line (stars are score, not a reward)
    expect(screen.queryByLabelText(/Ping level \d reward/)).toBeNull()
    expect(screen.queryByText(/⭐ 1 star/)).toBeNull()
    // Binary achievement: lock until earned
    expect(screen.getByLabelText('Kibi, not Kilo achievement not yet earned').textContent).toContain('0/10')
    // Unearned: the short requirement sits under the name, after the ◎ symbol.
    expect(screen.getByLabelText('It compiles, ship it requirement').textContent).toBe('◎Compile')
  })

  it('shows the real bonus reward before and after earning (full text for short series)', () => {
    const { unmount } = renderOpen(<AchievementsPage game={gameInMain({}, { purchased: { tier10: 1 } })} />)
    openSeries('Overclock step')
    expect(screen.getByLabelText('Overclock step level 1 reward pending').textContent).toMatch(/^🎁Each later Overclock needs 1 fewer/)
    unmount()
    renderOpen(<AchievementsPage game={gameInMain({ overclockStep1: true }, { purchased: { tier10: 1 } })} />)
    openSeries('Overclock step')
    expect(screen.getByLabelText('Overclock step level 1 reward earned').textContent).toMatch(/^🎁Each later Overclock needs 1 fewer/)
  })

  it('long series list one short line per level', () => {
    renderOpen(<AchievementsPage game={gameInMain({ tier01Bought: true })} />)
    fireEvent.click(screen.getByLabelText(/First purchase details$/))
    expect(screen.getByLabelText('First purchase level 1 earned').textContent).toMatch(/^✓1\. Kilo-what\?◎Buy /)
    expect(screen.getByLabelText('First purchase level 2 not yet earned').textContent).toMatch(/^○2\. Mega bite◎Buy /)
    // Later steps stay spoilers until the step before them is earned.
    expect(screen.getByLabelText('First purchase level 3 not yet revealed').textContent).toBe('🔒3. Giga-what now')
  })

  it('Reclamation is a five-level series by pools compacted, each level listing its own short reward', () => {
    const { unmount } = renderOpen(<AchievementsPage game={gameInMain({ reclaim1: true })} />)
    openSeries('Reclamation')
    expect(screen.getByLabelText('Reclamation level 1 earned').textContent).toBe('✓1. Flush with success◎Flush a pool🎁Disk step 2%')
    expect(screen.getByLabelText('Reclamation level 2 not yet earned').textContent).toBe('○2. Garbage, collected◎Flush 3 pools · 0/3🎁Disk step 3%')
    expect(screen.getByLabelText('Reclamation level 5 not yet revealed').textContent).toBe('🔒5. The Great Flushening')
    expect(screen.getByLabelText('Reclamation achievement level 1 of 5')).toBeTruthy()
    // The heading shows the latest earned level's witty name.
    expect(screen.getByLabelText('Foundry latest Flush with success')).toBeTruthy()
    // Expanded: one full-width segment per level.
    expect(screen.getByLabelText('Reclamation levels 1 of 5').children).toHaveLength(5)
    expect(screen.getByText(/^Disk step 2%: Disk-size steps without a Flush Pool upgrade close 2% of the gap/)).toBeTruthy()
    // Rewards of still-hidden levels are not explained yet.
    expect(screen.queryByText(/^One Upgrade does both:/)).toBeNull()
    unmount()
    renderOpen(<AchievementsPage game={gameInMain({ reclaim1: true, reclaim2: true, reclaim3: true, reclaim4: true })} />)
    openSeries('Reclamation')
    expect(screen.getByLabelText('Reclamation level 5 not yet earned').textContent).toBe('○5. The Great Flushening◎Flush every pool · 0/10🎁One Upgrade does both')
    expect(screen.getByText("Lake speed +5%: Every Data Lake fills at +5% more of its pool's Bandwidth")).toBeTruthy()
    expect(screen.getByText(/^One Upgrade does both: Bitrate always matches Capacity/)).toBeTruthy()
  })

  it('collapsed series show the next requirement and reward until every level is done', () => {
    const { unmount } = renderOpen(<AchievementsPage game={gameInMain({ reclaim1: true })} />)
    // Merged group: the series row shows its Next line while the row itself is not expanded.
    expect(screen.getByLabelText('Reclamation achievement level 1 of 5').textContent).toMatch(/^Next: Garbage, collected◎Flush 3 pools · 0\/3🎁/)
    expect(screen.getByLabelText('Reclamation next reward').textContent).toBe('🎁Disk step 3%')
    unmount()
    const all = Object.fromEntries(ACHIEVEMENT_DEFINITIONS.filter(def => def.group === 'foundry').map(def => [def.id, true]))
    renderOpen(<AchievementsPage game={gameWith(all)} />)
    expect(screen.getByLabelText('Reclamation achievement level 5 of 5')).toBeTruthy()
    expect(screen.getByLabelText('Foundry latest The Great Flushening')).toBeTruthy()
    // A finished merged series has no Next step, so its toggle reads the level count.
    expect(screen.getByLabelText('All 5 levels, Reclamation details')).toBeTruthy()
    expect(within(screen.getByLabelText('Foundry achievement group')).queryByText(/^Next:/)).toBeNull()
    expect(screen.queryByLabelText('Reclamation next reward')).toBeNull()
  })

  it('states a bonus shared by every level once', () => {
    renderOpen(<AchievementsPage game={gameInMain({})} />)
    openSeries('Level power')
    expect(screen.getByText(/Each level: The per-level production multiplier/)).toBeTruthy()
    expect(screen.queryByLabelText(/Level power level 1 reward/)).toBeNull()
  })

  it('clamps progress to the target while the achievement is still unearned', () => {
    const state = { ...createInitialGameState(), achievements: { earned: { helloWorld: true }, counters: { pings: 300 } } }
    renderOpen(<AchievementsPage game={{ state }} />)
    expect(screen.getByText(/Next: Ping of Death · Ping ×256 · 256\/256/)).toBeTruthy()
  })

  it('shows a lock on series with no level reached and on unearned levels', () => {
    renderOpen(<AchievementsPage game={gameInMain({})} />)
    expect(screen.getByLabelText('Level power achievement level 0 of 10').textContent).not.toContain('Lv')
    // One flat segment per level; nothing earned, so the heading has no latest name and the toggle names the next step.
    expect(screen.getByLabelText('Level power levels 0 of 10').children).toHaveLength(10)
    expect(screen.queryByLabelText(/^Level power latest/)).toBeNull()
    expect(screen.getByLabelText('Next: High five, Level power details').textContent).toBe('Next: High five')
    expect(screen.getByText('KB level 5 · 0/5')).toBeTruthy()
    expect(screen.getByLabelText('Level power next reward').textContent).toBe('🎁+0.05 per-level multiplier')
  })

  it('Up next lists the closest unfinished achievements, most complete first, and only revealed ones', () => {
    const { unmount } = renderOpen(<AchievementsPage game={gameInMain({ helloWorld: true }, { achievements: { earned: { helloWorld: true }, counters: { pings: 200, maxRapidClicks: 6 } } })} />)
    const card = screen.getByLabelText('up next')
    expect(within(card).getAllByLabelText(/up next \d+ of \d+$/).map(item => item.getAttribute('aria-label'))).toEqual([
      'Ping of Death up next 200 of 256',
      'Click fast, buy max up next 6 of 10',
    ])
    expect(within(card).getByLabelText('Click fast, buy max up next details').textContent).toBe('◎Click ×10 in 1 s🎁Unlocks Buy max')
    // A labelled progress keeps its label (Best) in Up next too.
    expect(within(card).getByText('Best: 6/10')).toBeTruthy()
    unmount()
    // Under one whole step (e.g. a fraction of a second of a timer) is not progress yet: no 0/x item.
    const { unmount: unmountFraction } = renderOpen(<AchievementsPage game={gameInMain({}, { achievements: { earned: {}, counters: { pings: 0, maxRapidClicks: 0.5 } } })} />)
    expect(screen.queryByLabelText('up next')).toBeNull()
    unmountFraction()
    // Nothing in progress: no card.
    renderOpen(<AchievementsPage game={gameInMain({})} />)
    expect(screen.queryByLabelText('up next')).toBeNull()
  })

  it('Up next never lists a spoiler-hidden series step or a secret achievement', () => {
    // Ping of Death has progress, but its previous step (Hello, World) is unearned, so it stays hidden.
    const counters = { pings: 200, maxRapidClicks: 6 }
    const { unmount } = renderOpen(<AchievementsPage game={gameInMain({}, { achievements: { earned: {}, counters } })} />)
    expect(within(screen.getByLabelText('up next')).getAllByLabelText(/up next \d+ of \d+$/).map(item => item.getAttribute('aria-label'))).toEqual([
      'Click fast, buy max up next 6 of 10',
    ])
    unmount()
    const clickFast = ACHIEVEMENT_DEFINITIONS.find(def => def.name === 'Click fast, buy max')
    clickFast.secret = true
    try {
      renderOpen(<AchievementsPage game={gameInMain({}, { achievements: { earned: {}, counters } })} />)
      expect(screen.queryByLabelText('up next')).toBeNull()
    } finally {
      clickFast.secret = false
    }
  })

  it('a requirement sits under the name in its short form; tapping the name shows the full text', () => {
    const initial = createInitialGameState()
    renderOpen(<AchievementsPage game={gameWith({}, { intro: { ...initial.intro, mainGameUnlocked: true, capacity: 8 * 1024 * 1024 } })} />)
    const summary = screen.getByLabelText('Sprint and Spend requirement')
    expect(summary.textContent).toBe('◎Sprint to 25%, then fund a disk')
    // Same column as the name.
    expect(summary.parentElement.textContent).toMatch(/^Sprint and Spend/)
    fireEvent.click(screen.getByLabelText('Sprint and Spend details'))
    expect(screen.getByText(/^In live staging, fill from 10% to 25%/)).toBeTruthy()
  })

  it('every row uses the same anatomy: ◎ requirement, 🎁 reward (good colour once earned), and a lock while not revealed', () => {
    const { unmount } = renderOpen(<AchievementsPage game={gameInMain({})} />)
    const hidden = screen.getByLabelText('Warranty void achievement not yet earned')
    expect(within(hidden).getByRole('img', { name: 'not yet revealed' })).toBeTruthy()
    expect(within(hidden).queryByRole('img', { name: 'requirement' })).toBeNull()
    const pending = screen.getByLabelText('Click fast, buy max achievement not yet earned')
    expect(within(pending).getAllByRole('img').map(img => img.getAttribute('aria-label'))).toEqual(['requirement', 'reward'])
    unmount()
    renderOpen(<AchievementsPage game={gameWith({ quettaSpent: true, tier10Bought: true }, { purchased: { tier10: 1 } })} />)
    const earned = screen.getByLabelText('Quetta broke achievement earned')
    expect(within(earned).getAllByRole('img').map(img => img.getAttribute('aria-label'))).toEqual(['requirement', 'reward', 'done'])
    expect(getComputedStyle(screen.getByLabelText('Quetta broke reward earned')).color).not.toBe(getComputedStyle(screen.getByLabelText('Quetta broke requirement')).color)
  })

  it('every achievement has short requirement text for the one-line view', () => {
    expect(ACHIEVEMENT_DEFINITIONS.filter(def => !def.short && !def.selfExplanatory).map(def => def.id)).toEqual([])
  })

  it('shows no (0/1) on level-1 one-shot steps', () => {
    renderOpen(<AchievementsPage game={gameInMain({})} />)
    // A merged series' Next toggle has the requirement on the line under it.
    expect(screen.getByLabelText('Reclamation achievement level 0 of 5').textContent).toMatch(/^Next: Flush with success◎Flush a pool(🎁|$)/)
    expect(screen.getByText('Next: Accelerate 1')).toBeTruthy()
  })

  it('a compact series with no rewards shows no reward explanations', () => {
    renderOpen(<AchievementsPage game={gameWith({}, mainGame(createInitialGameState()))} />)
    fireEvent.click(screen.getByLabelText(/First purchase details$/))
    expect(screen.queryByText(/↑:/)).toBeNull()
  })

  it('groups from layers not reached yet are not listed at all, names included', () => {
    const { unmount } = renderOpen(<AchievementsPage game={gameWith({})} />)
    for (const name of ['Reboot', 'Overclock step', 'Power', 'First Purge and after']) {
      expect(screen.queryByLabelText(`${name} achievement group`)).toBeNull()
    }
    expect(screen.queryByText(/Kernel panic|Popcorn/)).toBeNull()
    expect(screen.getByLabelText(/^total stars \d+ of \d+$/).textContent).not.toMatch(/\/(\d{3})/)
    unmount()
    renderOpen(<AchievementsPage game={gameWith({}, { era: { count: 1 } })} />)
    // Collapsed: the short requirement; expanded: the full one.
    expect(screen.getByText('Reformat Foundry')).toBeTruthy()
    fireEvent.click(screen.getByLabelText('rm -rf details'))
    expect(screen.getByText('Reformat the Byte Foundry')).toBeTruthy()
  })

  it('the click achievement shows the best run so far while unearned', () => {
    renderOpen(<AchievementsPage game={gameInMain({}, { achievements: { earned: {}, counters: { pings: 0, maxRapidClicks: 6 } } })} />)
    expect(screen.getByLabelText('Click fast, buy max requirement').textContent).toBe('◎Click ×10 in 1 s · Best: 6/10')
    // The best shows once: the bare badge number is hidden for this row.
    expect(within(screen.getByLabelText('Early Factory achievement group')).getAllByText(/6\/10/)).toHaveLength(1)
  })

  it('a revealed row shows its requirement, and its reward once earned, without expanding', () => {
    const { unmount } = renderOpen(<AchievementsPage game={gameWith({}, { era: { count: 1 } })} />)
    expect(screen.getByLabelText('Kernel panic requirement').textContent).toBe('◎Reboot ×2 in 1 h')
    unmount()
    renderOpen(<AchievementsPage game={gameWith({ quettaSpent: true, tier10Bought: true }, { purchased: { tier10: 1 } })} />)
    expect(screen.getByLabelText('Quetta broke requirement').textContent).toMatch(/^◎/)
    expect(screen.getByLabelText('Quetta broke reward earned').textContent).toMatch(/^🎁/)
  })
})

describe('Manual achievements section', () => {
  it('explains stars, bonuses, secrets and resets with constant-derived numbers', () => {
    const initial = createInitialGameState()
    renderWithTheme(<InfoPage game={{ state: { ...initial, intro: { ...initial.intro, mainGameUnlocked: true } } }} />)
    fireEvent.click(screen.getByRole('button', { name: /^Achievements topic$/i }))
    const section = screen.getByLabelText('achievements section')
    expect(section.textContent).toContain(`${Math.round(ACHIEVEMENT_STAR_PRODUCTION_BONUS * 1000) / 10}% production`)
    expect(section.textContent).toContain('Some achievements and completed groups give bonuses')
    expect(section.textContent).toContain('???')
    expect(section.textContent).toContain('full Reset')
  })
})
