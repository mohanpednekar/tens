import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    window.localStorage.clear()
    // 8e100 (PURGE_THRESHOLD = GOOGOL * BITS_PER_BYTE — "1 Googol Bytes," in Bits) is the real
    // freeze/Prestige trigger now, not the bare 1e100 GOOGOL value. mainGameUnlocked: true lands
    // this seed directly on MainPage rather than the Byte Foundry intro screen.
    window.localStorage.setItem('tens_game_state', JSON.stringify({
      intro: { mainGameUnlocked: true },
      resources: { base: 8e100 },
      guides: { catalog: 1, seen: {}, skipAll: true },
    }))
  })
  await page.reload()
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

test('open, start and revisit Trial details on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 })
  await page.getByRole('dialog', { name: /purge required/i }).getByRole('button', { name: /purge now/i }).click()
  await page.getByRole('button', { name: 'open challenges' }).click()

  const open = page.getByRole('button', { name: 'open trial 10m' })
  const details = page.getByRole('dialog', { name: 'Daily Trial' })
  await expect(page.getByRole('button', { name: 'start trial 10m' })).toHaveCount(0)
  await open.click()
  await expect(details.getByRole('heading', { name: 'Objective' })).toBeVisible()
  await expect(details.getByLabel('trial 10m conditions')).toBeVisible()
  await expect(details).toBeInViewport({ ratio: 0.99 })
  await page.keyboard.press('Escape')
  await expect(details).toHaveCount(0)
  await expect(open).toBeFocused()

  await open.click()
  await details.getByRole('button', { name: 'start trial 10m' }).click()
  const active = page.getByLabel('trial run 10m', { exact: true })
  await expect(active).toBeVisible()
  await active.getByRole('button', { name: 'trial 10m details' }).click()
  await expect(details.getByRole('heading', { name: 'This run' })).toBeVisible()
  await details.getByRole('button', { name: 'Close Trial details' }).click()
  await active.getByRole('button', { name: 'back to trials' }).click()
  await expect(page.getByRole('progressbar', { name: 'trial 10m progress' })).toBeVisible()
  await page.getByRole('button', { name: 'trial 10m details' }).click()
  await expect(details.getByRole('heading', { name: 'This run' })).toBeVisible()
  await details.getByRole('button', { name: 'Close Trial details' }).click()
  await page.getByRole('button', { name: 'resume trial 10m' }).click()
  await expect(active).toBeVisible()
})
