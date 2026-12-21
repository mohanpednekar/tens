import { expect, test } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

for (const colorScheme of ['light', 'dark']) {
  test(`Purge Dividend is purchasable in Prestige and credits without Purging (${colorScheme})`, async ({ page }) => {
    await page.setViewportSize({ width: 430, height: 844 })
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    const state = SEEDS.mid()
    state.purge = { ...state.purge, count: 16, points: 150,
      dividend: { level: 0, shortest: 2, bestAward: 100, bestSeconds: 4, progress: 0 } }
    state.autoPurgeEnabled = false
    state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
    await page.addInitScript(state => {
      window.CapacitorCustomPlatform = { name: 'ios' }
      localStorage.setItem('tens_game_state', JSON.stringify(state))
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      localStorage.setItem('tens_whats_new_seen', '999.0.0')
    }, state)
    await page.goto('')
    await page.getByRole('button', { name: 'open firmware', exact: true }).click()
    await page.getByRole('button', { name: 'Next screen: Prestige', exact: true }).click()
    const unlock = page.getByRole('button', { name: 'Buy Purge Dividend 20% for 100 Purge Points', exact: true })
    await expect(unlock).toBeEnabled()
    await expect(page.getByText('10% · +5 PP every 2s', { exact: true })).toBeVisible()
    const readPurge = () => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge)
    await expect.poll(async () => (await readPurge()).dividend.level).toBe(1)
    await unlock.click()
    await expect.poll(async () => (await readPurge()).dividend.level).toBe(2)
    await expect.poll(async () => (await readPurge()).points, { timeout: 7000 }).toBeGreaterThanOrEqual(60)
    expect((await readPurge()).count).toBe(16)
    await expect(unlock).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Buy Purge Dividend 30% for 1e4 Purge Points', exact: true })).toBeDisabled()
    await expect(page.getByText('20% · +10 PP every 2s', { exact: true })).toBeVisible()
  })
}

test('Purge Dividend honors the enabled Buy max setting', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const state = SEEDS.mid()
  state.purge = { ...state.purge, count: 16, points: 10_100 }
  state.autoPurgeEnabled = false
  state.buyMaxUnlocked = true
  state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
  await page.addInitScript(state => {
    window.CapacitorCustomPlatform = { name: 'ios' }
    localStorage.setItem('tens_game_state', JSON.stringify(state))
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
    localStorage.setItem('tens_buy_max_mode', 'true')
  }, state)
  await page.goto('')
  await page.getByRole('button', { name: 'open firmware', exact: true }).click()
  await page.getByRole('button', { name: 'Next screen: Prestige', exact: true }).click()
  await page.getByRole('button', { name: 'Buy Purge Dividend 20% for 100 Purge Points', exact: true }).click()
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.dividend.level)).toBe(3)
  await expect(page.getByRole('button', { name: 'Buy Purge Dividend 40% for 1e6 Purge Points', exact: true })).toBeDisabled()
})

test('fractional legacy PP and dividend payouts are displayed as whole points', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const state = SEEDS.mid()
  state.purge = { ...state.purge, count: 16, points: 9.454,
    dividend: { level: 1, shortest: 3, bestAward: 19, bestSeconds: 3, progress: 0 } }
  state.autoPurgeEnabled = false
  state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
  await page.addInitScript(state => {
    window.CapacitorCustomPlatform = { name: 'ios' }
    localStorage.setItem('tens_game_state', JSON.stringify(state))
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
  }, state)
  await page.goto('')
  await page.getByRole('button', { name: 'open firmware', exact: true }).click()
  await page.getByRole('button', { name: 'Next screen: Prestige', exact: true }).click()
  await expect(page.getByText('10% · +1 PP every 3s', { exact: true })).toBeVisible()
  const balance = page.getByLabel('purge points display')
  await expect(balance).toHaveText(/^✦ \d+ PP$/)
  const initial = Number((await balance.innerText()).match(/\d+/)[0])
  await expect.poll(async () => Number((await balance.innerText()).match(/\d+/)[0]), { timeout: 8_000 }).toBeGreaterThan(initial)
  await expect(balance).toHaveText(/^✦ \d+ PP$/)
})
