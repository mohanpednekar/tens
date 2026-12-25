import { expect, test, openSystemsPage } from './player-test.js'

const seedProgress = async page => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_achievement_notification_seconds', '3')
    localStorage.setItem('tens_game_state', JSON.stringify({
      intro: { mainGameUnlocked: true, byteCreated: true, capacity: 8192, speedCapacity: 8192, unlockedDiskSteps: 1 },
      resources: { base: 1000 },
      purge: { count: 10, points: 45, highestMilestone: 1 },
      purchaseLevels: { tier01: 4, tier02: 3, tier03: 2 },
      owned: { tier01: 1, tier02: 1, tier03: 1 },
      everUnlockedTierIds: { tier01: true, tier02: true, tier03: true },
      scaleUpCount: 2, scaleUpTargetTierIndex: 2,
    }))
  })
  await page.goto('')
}

test('keyboard can open Factory balance details from the pinned card without losing focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 470 })
  await seedProgress(page)
  const balances = page.locator('[data-layout="cards"]')
  const balance = page.getByRole('button', { name: /^money display:/i })
  await expect(balances).toContainText('PP')
  await expect(balance).toHaveAccessibleName(/b$/)
  await expect(balance).toHaveAccessibleDescription('Show or hide the global production multipliers currently in effect')
  await expect(balance).toHaveAttribute('aria-expanded', 'false')
  await balance.press('Enter')
  await expect(balance).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByLabel('global production multipliers', { exact: true })).toBeVisible()
  await expect(balance).toBeFocused()
  await expect(page.locator('[data-layout="full"]')).toBeVisible()
  await page.keyboard.press('Space')
  await expect(balance).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByLabel('global production multipliers', { exact: true })).toHaveCount(0)
})

test('Foundry speed details stay onscreen at 150% text and Escape restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await seedProgress(page)
  const foundry = page.getByRole('heading', { name: 'Byte Foundry', level: 1 })
  await openSystemsPage(page, 'Byte Foundry', 'open byte foundry')
  await expect(foundry).toBeVisible()
  await page.addStyleTag({ content: 'html { font-size: 150% !important; }' })
  const speed = page.getByRole('button', { name: /^data stream bitrate .*show bitrate details$/i })
  await speed.press('Enter')
  const details = page.getByRole('dialog', { name: /bitrate/i })
  await expect(details).toBeFocused()
  const rect = await details.boundingBox()
  expect(rect.x).toBeGreaterThanOrEqual(7.5)
  expect(rect.x + rect.width).toBeLessThanOrEqual(312.5)
  await page.keyboard.press('Escape')
  await expect(details).toHaveCount(0)
  await expect(speed).toBeFocused()
})

test('Factory balance cards do not pop in and out on small scroll reversals', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 470 })
  await seedProgress(page)
  const balance = page.getByRole('button', { name: /^money display:/i })
  const cards = page.locator('[data-layout="cards"]')
  await expect(cards).toBeVisible()
  const markerBottom = () => balance.evaluate(element =>
    element.closest('[data-layout]').previousElementSibling.getBoundingClientRect().bottom)
  await page.mouse.move(80, 235)
  // Move up until the marker is partly visible. The compact cards should
  // hold even once the old 1px threshold has crossed back into the viewport.
  await page.mouse.wheel(0, Math.round(await markerBottom()) - 5)
  await expect.poll(markerBottom).toBeGreaterThan(2)
  await expect.poll(markerBottom).toBeLessThan(9)
  // Let the old 60ms debounced transition settle before asserting stability.
  await page.waitForTimeout(150)
  await expect(cards).toBeVisible()
  await page.mouse.wheel(0, 8)
  await expect.poll(markerBottom).toBeLessThan(0)
  await page.mouse.wheel(0, -8)
  await expect.poll(markerBottom).toBeGreaterThan(2)
  await page.waitForTimeout(150)
  await expect(cards).toBeVisible()
  await page.mouse.wheel(0, -200)
  await expect(page.locator('[data-layout="full"]')).toBeVisible()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})
