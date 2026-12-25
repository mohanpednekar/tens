import { test, expect } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

for (const theme of ['light', 'dark']) {
  test(`Hyperscale opens from Factory and keeps Reboot and upgrades on one screen (${theme})`, async ({ page }) => {
    test.setTimeout(60_000)
    await page.setViewportSize({ width: 430, height: 844 })
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    const seen = Object.fromEntries(GUIDE_DEFINITIONS.filter(guide => guide.id !== 'reboot').map(guide => [guide.id, getGuideVersionMark(guide)]))
    await page.addInitScript(({ theme, guides }) => {
      window.CapacitorCustomPlatform = { name: 'ios' }
      localStorage.setItem('tens_theme_preference', theme)
      localStorage.setItem('tens_achievement_notification_seconds', '15')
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
    if (theme === 'light') {
      await shortcut.click()
    } else {
      // Reselecting Systems cycles its unlocked views; stop once Hyperscale is showing.
      const systems = page.getByRole('button', { name: 'open systems', exact: true })
      const hyperscaleTitle = page.getByRole('heading', { level: 1, name: 'Hyperscale' })
      for (let i = 0; i < 8 && !await hyperscaleTitle.isVisible(); i++) await systems.click()
    }
    // The guide is modal; acknowledge it before inspecting the background screen.
    await expect(page.getByRole('heading', { name: 'Reboot & Kernels', exact: true })).toBeVisible()
    if (process.env.CAPTURE_PRESTIGE === '1') await page.screenshot({ path: `/tmp/tens-hyperscale-guide-${theme}.png` })
    await page.getByRole('button', { name: 'Got it', exact: true }).click()
    const panel = page.getByLabel('Reboot', { exact: true })
    await expect(page.getByRole('heading', { level: 1, name: 'Hyperscale' })).toBeVisible()
    await expect(panel.getByText('Ready. Next Reboot awards 1 Kernel.')).toBeVisible()
    if (process.env.CAPTURE_PRESTIGE === '1') await page.screenshot({ path: `/tmp/tens-hyperscale-before-${theme}.png` })
    await panel.getByRole('button', { name: 'Reboot — open confirmation', exact: true }).click()
    const confirm = page.getByRole('dialog', { name: 'Reboot?', exact: true })
    await expect(confirm.getByText('+1 Kernel', { exact: true })).toBeVisible()
    await confirm.getByRole('button', { name: 'Reboot', exact: true }).click()
    await expect(page.getByLabel('Hyperscale balances')).toHaveText('Era 2 · 1 Kernel held')
    await expect(panel).toHaveCount(0)
    await expect.poll(async () => (await read()).era.count).toBe(1)
    const saved = await read()
    expect(saved.eons.balance).toBe(1)
    expect(saved.intro.mainGameUnlocked).toBe(true)
    expect(saved.intro.capacity).toBe(8)
    expect(saved.purge.points).toBe(0)
    if (process.env.CAPTURE_PRESTIGE === '1') await page.screenshot({ path: `/tmp/tens-hyperscale-after-${theme}.png` })
    await page.getByRole('button', { name: 'Buy hyperscaler for 1 Kernels', exact: true }).click()
    await expect(page.getByLabel('Hyperscaler value', { exact: true })).toContainText('1 owned')
    await expect(page.getByLabel('Hyperscale balances')).toHaveText('Era 2 · 0 Kernels held')
    expect((await read()).hyperscalerCount).toBe(1)
  })
}
