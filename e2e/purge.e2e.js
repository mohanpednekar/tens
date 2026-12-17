import { test, expect } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

const guidesAcknowledged = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    if (sessionStorage.getItem('purge-test-seeded')) return
    sessionStorage.setItem('purge-test-seeded', 'yes')
    // One Googol Bytes in Bits hits the real Purge threshold.
    localStorage.setItem('tens_game_state', JSON.stringify({
      intro: { mainGameUnlocked: true },
      resources: { base: 8e100 },
    }))
  })
  await page.goto('')
})

test('prestiging from the first-time overlay resets resources, awards Purge Points, and stays on MainPage', async ({ page }) => {
  const overlay = page.getByRole('dialog', { name: /purge required/i })
  await expect(overlay).toBeVisible()

  await overlay.getByRole('button', { name: /purge now/i }).click()

  await expect(overlay).not.toBeVisible()
  // intro.mainGameUnlocked is now a permanent, one-time-ever latch (see engine.js's
  // latchMainGameUnlocked/purgeGame) — a real Prestige no longer re-gates the player behind the
  // Byte Foundry, so the app stays on MainPage (Factory) instead of navigating back there; money/
  // owned-tier assertions for the main game itself are already covered by golden-path.e2e.js.
  const factory = page.getByRole('region', { name: 'Primary: Factory' })
  await expect(factory.getByRole('heading', { level: 1, name: 'Byte Factory' })).toBeVisible()

  const saved = await page.evaluate(() => JSON.parse(window.localStorage.getItem('tens_game_state')))
  expect(saved.intro.mainGameUnlocked).toBe(true)
  expect(saved.purge.points).toBeGreaterThan(0)
})

test('first manual Purge shows its two beats, saves before settling, and does not replay on reload', async ({ page }) => {
  const now = Date.now()
  await page.clock.install({ time: now })
  await page.clock.pauseAt(now + 10000)
  await page.reload()
  const cue = page.locator('[data-manual-feedback="purge"]')
  await page.getByRole('dialog', { name: /purge required/i }).getByRole('button', { name: /purge now/i }).click()
  await expect(cue).toHaveAttribute('data-first-manual-feedback', 'true')
  await expect(cue).toContainText('Factory cleared')
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.count)).toBe(1)
  await page.clock.runFor(420)
  await expect(cue).toContainText('Purge Points awarded')
  await page.reload()
  await expect(cue).toHaveCount(0)
  await expect(page.getByRole('dialog', { name: /purge required/i })).toHaveCount(0)
})

test('Reduce Motion shows a steady Purge cue instead of the first-time sequence', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const cue = page.locator('[data-manual-feedback="purge"]')
  await page.getByRole('dialog', { name: /purge required/i }).getByRole('button', { name: /purge now/i }).click()
  await expect(cue).toContainText('Purge Points awarded')
  await expect(cue).not.toHaveAttribute('data-first-manual-feedback', 'true')
})

test('Stats shows the completed Purge duration after reload on a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(guides => {
    localStorage.setItem('tens_achievement_notification_seconds', '3')
    if (sessionStorage.getItem('purge-duration-seeded')) return
    sessionStorage.setItem('purge-duration-seeded', 'yes')
    const save = JSON.parse(localStorage.getItem('tens_game_state'))
    localStorage.setItem('tens_game_state', JSON.stringify({ ...save, guides, purge: { cycleSeconds: 90 } }))
  }, guidesAcknowledged)
  await page.reload()
  await page.getByRole('dialog', { name: /purge required/i }).getByRole('button', { name: /purge now/i }).click()
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.count)).toBe(1)
  await page.reload()
  const progress = page.getByRole('button', { name: 'open progress', exact: true })
  await progress.click({ timeout: 30000 })
  await expect(page.getByRole('heading', { name: 'Achievements', exact: true })).toBeVisible()
  await progress.click()
  await expect(page.getByRole('heading', { name: 'Milestones', exact: true })).toBeVisible()
  await progress.click()
  await expect(page.getByRole('heading', { name: 'Game Statistics', exact: true })).toBeVisible()
  const history = page.getByRole('button', { name: 'Recent Prestiges stats toggle' })
  await expect(history).toHaveAttribute('aria-expanded', 'false')
  await history.click()
  await expect(page.getByLabel('Purge #1 1m 30s', { exact: true })).toBeVisible()
})
