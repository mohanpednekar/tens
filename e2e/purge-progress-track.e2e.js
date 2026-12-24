import { expect, test } from './player-test.js'
import { detectAchievements } from '../src/game/engine.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

for (const colorScheme of ['light', 'dark']) {
  for (const width of [320, 430]) {
    test(`Purge meter has only opaque earned progress at ${width}px in ${colorScheme}`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 844 })
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      const seed = SEEDS.s3()
      Object.assign(seed.resources, { base: 1e70 })
      const state = detectAchievements(seed)
      state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(g => [g.id, getGuideVersionMark(g)])) }
      await page.addInitScript(state => {
        window.CapacitorCustomPlatform = { name: 'ios' }
        localStorage.setItem('tens_game_state', JSON.stringify(state))
        localStorage.setItem('tens_whats_new_seen', '999.0.0')
        localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      }, state)
      await page.goto('')
      const meter = page.getByLabel('purge progress', { exact: true })
      const label = meter.getByText(/^[1-9]\d?% to Purge$/)
      await expect(label).toBeVisible()
      const track = label.locator('..')
      await expect(meter).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
      await expect(track).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
      // The rendered CSS gradient has one fully opaque sRGB fill followed by transparency.
      const css = await track.evaluate(node => ({
        gradient: getComputedStyle(node).backgroundImage,
        percent: parseFloat(node.style.getPropertyValue('--fill-start')),
      }))
      expect(css.gradient).toMatch(/color\(srgb [\d.]+ [\d.]+ [\d.]+\)/)
      expect(css.gradient).toContain('rgba(0, 0, 0, 0)')
      expect(css.percent).toBeGreaterThan(0)
      expect(css.percent).toBeLessThan(100)
      await expect(meter).toBeInViewport()
      await page.screenshot({ path: testInfo.outputPath('purge-meter.png'), animations: 'disabled' })
    })
  }
}
