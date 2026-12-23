import { test, expect } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

const boot = async (page, size = { width: 320, height: 568 }, purgeCount = 5) => {
  await page.setViewportSize(size)
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' })
  const seen = Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)]))
  await page.addInitScript(({ catalog, seen, purgeCount }) => {
    window.CapacitorCustomPlatform = { name: 'ios' }
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_achievement_notification_seconds', '3')
    localStorage.setItem('tens_game_state', JSON.stringify({
      intro: { mainGameUnlocked: true, byteCreated: true },
      purge: { points: 1e100, count: purgeCount },
      era: { count: 0 },
      guides: { catalog, seen },
    }))
  }, { catalog: GUIDE_CATALOG, seen, purgeCount })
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

for (const [width, height, colorScheme] of [[320, 568, 'dark'], [430, 932, 'light']]) {
  test(`Firmware separates controls from upgrades and right-aligns each at ${width}px (${colorScheme})`, async ({ page }) => {
    await boot(page, { width, height }, 10)
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme })
    await page.getByRole('button', { name: 'open firmware', exact: true }).click()
    const automation = page.getByLabel('automation firmware page')
    const upgrades = page.getByLabel('upgrades firmware page')
    const assertRightAligned = async screen => {
      const groups = screen.locator('[data-automation-controls]')
      expect(await groups.count()).toBeGreaterThan(0)
      for (const group of await groups.all()) {
        const rightAligned = await group.evaluate(element => {
          const own = element.getBoundingClientRect()
          const boxes = [...element.children].map(child => child.getBoundingClientRect()).filter(rect => rect.width)
          return boxes.length > 0 && boxes.every(rect => rect.left >= own.left - 1 && rect.right <= own.right + 1)
            && Math.abs(Math.max(...boxes.map(box => box.right)) - own.right) < 2
        })
        expect(rightAligned).toBe(true)
      }
    }
    await expect(automation).toBeVisible()
    const onOff = automation.getByRole('button', { name: 'Auto Accelerate automation' })
    await expect(onOff).toBeVisible()
    await assertRightAligned(automation)
    await expect(automation.getByLabel(/Auto Scale Up unlocks at/)).toHaveCount(0)
    await expect(automation.getByRole('button', { name: /^Upgrade Auto Accelerate/ })).toHaveCount(0)
    if (process.env.CAPTURE_FIRMWARE) {
      await expect(page.locator('[data-achievement-toast]')).toHaveCount(0, { timeout: 15000 })
      await automation.screenshot({ path: `/tmp/tens-firmware-automation-${width}.png` })
    }
    await expect(automation.getByRole('button', { name: 'Automation upgrades', exact: true })).toHaveCount(0)
    await page.getByRole('button', { name: 'open firmware', exact: true }).click()
    await expect(upgrades).toBeVisible()
    await expect(upgrades.getByRole('button', { name: 'Auto Accelerate automation' })).toHaveCount(0)
    await expect(upgrades.getByLabel(/Auto Scale Up unlocks at/)).toBeVisible()
    await expect(upgrades.getByLabel('auto accelerate row')).toContainText('1s')
    await assertRightAligned(upgrades)
    if (process.env.CAPTURE_FIRMWARE) await upgrades.screenshot({ path: `/tmp/tens-firmware-upgrades-${width}.png` })
  })
}

test('Firmware all-owned compact automation and detailed speeds', async ({ page }) => {
  await boot(page, { width: 320, height: 568 }, 20)
  await page.getByRole('button', { name: 'open firmware', exact: true }).click()
  const automation = page.getByLabel('automation firmware page')
  const grid = automation.getByRole('group', { name: 'tier autobuyer tiles' })
  await expect(grid).toBeVisible()
  await expect(grid.getByRole('button')).toHaveCount(20)
  const kb = grid.getByRole('button', { name: "Kilobytes's autobuyer" })
  await expect(kb).toHaveAttribute('aria-pressed', 'true')
  await kb.click()
  await expect(kb).toHaveAttribute('aria-pressed', 'false')
  await expect(automation.getByRole('button', { name: 'Automation upgrades', exact: true })).toHaveCount(0)
  await page.getByRole('button', { name: 'open firmware', exact: true }).click()
  const upgrades = page.getByLabel('upgrades firmware page')
  await expect(upgrades).toBeVisible()
  await expect(upgrades.getByLabel('Kilobytes autobuyer')).toContainText('1s')
})
