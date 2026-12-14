import { expect, test } from './player-test.js'
import { createInitialGameState, detectAchievements } from '../src/game/engine.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

const load = async (page, { progress = false } = {}) => {
  const initial = createInitialGameState()
  const state = progress ? detectAchievements({
    ...initial,
    intro: { ...initial.intro, capacity: 8192, byteCreated: true, mainGameUnlocked: true },
    achievements: {
      ...initial.achievements,
      counters: { ...initial.achievements.counters, pings: 256 },
    },
  }) : initial
  state.guides = {
    catalog: GUIDE_CATALOG,
    seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])),
  }
  await page.addInitScript(snapshot => {
    localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
  }, state)
  await page.goto('')
}

test('Progress groups and Stats sections have touch-sized headers and preserve keyboard focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 668 })
  await load(page)
  const progress = page.getByRole('button', { name: 'open progress', exact: true })
  await progress.click()
  const group = page.getByRole('button', { name: /^First session .* group$/i })
  await expect(group).toBeVisible()
  expect((await group.boundingBox()).height).toBeGreaterThanOrEqual(44)
  await progress.click()
  await expect(page.getByRole('heading', { name: 'Milestones', exact: true, level: 1 })).toBeVisible()
  await progress.click()

  const time = page.getByRole('button', { name: 'Time stats toggle' })
  await expect(time).toBeVisible()
  expect((await time.boundingBox()).height).toBeGreaterThanOrEqual(44)
  const controls = await time.getAttribute('aria-controls')
  expect(controls).toBeTruthy()
  const controlled = page.locator(`[id="${controls}"]`)
  await expect(controlled).toBeVisible()
  await time.press('Space')
  await expect(time).toBeFocused()
  await expect(time).toHaveAttribute('aria-expanded', 'false')
  await expect(controlled).toBeHidden()
  await time.press('Enter')
  await expect(controlled).toBeVisible()
})

test('Manual search counts only visible topics and nested disclosures are touch-sized', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 })
  await load(page)
  const tools = page.getByRole('button', { name: 'open tools', exact: true })
  await tools.click()
  await tools.click()

  const search = page.getByRole('searchbox', { name: 'Search unlocked topics' })
  await search.fill('bitrate')
  const status = page.getByRole('status').filter({ hasText: /unlocked topic/ })
  await expect(status).toHaveText('1 unlocked topic found.')
  await expect(page.getByRole('button', { name: 'Byte Foundry topic' })).toBeVisible()
  await search.fill('Storage')
  await expect(status).toHaveText('No unlocked topics match that search.')
  await expect(page.getByRole('button', { name: 'Storage topic' })).toHaveCount(0)

  await search.clear()
  await page.getByRole('button', { name: 'Overview topic' }).click()
  const subtopic = page.getByRole('button', { name: 'Troubleshooting subtopic' })
  expect((await subtopic.boundingBox()).height).toBeGreaterThanOrEqual(44)
  await subtopic.press('Enter')
  await expect(subtopic).toHaveAttribute('aria-expanded', 'true')
  await expect(subtopic).toBeFocused()
})

test('an achievement’s Manual link moves focus to its exact matching entry', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 })
  await load(page, { progress: true })
  await page.getByRole('button', { name: 'open progress', exact: true }).click()
  const group = page.getByRole('button', { name: /^First session .* group$/i })
  if (await group.getAttribute('aria-expanded') === 'false') await group.click()
  const series = page.getByRole('button', { name: /, Ping details$/i })
  await series.click()
  await page.getByRole('button', { name: 'Ping of Death in the Manual', exact: true }).click()

  const entry = page.getByRole('listitem').filter({ hasText: 'Counts every Ping you have ever made' })
  await expect(entry).toBeVisible()
  await expect(entry).toBeFocused()
})

test('the hidden Manual shortcut opens the first unlocked hit without changing ordinary search', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await load(page)
  const tools = page.getByRole('button', { name: 'open tools', exact: true })
  await tools.click()
  await tools.click()
  const search = page.getByRole('searchbox', { name: 'Search unlocked topics' })
  const status = page.getByRole('status').filter({ hasText: /unlocked topic/ })
  const firstTopic = page.getByRole('button', { name: 'Overview topic', exact: true })
  const shortcut = page.getByRole('button', { name: 'Open first search result', exact: true })
  const earned = () => page.evaluate(() => Boolean(JSON.parse(localStorage.getItem('tens_game_state'))
    .achievements.earned.feelingWacky))

  await search.fill('a')
  await expect(status).toHaveText(/^[0-9]+ unlocked topics found\.$/)
  const ordinaryCount = await status.innerText()
  await search.press('Enter')
  await expect(firstTopic).toHaveAttribute('aria-expanded', 'false')
  await expect(shortcut).toHaveCount(0)
  expect(await earned()).toBe(false)

  await search.fill('Im feeling wacky: storage')
  await expect(status).toHaveText('No unlocked topics match that search.')
  await shortcut.click()
  await expect(search).toHaveValue('Im feeling wacky: storage')
  expect(await earned()).toBe(false)

  await search.fill('I’m FEELING WACKY: a')
  await expect(status).toHaveText(ordinaryCount)
  await expect(shortcut).toBeVisible()
  await search.press('Enter')
  await expect(firstTopic).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('button', { name: 'Byte Foundry topic', exact: true })).toHaveAttribute('aria-expanded', 'false')
  await expect(search).toHaveValue('')
  await expect(page.locator('#manual-topic-overview-section-content')).toBeFocused()
  await expect.poll(earned).toBe(true)
})
