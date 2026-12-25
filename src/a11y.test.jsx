import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { afterEach, beforeAll, beforeEach, vi } from 'vitest'
import { applyAutobuyerMilestones } from 'game/engine'
import { INTRO_COMPUTE_CORE_UNLOCK_CAPACITY } from 'game/layers'
import App from './App'

// Lazy page chunks: load once up front so no case depends on chunk timing.
beforeAll(() => Promise.all([
  import('pages/AchievementsPage'), import('pages/ChallengesPage'), import('pages/PerksPage'),
  import('pages/ArenaPage'), import('pages/InfoPage'), import('pages/MilestonesPage'),
  import('pages/SettingsPage'), import('pages/StatsPage'),
]))

beforeEach(() => {
  localStorage.clear()
  window.matchMedia = vi.fn().mockImplementation(query => ({
    matches: false, media: query, onchange: null,
    addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
  }))
  localStorage.setItem('tens_game_state', JSON.stringify(applyAutobuyerMilestones({
    intro: { mainGameUnlocked: true },
    purge: { count: 5, points: 1e6 },
  })))
})

afterEach(() => cleanup())

const AXE_OPTIONS = {
  // jsdom computes no layout/colors; contrast is covered by theme/contrast.js and its tests.
  rules: { 'color-contrast': { enabled: false } },
}

const pages = [
  ['Foundry', 'open byte foundry', /foundry/i],
  ['Factory', 'open byte factory', /factory/i],
  ['Compute', 'open compute', /compute/i],
  ['Sprints', 'open sprints', /sprints/i],
  ['Upgrades', 'open upgrades', /firmware/i],
  ['Challenges', 'open challenges', /challenges/i],
  ['Progress', 'open progress', /achievements|progress/i],
  ['Stats', 'open stats', /statistics/i],
  ['Manual', 'open manual', /manual/i],
  ['Settings', 'open settings', /settings/i],
]

test.each(pages)('%s has no serious or critical axe violations', async (_name, navLabel, title) => {
  const user = userEvent.setup()
  const { container } = render(<App />)
  await user.click(await screen.findByRole('button', { name: new RegExp(`^${navLabel}$`, 'i') }))
  await waitFor(() => expect(container.querySelector('h1')).toHaveTextContent(title))
  const { violations } = await axe.run(container, AXE_OPTIONS)
  const serious = violations.filter(v => v.impact === 'serious' || v.impact === 'critical')
  expect(serious.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([])
}, 20000)

test('Foundry with disks and caches has no serious or critical axe violations (#1562)', async () => {
  const user = userEvent.setup()
  const saved = JSON.parse(localStorage.getItem('tens_game_state'))
  localStorage.setItem('tens_game_state', JSON.stringify({
    ...saved,
    intro: { ...saved.intro, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY },
  }))
  const { container } = render(<App />)
  await user.click(await screen.findByRole('button', { name: /^open byte foundry$/i }))
  await waitFor(() => expect(container.querySelector('h1')).toHaveTextContent(/foundry/i))
  expect(screen.getAllByRole('img', { name: /cache block/i }).length).toBeGreaterThan(0)
  expect(screen.getAllByRole('img', { name: /not yet built.*disk/i }).length).toBeGreaterThan(0)
  const { violations } = await axe.run(container, AXE_OPTIONS)
  const serious = violations.filter(v => v.impact === 'serious' || v.impact === 'critical')
  expect(serious.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([])
}, 20000)

async function expectNoSeriousViolations(container) {
  const { violations } = await axe.run(container, AXE_OPTIONS)
  const serious = violations.filter(v => v.impact === 'serious' || v.impact === 'critical')
  expect(serious.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([])
}

test('Power has no serious or critical axe violations (#1275)', async () => {
  const user = userEvent.setup()
  const saved = JSON.parse(localStorage.getItem('tens_game_state'))
  localStorage.setItem('tens_game_state', JSON.stringify({
    ...saved,
    intro: { ...saved.intro, capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY },
  }))
  const { container } = render(<App />)
  await user.click(await screen.findByRole('button', { name: /^open power$/i }))
  await waitFor(() => expect(container.querySelector('h1')).toHaveTextContent(/power/i))
  await expectNoSeriousViolations(container)
}, 20000)

test('Progress → Milestones has no serious or critical axe violations (#1275)', async () => {
  const user = userEvent.setup()
  const { container } = render(<App />)
  await user.click(await screen.findByRole('button', { name: /^open progress$/i }))
  await user.click(await screen.findByRole('tab', { name: /milestones/i }))
  await waitFor(() => expect(container.querySelector('h2')).toHaveTextContent(/milestones/i))
  await expectNoSeriousViolations(container)
}, 20000)
