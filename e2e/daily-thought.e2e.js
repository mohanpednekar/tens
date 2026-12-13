import { expect, test } from './player-test.js'
import { DAILY_THOUGHT_KEY, DAILY_THOUGHTS } from '../src/components/DailyThought/thoughts.js'
import { buyTier, detectAchievements } from '../src/game/engine.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

const dailyCard = page => page.getByRole('complementary', { name: 'Thought for the day' })

const seedFactory = async (page, theme, layout = null) => {
  await page.addInitScript(({ snapshot, theme, layout }) => {
    if (sessionStorage.getItem('daily-thought-seeded')) return
    localStorage.setItem('tens_theme_preference', theme)
    localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
    if (layout) localStorage.setItem('tens_layout_preference', JSON.stringify(layout))
    sessionStorage.setItem('daily-thought-seeded', 'yes')
  }, {
    theme, layout,
    snapshot: {
      ...detectAchievements(buyTier('tier01')(SEEDS.s2())),
      guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) },
    },
  })
  await page.goto('')
}


for (const theme of ['dark', 'light']) {
  test(`an existing player sees a dismissible daily thought in ${theme} mode, with no replay after reload`, async ({ page }) => {
    const width = 320
    await page.setViewportSize({ width, height: 668 })
    await seedFactory(page, theme)
    const card = dailyCard(page)
    await expect(card).toHaveText(/Thought for the day/)
    await expect(card).toContainText(DAILY_THOUGHTS[0])
    const bounds = await card.boundingBox()
    expect(bounds.x).toBeGreaterThanOrEqual(16)
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(width - 16)
    await expect(card).toHaveCSS('pointer-events', 'none')
    await expect(page.getByRole('navigation', { name: 'main navigation' })).toBeVisible()
    const close = card.getByRole('button', { name: 'Dismiss thought for the day' })
    await expect(close).toHaveCSS('pointer-events', 'auto')
    await close.press('Enter')
    await expect(card).toHaveCount(0)
    const stored = await page.evaluate(key => localStorage.getItem(key), DAILY_THOUGHT_KEY)
    expect(JSON.parse(stored).index).toBe(0)
    await page.reload()
    await expect(page.getByRole('heading', { name: 'Byte Factory', exact: true, level: 1 })).toBeVisible()
    // Wait beyond the 750 ms quiet window so absence proves that the claim survives reload.
    await page.waitForTimeout(900)
    await expect(card).toHaveCount(0)
    expect(await page.evaluate(key => localStorage.getItem(key), DAILY_THOUGHT_KEY)).toBe(stored)
  })
}

test('the first session does not show or spend the thought, even after Compile', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 668 })
  await page.goto('')
  await expect(page.getByRole('dialog', { name: 'One bit left' })).toBeVisible()
  await expect(dailyCard(page)).toHaveCount(0)
  await page.getByRole('button', { name: 'Start', exact: true }).click()
  const ping = page.getByRole('button', { name: 'ping to generate a bit' })
  await ping.click()
  await expect(page.getByRole('heading', { name: 'Collect 8 bits' })).toBeVisible()
  expect(await page.evaluate(key => localStorage.getItem(key), DAILY_THOUGHT_KEY)).toBeNull()
  for (let i = 1; i < 8; i += 1) await ping.click()
  await page.getByRole('button', { name: 'compile 8 bits into a Byte' }).click()
  const mission = page.getByRole('heading', { name: /^Grow the Data Stream to / })
  await expect(mission).toBeVisible()
  // Outwait the achievement toast(s) plus the card's 750 ms quiet window.
  await page.waitForTimeout(13000)
  await expect(dailyCard(page)).toHaveCount(0)
  expect(await page.evaluate(key => localStorage.getItem(key), DAILY_THOUGHT_KEY)).toBeNull()
  await page.reload()
  await expect(mission).toBeVisible()
  await expect(dailyCard(page)).toContainText(DAILY_THOUGHTS[0], { timeout: 15000 })
})


test('Settings rereads the exact shown pun after reload and removes it on the next local date', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 })
  await page.clock.setFixedTime(new Date('2026-12-07T10:00:00Z'))
  await seedFactory(page, 'light')
  const card = dailyCard(page)
  await expect(card).toContainText(DAILY_THOUGHTS[0])
  const shown = await card.getByText(DAILY_THOUGHTS[0], { exact: true }).textContent()
  await card.getByRole('button', { name: 'Dismiss thought for the day' }).press('Enter')
  const stored = await page.evaluate(key => localStorage.getItem(key), DAILY_THOUGHT_KEY)
  await page.reload()

  const tools = page.getByRole('button', { name: 'open tools', exact: true })
  const item = page.getByRole('button', { name: 'Thought for the day settings', exact: true })
  for (let i = 0; i < 3 && !await item.isVisible(); i += 1) await tools.click()
  await item.click()
  const reading = page.getByRole('region', { name: 'today’s thought' })
  await expect(reading.getByText(shown, { exact: true })).toBeVisible()
  await expect(card).toHaveCount(0)
  expect(await page.evaluate(key => localStorage.getItem(key), DAILY_THOUGHT_KEY)).toBe(stored)

  await page.clock.setFixedTime(new Date('2026-12-08T10:00:00Z'))
  // e2e:allow-synthetic Mocked page lifecycle or device sensor, not a control activation.
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  await expect(item).toHaveCount(0)
  await expect(reading).toHaveCount(0)
  expect(await page.evaluate(key => localStorage.getItem(key), DAILY_THOUGHT_KEY)).toBe(stored)
})


const holdDailyClaim = async context => {
  const holder = await context.newPage()
  await holder.route('**/daily-thought-lock-holder', route => route.fulfill({
    body: 'Daily thought lock holder',
    contentType: 'text/html',
  }))
  await holder.goto('daily-thought-lock-holder')
  await holder.evaluate(key => new Promise(resolve => {
    void navigator.locks.request(key, () => new Promise(release => {
      window.releaseDailyThought = release
      resolve()
    }))
  }), DAILY_THOUGHT_KEY)
  return holder
}

test('a daily thought stays above the right-side Factory Purge meter with Foundry primary', async ({ page, context }) => {
  await page.setViewportSize({ width: 1133, height: 800 })
  const holder = await holdDailyClaim(context)
  await page.bringToFront()
  await seedFactory(page, 'dark', { mode: 'split', pins: { foundry: 'game' } })
  await page.getByRole('button', { name: 'open byte foundry', exact: true }).click()
  const side = page.getByLabel('Side: Factory', { exact: true })
  await expect(side).toBeVisible()
  await expect(page.getByLabel('Primary: Foundry', { exact: true })).toBeVisible()
  await holder.evaluate(() => window.releaseDailyThought())
  const card = dailyCard(page)
  await expect(card).toBeVisible()
  const meter = await side.getByLabel('purge progress', { exact: true }).boundingBox()
  const thought = await card.boundingBox()
  // Confirm the right-corner card occupies the same horizontal band as the companion meter.
  expect(thought.x).toBeGreaterThanOrEqual(meter.x)
  expect(thought.x + thought.width).toBeLessThanOrEqual(meter.x + meter.width)
  expect(thought.y + thought.height).toBeLessThan(meter.y)
  await holder.close()
})

test('two visible game contexts queued together show at most one thought from the same device', async ({ page, context }) => {
  const holder = await holdDailyClaim(context)
  const other = await context.newPage()
  const windows = [page, other]
  // In a desktop browser two separate windows can both be visible. Emulate that even when
  // Playwright puts the pages in the same Chromium window; the lock/storage are real.
  await Promise.all(windows.map(window => window.addInitScript(() => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' })
  })))
  await Promise.all(windows.map(window => seedFactory(window, 'light')))
  const lockCounts = () => holder.evaluate(async key => {
    const state = await navigator.locks.query()
    return ['held', 'pending'].map(name => state[name].filter(lock => lock.name === key).length)
  }, DAILY_THOUGHT_KEY)
  await expect.poll(lockCounts).toEqual([1, 2])
  for (const window of windows) await expect(dailyCard(window)).toHaveCount(0)
  expect(await holder.evaluate(key => localStorage.getItem(key), DAILY_THOUGHT_KEY)).toBeNull()

  await holder.evaluate(() => window.releaseDailyThought())
  await expect.poll(lockCounts).toEqual([0, 0])
  const cardCount = async () => (await Promise.all(windows.map(window => dailyCard(window).count()))).reduce((a, b) => a + b, 0)
  await expect.poll(cardCount).toBe(1)
  expect(await holder.evaluate(key => JSON.parse(localStorage.getItem(key)).thought, DAILY_THOUGHT_KEY)).toBe(DAILY_THOUGHTS[0])
  await holder.close()
})
