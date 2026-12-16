import { test, expect } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { createInitialGameState, detectAchievements } from '../src/game/engine.js'

const atLeast = async (target, pixels) => {
  await expect(target).toBeVisible()
  const rect = await target.boundingBox()
  expect(rect.width).toBeGreaterThanOrEqual(pixels)
  expect(rect.height).toBeGreaterThanOrEqual(pixels)
}

test('Compact Automation fits and Compute, Prestige and Hyperscale controls have usable targets', async ({ page }) => {
  test.setTimeout(90_000)
  await page.setViewportSize({ width: 320, height: 820 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const fresh = createInitialGameState()
  // A deliberate post-Reboot test fixture exposes each surface. Gameplay is not bypassed after load.
  const state = detectAchievements({
    ...fresh,
    intro: { ...fresh.intro, mainGameUnlocked: true, byteCreated: true },
    purge: { ...fresh.purge, count: 12, points: 1e100 },
    eons: { ...fresh.eons, balance: 10 },
    era: { ...fresh.era, count: 1 },
    guides: {
      catalog: GUIDE_CATALOG,
      seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])),
    },
  })
  await page.addInitScript(state => {
    window.CapacitorCustomPlatform = { name: 'ios' }
    localStorage.setItem('tens_achievement_notification_seconds', '3')
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_game_state', JSON.stringify(state))
  }, state)
  await page.goto('')
  const waitForToasts = () => expect(page.getByRole('status', { name: 'achievement notifications' })
    .getByRole('button', { name: /^Dismiss / }).first()).toBeHidden({ timeout: 10_000 })
  await waitForToasts()

  await page.getByRole('button', { name: 'open firmware', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Automation', level: 1 })).toBeVisible()
  const automation = page.getByRole('button', { name: 'Auto Accelerate automation', exact: true })
  await atLeast(automation, 28)
  expect(await page.getByRole('main').evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
  const old = await automation.getAttribute('aria-pressed')
  await automation.press('Space')
  await expect(automation).toHaveAttribute('aria-pressed', old === 'true' ? 'false' : 'true')

  await page.getByRole('button', { name: 'Next screen: Prestige', exact: true }).click()
  const compression = page.getByRole('button', { name: 'Compression details', exact: true })
  await atLeast(compression, 44)
  await compression.press('Enter')
  await expect(compression).toHaveAttribute('aria-expanded', 'true')
  await waitForToasts()

  await page.getByRole('button', { name: 'open systems', exact: true }).click()
  await page.getByRole('button', { name: 'Next screen: Compute', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Compute', level: 1 })).toBeVisible()
  const cores = page.getByRole('button', { name: 'KF: Cores (KFlops) details', exact: true })
  await atLeast(cores, 44)
  expect(await cores.evaluate(el => el.tagName)).toBe('BUTTON')
  await cores.press('Space')
  await expect(cores).toHaveAttribute('aria-expanded', 'true')
  await cores.press('Enter')
  await expect(cores).toHaveAttribute('aria-expanded', 'false')
  await atLeast(page.getByRole('button', { name: /buy Cores \(KFlops\) for/ }), 44)
  await waitForToasts()

  await page.getByRole('button', { name: 'Next screen: Hyperscale', exact: true }).click()
  const reboot = page.getByRole('button', { name: 'Reboot — open confirmation', exact: true })
  await atLeast(reboot, 44)
  await expect(reboot).toHaveAccessibleDescription('Ready. Next Reboot awards 1 Kernel.')
})
