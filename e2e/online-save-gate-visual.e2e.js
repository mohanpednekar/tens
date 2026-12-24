import { expect, test } from './player-test.js'

for (const width of [320, 430]) {
  for (const colorScheme of ['light', 'dark']) {
    test(`canonical gate real render ${width} ${colorScheme}`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: width === 320 ? 668 : 932 })
      await page.emulateMedia({ colorScheme })
      await page.route('**/src/index.jsx*', route => route.fulfill({
        contentType: 'application/javascript',
        body: "import '/tens/e2e/fixtures/online-save-gate.jsx';",
      }))
      await page.goto('')
      const guide = page.getByRole('dialog', { name: 'Game guide' })
      await expect(guide).toBeVisible()
      await page.evaluate(() => window.__testOnlineBlock())
      const blocker = page.getByRole('dialog', { name: 'Online progress paused' })
      const reconnect = blocker.getByRole('button', { name: 'Reconnect' })
      await expect(reconnect).toBeVisible()
      const box = await reconnect.boundingBox()
      expect(box).not.toBeNull()
      expect(box.x).toBeGreaterThanOrEqual(0)
      expect(box.x + box.width).toBeLessThanOrEqual(width)
      expect(box.y).toBeGreaterThanOrEqual(0)
      expect(box.y + box.height).toBeLessThanOrEqual(width === 320 ? 668 : 932)
      await page.screenshot({ path: testInfo.outputPath(`reconnect-${width}-${colorScheme}.png`) })
      await reconnect.click()
      await expect(guide).toBeVisible()
      await guide.getByRole('button', { name: 'Receive offline offer' }).click()
      const choice = page.getByRole('button', { name: 'Continue at 50% speed' })
      await expect(choice).toBeVisible()
      await page.screenshot({ path: testInfo.outputPath(`offline-offer-${width}-${colorScheme}.png`) })
      await choice.click()
      await expect(guide).toBeVisible()
    })
  }
}
