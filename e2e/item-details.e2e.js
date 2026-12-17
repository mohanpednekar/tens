import { test, expect } from './player-test.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

for (const [width, theme] of [[320, 'light'], [390, 'dark']]) {
  test(`Factory and Firmware detail tiles fit and can be toggled at ${width}px`, async ({ page }) => {
    test.setTimeout(60000)
    const state = SEEDS.mid()
    state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(g => [g.id, getGuideVersionMark(g)])) }
    await page.setViewportSize({ width, height: 844 })
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    await page.addInitScript(({ seed, theme }) => {
      window.CapacitorCustomPlatform = { name: 'ios' }
      localStorage.setItem('tens_game_state', JSON.stringify(seed))
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      localStorage.setItem('tens_theme_preference', theme)
      localStorage.setItem('tens_achievement_notification_seconds', '3')
    }, { seed: state, theme })
    await page.goto('')
    const tier = page.getByRole('region', { name: 'Kilobytes layer', exact: true })
    const title = tier.getByRole('button', { name: 'Kilobytes', exact: true })
    await expect(title).toHaveAttribute('aria-expanded', 'false')
    await title.click()
    await expect(tier.getByRole('definition').filter({ hasText: /\+.* Bytes/ })).toBeVisible()
    await expect(tier.getByText(/^Every .*s$/)).toBeVisible()
    const nextLevel = tier.getByText('Next level', { exact: true })
    await expect(nextLevel).toBeVisible()
    await expect(tier.getByText('Buys spend bits', { exact: true })).toBeVisible()
    if (process.env.TENS_ITEM_DETAIL_SCREENSHOTS) {
      await expect(page.getByRole('button', { name: /^Dismiss / })).toHaveCount(0, { timeout: 15000 })
      await tier.screenshot({ path: `/tmp/tens-factory-details-${theme}.png` })
    }
    await title.click()
    await expect(nextLevel).toHaveCount(0)

    await page.getByRole('button', { name: 'open firmware', exact: true }).click()
    await page.getByRole('button', { name: 'Next screen: Prestige', exact: true }).click()
    const sleep = page.getByRole('button', { name: 'Sleep mode details', exact: true })
    await sleep.click()
    const details = page.getByLabel('Sleep mode description', { exact: true })
    await expect(details.getByText('Cap', { exact: true })).toBeVisible()
    await expect(details.getByText('24h', { exact: true })).toBeVisible()
    expect(await details.evaluate(panel => panel.scrollWidth <= panel.clientWidth)).toBe(true)

    if (process.env.TENS_ITEM_DETAIL_SCREENSHOTS) {
      await details.screenshot({ path: `/tmp/tens-firmware-details-${theme}.png` })
    }
  })
}
