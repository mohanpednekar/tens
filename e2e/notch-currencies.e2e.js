import { test, expect } from './player-test.js'

const boot = async ({ context, page }, {
  width = 430,
  inset = 59,
  native = true,
  iPad = false,
  fresh = false,
  era = 0,
  pp = 5,
  purges = 3,
} = {}) => {
  await page.setViewportSize({ width, height: 850 })
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: era ? 'dark' : 'light' })
  // Emulate a free status-bar area, not player input. No production override or testing option.
  const cdp = await context.newCDPSession(page)
  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: inset, topMax: inset } })
  await page.addInitScript(({ native, fresh, era, pp, purges, iPad }) => {
    if (iPad) Object.defineProperty(navigator, 'userAgent', { value: 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)' })
    if (native) window.CapacitorCustomPlatform = { name: 'ios' }
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_achievement_notification_seconds', '3')
    if (!fresh) localStorage.setItem('tens_game_state', JSON.stringify({
      intro: { mainGameUnlocked: true, byteCreated: true },
      resources: { base: 800_000 },
      purge: { points: pp, count: purges, highestMilestone: 1 },
      era: { count: era },
      eons: { balance: era ? 1 : 0 },
    }))
  }, { native, fresh, era, pp, purges, iPad })
  await page.goto('')
  return cdp
}

const capture = async (page, mode) => {
  if (!process.env.TENS_NOTCH_SHOTS) return
  await expect(page.getByRole('status', { name: 'achievement notifications', exact: true }).getByRole('button', { name: /^Dismiss / })).toHaveCount(0, { timeout: 15000 })
  await page.screenshot({ path: `/tmp/tens-notch-${mode}.png` })
}

const headerTop = async heading => heading.evaluate(element => element.closest('header').getBoundingClientRect().top)

const balances = page => page.getByRole('group', { name: 'Currency balances', exact: true })

test('Bytes and PP stay on either side of the Island across normal navigation', async ({ context, page }) => {
  await boot({ context, page })
  const strip = balances(page)
  await expect(strip.getByRole('group', { name: /^Factory Bytes: / })).toBeVisible()
  await expect(strip.getByRole('group', { name: 'Purge Points: 5', exact: true })).toBeVisible()
  await expect(strip.getByRole('group', { name: /^Kernels: / })).toHaveCount(0)
  expect(await headerTop(page.getByRole('heading', { name: /^byte factory$/i, level: 1 }))).toBeCloseTo(65, 0)
  await page.getByRole('button', { name: 'open progress', exact: true }).click()
  const achievements = page.getByRole('heading', { name: 'Achievements', level: 1 })
  await expect(achievements).toBeVisible()
  expect(await headerTop(achievements)).toBeCloseTo(65, 0)
  await expect(strip).toBeVisible()
  await expect(strip).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  expect((await strip.boundingBox()).y).toBe(0)
  await capture(page, 'light')
  await page.setViewportSize({ width: 850, height: 430 })
  await expect(strip).toHaveCount(0)
})

test('after Reboot even zero PP remains by Kernels, fitting a narrow notch', async ({ context, page }) => {
  await boot({ context, page }, { era: 1, pp: 0, purges: 0, width: 320, inset: 44 })
  const strip = balances(page)
  const pp = strip.getByRole('group', { name: 'Purge Points: 0', exact: true })
  const kernels = strip.getByRole('group', { name: 'Kernels: 1', exact: true })
  await expect(pp).toBeVisible()
  await expect(kernels).toBeVisible()
  await expect(strip).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await expect(strip.getByRole('group', { name: /^Factory Bytes: / })).toHaveCount(0)
  const [left, right] = await Promise.all([pp.boundingBox(), kernels.boundingBox()])
  expect(left.x + left.width).toBeLessThanOrEqual(53)
  expect(right.x).toBeGreaterThanOrEqual(267)
  await capture(page, 'dark')
})

test('no balances occupy a web status bar, even with a notch inset', async ({ context, page }) => {
  await boot({ context, page }, { native: false })
  const heading = page.getByRole('heading', { name: /factory/i, level: 1 })
  await expect(heading).toBeVisible()
  expect(await headerTop(heading)).toBeCloseTo(79, 0)
  await expect(balances(page)).toHaveCount(0)
})

test('no HUD is shown over the first session prologue', async ({ context, page }) => {
  await boot({ context, page }, { fresh: true })
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(balances(page)).toHaveCount(0)
})

test('a late native safe area replaces the fallback balance without a viewport resize', async ({ context, page }) => {
  const cdp = await boot({ context, page }, { inset: 0 })
  const strip = balances(page)
  await expect(page.getByRole('heading', { name: /factory/i, level: 1 })).toBeVisible()
  await expect(strip).toHaveCount(0)

  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 59, topMax: 59 } })
  await expect(strip.getByRole('group', { name: /^Factory Bytes: / })).toBeVisible()
  await expect(strip.getByRole('group', { name: 'Purge Points: 5', exact: true })).toBeVisible()

  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 0, topMax: 0 } })
  await expect(strip).toHaveCount(0)
})

test('iPad retains the original title spacing', async ({ context, page }) => {
  await boot({ context, page }, { width: 768, inset: 24, iPad: true })
  const heading = page.getByRole('heading', { name: /^byte factory$/i, level: 1 })
  await expect(heading).toBeVisible()
  expect(await headerTop(heading)).toBeCloseTo(44, 0)
})
