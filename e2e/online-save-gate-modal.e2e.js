import { expect, test } from './player-test.js'

const loadFixture = async (page, portal = false) => {
  await page.setViewportSize({ width: 320, height: 668 })
  await page.route('**/src/index.jsx*', route => route.fulfill({
    contentType: 'application/javascript',
    body: "import '/tens/e2e/fixtures/online-save-gate.jsx';",
  }))
  await page.goto(portal ? '?portal=1' : '')
}
const loadGate = async page => {
  await loadFixture(page)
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
  await page.evaluate(() => window.__testOnlineAcknowledge())
  await expect(guide.getByRole('button', { name: 'Save guide progress' })).toBeVisible()
  await expect(guide.getByRole('button', { name: 'Save guide progress' })).toBeFocused()

  // Simulate an online request returning a blocked status. Reconnect is
  // a real player click, not an artificial browser online/offline event.
  await page.evaluate(() => window.__testOnlineBlock())
  const blocker = page.getByRole('dialog', { name: 'Online progress paused' })
  const reconnect = blocker.getByRole('button', { name: 'Reconnect' })
  await expect(reconnect).toBeVisible()
  expect(await blocker.evaluate(element => element.matches(':modal'))).toBe(true)
  await expect(blocker.getByRole('heading')).toBeFocused()
  await expect(storedGuide).toHaveAttribute('inert', '')
  await page.keyboard.press('Escape')
  await expect(reconnect).toBeVisible()
  // Real pointer hit testing, not a forced click. The formerly top-layer
  // Guide must not intercept this action.
  await reconnect.click()
  await expect(blocker).toHaveCount(0)
  await expect(guide.getByText('Guide actions: 1')).toBeVisible()
  await guide.getByRole('button', { name: 'Save guide progress' }).click()
  await page.evaluate(() => window.__testOnlineAcknowledge())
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

test('owned side-panel confirmation cannot accept pointer or Escape actions during a pending save', async ({ page }) => {
  await loadFixture(page, true)
  const open = page.getByRole('button', { name: 'Open confirmation' })
  await open.click()
  const modal = page.getByRole('dialog', { name: 'Owned confirmation' })
  const confirm = modal.getByRole('button', { name: 'Apply' })
  const cancel = modal.getByRole('button', { name: 'Cancel' })
  await expect(confirm).toBeVisible()
  await expect(cancel).toBeVisible()
  expect(await modal.evaluate(element => Boolean(element.closest('[data-app-portal-host]')))).toBe(true)
  const confirmBounds = await confirm.boundingBox()
  const cancelBounds = await cancel.boundingBox()

  // A provider response changes authority while the actual dialog is open.
  await page.evaluate(() => window.__testOnlineSettling())
  const retainedPortal = page.locator('[data-app-portal-host] [role="dialog"][aria-label="Owned confirmation"]')
  await expect(retainedPortal).toHaveCount(1)
  expect(await retainedPortal.evaluate(element => Boolean(element.closest('[inert]')))).toBe(true)
  // Genuine pointer actions against the previously visible button positions,
  // plus keyboard Escape, must not invoke either pending confirmation action.
  await page.mouse.click(confirmBounds.x + confirmBounds.width / 2, confirmBounds.y + confirmBounds.height / 2)
  await page.mouse.click(cancelBounds.x + cancelBounds.width / 2, cancelBounds.y + cancelBounds.height / 2)
  await page.keyboard.press('Escape')
  await expect(retainedPortal).toHaveCount(1)
  await page.evaluate(() => window.__testOnlineAcknowledge())
  await expect(page.getByText('Confirmed: 0; cancelled: 0')).toBeVisible()
  await expect(confirm).toBeVisible()
  await expect(cancel).toBeVisible()
  await cancel.click()
  await expect(page.getByText('Confirmed: 0; cancelled: 1')).toBeVisible()
  await open.click()
  await confirm.click()
  await expect(page.getByText('Confirmed: 1; cancelled: 1')).toBeVisible()
})
