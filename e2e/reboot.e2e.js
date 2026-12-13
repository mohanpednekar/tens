import { test, expect } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

for (const theme of ['light', 'dark']) {
  test(`Reboot is a dedicated Factory destination and keeps its screen after the reset (${theme})`, async ({ page }) => {
    test.setTimeout(60_000)
    await page.setViewportSize({ width: 430, height: 844 })
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    const seen = Object.fromEntries(GUIDE_DEFINITIONS.filter(guide => guide.id !== 'reboot').map(guide => [guide.id, getGuideVersionMark(guide)]))
    await page.addInitScript(({ theme, guides }) => {
      window.CapacitorCustomPlatform = { name: 'ios' }
      localStorage.setItem('tens_theme_preference', theme)
      localStorage.setItem('tens_achievement_notification_seconds', '3')
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      if (sessionStorage.getItem('reboot-test-seeded')) return
      sessionStorage.setItem('reboot-test-seeded', 'yes')
      localStorage.setItem('tens_game_state', JSON.stringify({
        intro: { mainGameUnlocked: true, byteCreated: true },
        purge: { points: 1e100, count: 5 },
        era: { count: 0 },
        eons: { balance: 0 },
        guides,
      }))
    }, { theme, guides: { catalog: GUIDE_CATALOG, seen } })
    await page.goto('')
    const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')))
    const shortcut = page.getByRole('button', { name: '⏻ Reboot', exact: true })
    await shortcut.click()
    const panel = page.getByRole('tabpanel', { name: 'Reboot', exact: true })
    await expect(panel.getByText('Ready. Next Reboot awards 1 Kernel.')).toBeVisible()
    await page.getByRole('button', { name: 'Got it', exact: true }).click()
    if (process.env.CAPTURE_PRESTIGE === '1') await panel.screenshot({ path: `/tmp/tens-prestige-before-${theme}.png` })
    await panel.getByRole('button', { name: 'Reboot…', exact: true }).click()
    const confirm = page.getByRole('dialog', { name: 'Reboot?', exact: true })
    await expect(confirm.getByText('Start a new era and gain 1 Kernel.')).toBeVisible()
    await confirm.getByRole('button', { name: 'Reboot', exact: true }).click()
    await expect(panel.getByText('Era 2 · 1 Kernel held')).toBeVisible()
    await expect(panel.getByRole('button', { name: 'Reboot…', exact: true })).toBeDisabled()
    await expect.poll(async () => (await read()).era.count).toBe(1)
    const saved = await read()
    expect(saved.eons.balance).toBe(1)
    expect(saved.intro.mainGameUnlocked).toBe(true)
    expect(saved.intro.capacity).toBe(8)
    expect(saved.purge.points).toBe(0)
    if (process.env.CAPTURE_PRESTIGE === '1') await panel.screenshot({ path: `/tmp/tens-prestige-after-${theme}.png` })
    await panel.getByRole('button', { name: 'Spend Kernels', exact: true }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Kernels', exact: true })).toBeVisible()
  })
}
