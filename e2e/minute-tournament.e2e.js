import { expect, test } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

for (const theme of ['light', 'dark']) {
  test(`Minute to Win It runs from real Arena controls at phone size (${theme})`, async ({ page }) => {
    await page.setViewportSize({ width: 430, height: 932 })
    const time = Date.UTC(2026, 11, 15, 12)
    await page.clock.install({ time })
    const snapshot = SEEDS.s3()
    snapshot.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
    await page.addInitScript(({ snapshot, mode }) => {
      localStorage.setItem('tens_theme_preference', mode)
      localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    }, { snapshot, mode: theme })
    await page.goto('')
    await page.getByRole('button', { name: 'open arena', exact: true }).click()
    await page.clock.runFor(14_000) // allow real seed achievements and Arena motion to settle
    const modes = page.getByRole('group', { name: 'Arena mode' })
    await modes.getByRole('button', { name: 'Minute to Win It' }).press('Enter')
    const round = page.getByRole('region', { name: 'Minute to Win It' })
    await expect(round.getByText('Practice preview. Live matches are not available in this build.')).toBeVisible()
    await expect(round.getByRole('button', { name: 'Host a duel' })).toHaveCount(0)

    await round.getByRole('button', { name: 'Start practice' }).click()
    const actions = round.locator('[aria-label="Tournament actions"]')
    await expect(actions.getByRole('button')).toHaveCount(4)
    const stats = field => round.locator('dl div').filter({ hasText: new RegExp(`^${field}`) }).locator('dd')
    await expect(stats('Taps left')).toHaveText('10')
    const initialPeak = await stats('Peak balance').textContent()
    const accelerate = actions.getByRole('button', { name: 'Accelerate' })
    expect((await accelerate.boundingBox()).height).toBeGreaterThanOrEqual(44)
    await accelerate.click()
    await expect(stats('Taps left')).toHaveText('9')
    await expect(stats('Peak balance')).toHaveText(initialPeak)

    if (process.env.MINUTE_PREVIEW_PATH) {
      await page.screenshot({ path: `${process.env.MINUTE_PREVIEW_PATH}-${theme}.png`, animations: 'disabled',
        style: '[data-achievement-toast] { visibility: hidden !important; }' })
    }

    // Move test time without invoking an engine action or hidden input.
    await page.clock.fastForward(61_000)
    await expect(round.getByText('Round complete')).toBeFocused()
    await expect(stats('Time left')).toHaveText('0:00')
    await expect(round.getByText('Practice score:', { exact: false })).toBeVisible()
    await expect(actions).toHaveCount(0)
    await round.getByRole('button', { name: 'Back to the round' }).click()
    await expect(round.getByRole('button', { name: 'Start practice' })).toBeVisible()
    await modes.getByRole('button', { name: 'Sprints' }).click()
    await expect(round).toHaveCount(0)
  })
}
