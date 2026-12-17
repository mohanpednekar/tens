import { expect, test } from './player-test.js'
import { GUIDE_DEFINITIONS, GUIDE_CATALOG, getGuideVersionMark } from '../src/game/guides.js'
import { createInitialGameState, enterChallenge } from '../src/game/engine.js'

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

for (const [theme, width] of [['light', 320], ['dark', 390]]) {
  test(`Write Lock banner shows the essentials and keeps Exit guarded (${theme})`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const fresh = createInitialGameState()
    const run = enterChallenge('F2')({
      ...fresh,
      intro: { ...fresh.intro, mainGameUnlocked: true, byteCreated: true },
      purge: { ...fresh.purge, count: 10 },
      autobuyers: { ...fresh.autobuyers, tier02: 1 },
      guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(g => [g.id, getGuideVersionMark(g)])) },
    })
    expect(run.challenges.active).toBe('F2')
    run.challenges.activeSeconds = 351
    await page.addInitScript(({ theme, run }) => {
      localStorage.setItem('tens_theme_preference', theme)
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      localStorage.setItem('tens_game_state', JSON.stringify(run))
    }, { theme, run })
    await page.goto('')
    const banner = page.getByRole('region', { name: 'active challenge banner' })
    const toggle = banner.getByRole('button', { name: 'F2 Write Lock details' })
    await expect(toggle).toBeVisible()
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(banner.getByText('1 Googol Bytes', { exact: true })).toHaveCount(0)
    await expect(banner.getByRole('timer', { name: 'Elapsed time' })).toHaveText(/5m 5\ds/)
    await expect(banner.getByText(/Buying Megabytes|Production running|main Purge/)).toHaveCount(0)
    expect((await banner.boundingBox()).height).toBeLessThan(65)
    expect((await toggle.boundingBox()).height).toBeGreaterThanOrEqual(44)
    if (process.env.CHALLENGE_BANNER_CAPTURE) {
      await banner.screenshot({ path: `/tmp/tens-write-lock-${theme}.png` })
    }
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    const rules = banner.getByRole('list', { name: 'Challenge rules' })
    const rows = rules.getByRole('listitem')
    await expect(rows).toHaveText(['Buying Megabytes pauses production briefly.', 'Scale Up ^0.9.'])
    expect((await rows.nth(0).boundingBox()).y).toBeLessThan((await rows.nth(1).boundingBox()).y)
    await expect(banner.getByText(/main Purge resumes/)).toHaveCount(0)
    if (process.env.CHALLENGE_BANNER_CAPTURE) {
      await banner.screenshot({ path: `/tmp/tens-write-lock-${theme}-expanded.png` })
    }
    const exit = banner.getByRole('button', { name: 'Exit challenge F2 Write Lock' })
    await exit.click()
    const dialog = page.getByRole('dialog', { name: 'Exit F2?' })
    await expect(dialog.getByText(/previous Purge resumes/)).toBeVisible()
    await dialog.getByRole('button', { name: 'Cancel' }).click()
    await expect(banner).toBeVisible()
    await exit.click()
    await dialog.getByRole('button', { name: 'Exit challenge', exact: true }).click()
    await expect(banner).toHaveCount(0)
  })
}
