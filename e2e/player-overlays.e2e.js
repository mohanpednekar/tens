import { test, expect } from './player-test.js'

const freshSettingsSave = { intro: { mainGameUnlocked: true, byteCreated: true, capacity: 8192 }, resources: { base: 12345 } }
const open = async (page, state = freshSettingsSave, asleep = false) => {
  await page.setViewportSize({ width: 320, height: 375 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(({ state, asleep }) => {
    localStorage.setItem('tens_game_state', JSON.stringify(state))
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
    localStorage.setItem('tens_last_save_timestamp', String(Date.now() - (asleep ? 11 * 60_000 : 0)))
  }, { state, asleep })
  await page.goto('')
}
const largeText = page => page.addStyleTag({ content: 'html { font-size: 200% !important; }' })
const fitsScreen = async (locator, page) => {
  const box = await locator.boundingBox()
  expect(box.y).toBeGreaterThanOrEqual(0)
  expect(box.y + box.height).toBeLessThanOrEqual(page.viewportSize().height)
}

test('offline progress is a scrollable modal with reachable actions at 200% text', async ({ page }) => {
  await open(page, freshSettingsSave, true)
  const dialog = page.getByRole('dialog', { name: 'offline progress notice', exact: true })
  await expect(dialog.getByRole('heading', { name: /Resumed from sleep/ })).toBeFocused()
  await largeText(page)
  await fitsScreen(dialog, page)
  const dismiss = dialog.getByRole('button', { name: 'Continue: dismiss offline progress notice', exact: true })
  await page.keyboard.press('Tab')
  await expect(dismiss).toBeFocused()
  await fitsScreen(dismiss, page)
  await page.keyboard.press('Tab')
  await expect(dismiss).toBeFocused()
  await dismiss.click()
  await expect(dialog).toHaveCount(0)
})

test('an incompatible save notice stays readable and requires acknowledgement', async ({ page }) => {
  await open(page, { resources: { Ones: 10 } })
  const dialog = page.getByRole('dialog', { name: 'Progress not compatible', exact: true })
  await expect(dialog.getByRole('heading', { name: 'Progress not compatible' })).toBeFocused()
  await largeText(page)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeVisible()
  const startFresh = dialog.getByRole('button', { name: 'Start fresh', exact: true })
  await page.keyboard.press('Tab')
  await expect(startFresh).toBeFocused()
  await fitsScreen(startFresh, page)
  await page.keyboard.press('Shift+Tab')
  await expect(startFresh).toBeFocused()
  await startFresh.click()
  await expect(dialog).toHaveCount(0)
  await expect(page.getByRole('dialog', { name: 'One bit left', exact: true })).toBeVisible()
})

test('changelog keeps keyboard focus within the reader and returns it to the opener', async ({ page }) => {
  await open(page)
  await page.getByRole('button', { name: 'open settings', exact: true }).click()
  await page.getByRole('button', { name: 'About TENS settings', exact: true }).click()
  const opener = page.getByRole('button', { name: 'What’s new', exact: true })
  await opener.click()
  const dialog = page.getByRole('dialog', { name: 'Every update to Tens', exact: true })
  const heading = dialog.getByRole('heading', { name: 'Every update to Tens', exact: true })
  await expect(heading).toBeFocused()
  await largeText(page)
  const close = dialog.getByRole('button', { name: 'Close', exact: true })
  const reader = dialog.getByRole('region', { name: 'Release notes', exact: true })
  await expect(reader.getByRole('heading', { name: /^Version /i }).first()).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(reader).toBeFocused()
  await page.keyboard.press('PageDown')
  await expect.poll(() => reader.evaluate(element => element.scrollTop)).toBeGreaterThan(0)
  // From the first Tab stop, moving backwards wraps to the Close button.
  await page.keyboard.press('Shift+Tab')
  await expect(close).toBeFocused()
  await fitsScreen(close, page)
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(opener).toBeFocused()
})

test('the production About changelog only advertises shipped gameplay', async ({ page }) => {
  test.skip(process.env.TENS_RELEASE_PROFILE !== 'production' || process.env.CAPACITOR !== '1',
    'Run against the native production bundle')
  await open(page)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'open settings', exact: true }).click()
  await page.getByRole('button', { name: 'About TENS settings', exact: true }).click()
  await page.getByRole('button', { name: 'What’s new', exact: true }).click()
  const notes = page.getByRole('region', { name: 'Release notes', exact: true })
  await expect(notes.getByText(/make your first disk/i)).toBeVisible()
  await expect(notes).not.toContainText(/\b(Min It|Sprints|Dark Web|iCloud|Sandbox)\b/i)
  await expect(notes.getByRole('heading', { name: /^Version /i })).toHaveCount(1)
})
