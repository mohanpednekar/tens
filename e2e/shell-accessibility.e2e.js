import { test, expect } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

const boot = async (page, size = { width: 320, height: 568 }) => {
  await page.setViewportSize(size)
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' })
  const seen = Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)]))
  await page.addInitScript(({ catalog, seen }) => {
    window.CapacitorCustomPlatform = { name: 'ios' }
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_achievement_notification_seconds', '3')
    localStorage.setItem('tens_game_state', JSON.stringify({
      intro: { mainGameUnlocked: true, byteCreated: true },
      purge: { points: 1e100, count: 5 },
      era: { count: 0 },
      guides: { catalog, seen },
    }))
  }, { catalog: GUIDE_CATALOG, seen })
  await page.goto('')
}

test('the Reboot confirmation contains keyboard focus, returns to its opener and fits at 200% text', async ({ page }) => {
  await boot(page, { width: 390, height: 844 })
  await page.getByRole('button', { name: '⏻ Reboot', exact: true }).click()
  const opener = page.getByRole('button', { name: 'Reboot — open confirmation', exact: true })
  const dialog = page.getByRole('dialog', { name: 'Reboot?', exact: true })
  const cancel = dialog.getByRole('button', { name: 'Cancel', exact: true })
  const confirm = dialog.getByRole('button', { name: 'Reboot', exact: true })
  await opener.focus()
  await opener.press('Enter')
  await expect(cancel).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(confirm).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(cancel).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(opener).toBeFocused()
  const cancellationToast = page.locator('[data-achievement-toast]').filter({ hasText: 'Are you sure?' })
  await expect(cancellationToast).toBeVisible()

  await opener.press('Space')
  await expect(cancel).toBeFocused()
  await expect(cancellationToast).toHaveCount(0)
  await page.setViewportSize({ width: 320, height: 568 })
  await page.addStyleTag({ content: 'html { font-size: 200% !important; }' })
  const body = dialog.getByLabel('Confirmation details', { exact: true })
  await expect(body).toHaveAttribute('tabindex', '0')
  const overflow = await body.evaluate(element => element.scrollHeight - element.clientHeight)
  expect(overflow).toBeGreaterThan(0)
  const [cancelBox, confirmBox] = await Promise.all([cancel.boundingBox(), confirm.boundingBox()])
  for (const box of [cancelBox, confirmBox]) {
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.y).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(320)
    expect(box.y + box.height).toBeLessThanOrEqual(568)
    expect(box.height).toBeGreaterThanOrEqual(44)
  }
  if (process.env.CAPTURE_SHELL_A11Y) await page.screenshot({ path: '/tmp/tens-shell-after-confirm-320.png' })
  await cancel.click()
  await expect(opener).toBeFocused()
  await expect(cancellationToast).toBeVisible()
})

test('fallback navigation fits full labels at 320px and preserves reachable targets with enlarged text', async ({ page }) => {
  await boot(page)
  const nav = page.getByRole('navigation', { name: 'main navigation', exact: true })
  const firmware = nav.getByRole('button', { name: 'open firmware', exact: true })
  await expect(firmware).toBeVisible()
  const label = firmware.getByText('Firmware', { exact: true })
  const labelMetrics = () => label.evaluate(element => ({
    fits: element.scrollWidth <= element.clientWidth,
    line: parseFloat(getComputedStyle(element).lineHeight), height: element.getBoundingClientRect().height,
  }))
  const before = await labelMetrics()
  expect(before.fits).toBe(true)
  expect(before.height).toBeLessThanOrEqual(before.line + 1)
  const checkHitTargets = async () => {
    for (const control of await nav.getByRole('button').all()) {
      const box = await control.boundingBox()
      expect(box.width).toBeGreaterThanOrEqual(44)
      expect(box.height).toBeGreaterThanOrEqual(44)
    }
  }
  await checkHitTargets()
  if (process.env.CAPTURE_SHELL_A11Y) await page.screenshot({ path: '/tmp/tens-shell-fallback-nav-320.png' })
  await page.addStyleTag({ content: 'html { font-size: 85% !important; }' })
  await checkHitTargets()
  await page.addStyleTag({ content: 'html { font-size: 200% !important; }' })
  await checkHitTargets()
  expect((await labelMetrics()).fits).toBe(true)
  const progressTab = nav.getByRole('button', { name: 'open progress', exact: true })
  await progressTab.focus()
  await progressTab.press('Enter')
  const title = page.getByRole('heading', { name: 'Achievements', exact: true, level: 1 })
  await expect(title).toBeVisible()
  expect(await title.evaluate(element => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(1)
})
