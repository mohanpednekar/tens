import { expect, test } from './player-test.js'

const loadGate = async page => {
  await page.setViewportSize({ width: 320, height: 668 })
  await page.route('**/src/index.jsx*', route => route.fulfill({
    contentType: 'application/javascript',
    body: "import '/tens/e2e/fixtures/online-save-gate.jsx';",
  }))
  await page.goto('')
  const guide = page.getByRole('dialog', { name: 'Game guide' })
  await expect(guide).toBeVisible()
  expect(await guide.evaluate(element => element.matches(':modal'))).toBe(true)
  return guide
}

test('native modal stays mounted but cannot receive input during a checkpoint; reconnect owns the top layer', async ({ page }) => {
  const guide = await loadGate(page)
  await guide.getByRole('button', { name: 'Save guide progress' }).click()
  const storedGuide = page.locator('dialog[aria-label="Game guide"]')
  await expect(storedGuide).toHaveAttribute('inert', '')
  expect(await storedGuide.evaluate(element => element.matches(':modal'))).toBe(true)
  await expect(page.locator('dialog[aria-label="Online progress paused"]')).toHaveCount(0)
  await page.evaluate(() => window.dispatchEvent(new Event('test-server-acknowledged')))
  await expect(guide.getByRole('button', { name: 'Save guide progress' })).toBeVisible()
  await expect(guide.getByRole('button', { name: 'Save guide progress' })).toBeFocused()

  await page.evaluate(() => {
    Object.defineProperty(navigator, 'onLine', { configurable: true, value: false })
    window.dispatchEvent(new Event('offline'))
  })
  const blocker = page.getByRole('dialog', { name: 'Online progress paused' })
  const reconnect = blocker.getByRole('button', { name: 'Reconnect' })
  await expect(reconnect).toBeVisible()
  expect(await blocker.evaluate(element => element.matches(':modal'))).toBe(true)
  await expect(blocker.getByRole('heading')).toBeFocused()
  await expect(storedGuide).toHaveAttribute('inert', '')
  await page.keyboard.press('Escape')
  await expect(reconnect).toBeVisible()
  await page.evaluate(() => Object.defineProperty(navigator, 'onLine', { configurable: true, value: true }))
  // Real pointer hit testing, not a forced click. The formerly top-layer
  // Guide must not intercept this action.
  await reconnect.click()
  await expect(blocker).toHaveCount(0)
  await expect(guide.getByText('Guide actions: 1')).toBeVisible()
  await guide.getByRole('button', { name: 'Save guide progress' }).click()
  await page.evaluate(() => window.dispatchEvent(new Event('test-server-acknowledged')))
  await expect(guide.getByText('Guide actions: 2')).toBeVisible()
})

test('required offline choice cannot be covered by a retained native modal', async ({ page }) => {
  const guide = await loadGate(page)
  await guide.getByRole('button', { name: 'Receive offline offer' }).click()
  const choice = page.getByRole('button', { name: 'Continue at 50% speed' })
  await expect(choice).toBeVisible()
  await expect(page.locator('dialog[aria-label="Game guide"]')).toHaveCount(0)
  await choice.click()
  await expect(page.getByRole('dialog', { name: 'Game guide' })).toBeVisible()
})
