import { expect, test } from './player-test.js'
import { GUIDE_DEFINITIONS, GUIDE_CATALOG, getGuideVersionMark } from '../src/game/guides.js'
import { createInitialGameState } from '../src/game/engine.js'

for (const [theme, width] of [['light', 320], ['dark', 430]]) {
  test(`Dev bot names and measured challenge wins stay in Dev Mode (${theme})`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const fresh = createInitialGameState()
    const dev = {
      ...fresh,
      intro: { ...fresh.intro, mainGameUnlocked: true, byteCreated: true },
      purge: { ...fresh.purge, count: 5 },
      autobuyers: { ...fresh.autobuyers, tier01: 0 },
      // Artificial QA fixture: reaches the goal quickly through actual engine production.
      playtimeBonusUnlocked: true, activePlaySeconds: 3.6e110,
      guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(g => [g.id, getGuideVersionMark(g)])) },
    }
    await page.addInitScript(({ theme, dev }) => {
      localStorage.setItem('tens_theme_preference', theme)
      localStorage.setItem('tens_achievement_notification_seconds', '3')
      localStorage.setItem('tens_game_state', JSON.stringify({ intro: { byteCreated: false, bits: 1 } }))
      localStorage.setItem('tens_dev_mode_active', '1')
      localStorage.setItem('tens_dev_state', JSON.stringify(dev))
    }, { theme, dev })
    await page.goto('')
    await page.getByRole('button', { name: 'open dev controls' }).click()
    await page.getByRole('button', { name: 'open all dev tools' }).click()
    const group = page.getByRole('group', { name: 'Challenge seeds' })
    await expect(group.getByRole('option', { name: 'Half Duplex (F1)', exact: true })).toHaveCount(1)
    await expect(group.getByRole('option', { name: 'Write Lock (F2)', exact: true })).toHaveCount(1)
    const read = key => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key)
    const before = await read('tens_game_state')
    await group.getByRole('button', { name: 'dev run bot', exact: true }).click()
    await expect(group.getByRole('status')).toHaveText(/Bot cleared Half Duplex in .+ of game time\./, { timeout: 20_000 })
    const seconds = Number((await group.getByRole('status').locator('time').getAttribute('datetime')).slice(2, -1))
    expect(seconds).toBeGreaterThan(0)
    expect((await read('tens_dev_state')).challenges.bestSeconds.F1).toBeUndefined()
    await group.getByRole('button', { name: 'dev record bot win', exact: true }).click()
    await expect.poll(async () => (await read('tens_dev_state')).challenges.bestSeconds.F1).toBe(seconds)
    expect((await read('tens_dev_state')).challenges.completed.F1).toBe(true)
    expect(await read('tens_game_state')).toEqual(before)
    if (process.env.DEV_BOT_CAPTURE) {
      await group.getByRole('status').screenshot({ path: `/tmp/tens-bot-status-${theme}.png` })
      await group.screenshot({ path: `/tmp/tens-bot-ui-${theme}.png` })
    }
  })
}
