import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  const now = Date.now()
  await page.clock.install({ time: now })
  await page.addInitScript(() => {
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    if (sessionStorage.getItem('reboot-test-seeded')) return
    sessionStorage.setItem('reboot-test-seeded', 'yes')
    localStorage.setItem('tens_game_state', JSON.stringify({
      intro: { mainGameUnlocked: true, byteCreated: true },
      purge: { xp: 0, points: 1e100, count: 5, highestMilestone: 1 },
      era: { count: 0 },
      eons: { balance: 0 },
    }))
  })
  await page.goto('')
})

test('rebooting from Settings awards Kernels and resets Foundry Capacity, but keeps the gate permanently unlocked', async ({ page }) => {
  await page.getByRole('button', { name: /open settings/i }).click()
  // Settings is a grouped list (#1143): expand the Reboot entry first.
  await page.getByRole('button', { name: /^reboot settings$/i }).click()
  await page.getByRole('button', { name: /reboot — open confirmation/i }).click()
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 400))
  await page.getByRole('button', { name: /^reboot$/i }).click()
  const settings = page.getByRole('dialog', { name: 'Settings', exact: true })
  const feedback = settings.locator('[data-manual-feedback="reboot"]')
  await expect(feedback).toContainText('Restarting the system')
  const [panel, cue] = await Promise.all([settings.boundingBox(), feedback.getByRole('status').boundingBox()])
  expect(cue.x).toBeGreaterThanOrEqual(panel.x)
  expect(cue.x + cue.width).toBeLessThanOrEqual(panel.x + panel.width)
  await page.clock.runFor(760)
  await expect(feedback).toContainText('New era online')

  const saved = await page.evaluate(() => JSON.parse(window.localStorage.getItem('tens_game_state')))
  expect(saved.era.count).toBe(1)
  expect(saved.eons.balance).toBeGreaterThanOrEqual(1)
  // intro.mainGameUnlocked is now a permanent, one-time-ever latch (see engine.js's
  // latchMainGameUnlocked/buildEraIntroReset) — Reboot resets the rest of the Foundry but
  // carries this flag forward once it's ever been set.
  expect(saved.intro.mainGameUnlocked).toBe(true)
  expect(saved.intro.capacity).toBe(8)

  await page.getByRole('dialog', { name: 'Settings', exact: true }).getByRole('button', { name: 'Close', exact: true }).click()
  await page.getByRole('button', { name: /open byte foundry/i }).click()
  await expect(page.getByRole('heading', { level: 1, name: /byte foundry/i })).toBeVisible()
})
