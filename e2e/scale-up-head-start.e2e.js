import { expect, test, openPrestigeTab } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { createInitialGameState, detectAchievements } from '../src/game/engine.js'

for (const theme of ['light', 'dark']) {
  test(`Scale Up Head Start purchases take effect on the next run (${theme})`, async ({ page }) => {
    await page.setViewportSize({ width: 430, height: 844 })
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    const fresh = createInitialGameState()
    const state = detectAchievements({
      ...fresh,
      intro: { ...fresh.intro, mainGameUnlocked: true },
      purge: { ...fresh.purge, count: 10, points: 331 },
      guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) },
    })
    await page.addInitScript(({ state, theme }) => {
      window.CapacitorCustomPlatform = { name: 'ios' }
      localStorage.setItem('tens_theme_preference', theme)
      localStorage.setItem('tens_achievement_notification_seconds', '3')
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      if (sessionStorage.getItem('head-start-seeded')) return
      sessionStorage.setItem('head-start-seeded', 'yes')
      localStorage.setItem('tens_game_state', JSON.stringify(state))
    }, { state, theme })
    await page.goto('')
    await page.getByRole('button', { name: 'open firmware', exact: true }).click()
    await openPrestigeTab(page)
    const details = page.getByLabel('purge points category', { exact: true }).getByRole('button', { name: / details$/ })
    const cheapToExpensive = ['Speed bonus', 'Sleep mode', 'Compression', 'Scale Up Tuning', 'Autobuyer Jump Start', 'Cache Warm', 'Scale Up Head Start', 'Overclock Tuning', 'Playtime bonus']
    const expectOrder = names => expect.poll(() => details.evaluateAll(rows =>
      rows.map(row => row.getAttribute('aria-label')))).toEqual(names.map(name => name + ' details'))
    await expectOrder(cheapToExpensive)
    await page.getByRole('button', { name: 'Buy Scale Up Head Start level 1 for 30 Purge Points', exact: true }).click()
    const repriced = ['Speed bonus', 'Sleep mode', 'Compression', 'Scale Up Tuning', 'Autobuyer Jump Start', 'Cache Warm', 'Overclock Tuning', 'Playtime bonus', 'Scale Up Head Start']
    await expectOrder(repriced)
    await page.getByRole('button', { name: 'Buy Scale Up Head Start level 2 for 300 Purge Points', exact: true }).click()
    await expect(page.getByRole('button', { name: 'Buy Scale Up Head Start level 3 for 3,000 Purge Points', exact: true })).toBeDisabled()
    const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')))
    await expect.poll(async () => (await read()).scaleUpHeadStartLevel).toBe(2)
    expect((await read()).scaleUpCount).toBe(0)

    await page.getByRole('button', { name: 'Unlock speed bonus for 1 Purge Points', exact: true }).click()
    await expectOrder([...repriced.slice(1), 'Speed bonus'])
    await page.getByRole('button', { name: 'open settings', exact: true }).click()
    await page.getByRole('button', { name: /Reset & erase/ }).click()
    await page.getByRole('button', { name: 'Restart current Purge', exact: true }).click()
    await page.getByRole('dialog', { name: 'Restart current Purge?', exact: true }).getByRole('button', { name: 'Restart Purge', exact: true }).click()
    await expect.poll(async () => (await read()).scaleUpTargetTierIndex).toBe(2)
    const restarted = await read()
    expect(restarted.scaleUpCount).toBe(2)
    expect(restarted.scaleUpTierCounts).toMatchObject({ tier01: 2, tier02: 1, tier03: 0 })
    expect(restarted.purge).toMatchObject({ count: 10, points: 0 })
    await page.reload()
    await expect.poll(async () => (await read()).scaleUpCount).toBe(2)
  })
}
