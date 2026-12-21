import { expect, test } from './player-test.js'

for (const theme of ['light', 'dark']) {
  test(`compact navigation sizes and colors real manual actions in ${theme} mode`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 668 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(theme => {
      localStorage.setItem('tens_theme_preference', theme)
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      localStorage.setItem('tens_game_state', JSON.stringify({
        intro: { byteCreated: true, mainGameUnlocked: true, capacity: 128, speedCapacity: 64, bits: 128 },
        purge: { count: 1, points: 1e100 },
        guides: { catalog: 2, seen: { byteFoundry: '0.51.0', factory: '0.51.0', compile: '0.51.0', purge: '0.51.0' } },
      }))
    }, theme)
    await page.goto('')
    const dot = id => page.locator(`[data-nav-id="${id}"] [data-attention-weight]`)
    await expect(dot('foundry')).toHaveAttribute('data-attention-level', 'high')
    await expect(dot('foundry')).toHaveAttribute('data-attention-weight', '2')
    await expect(dot('foundry')).toHaveCSS('width', '11px')
    await expect(dot('foundry')).toHaveCSS('background-color', theme === 'dark' ? 'rgb(255, 139, 66)' : 'rgb(191, 75, 0)')
    await expect(dot('foundry')).toHaveCSS('animation-name', 'none')
    await expect(dot('arena')).toHaveAttribute('data-attention-level', 'normal')
    await expect(dot('arena')).toHaveAttribute('data-attention-weight', '3')
    await expect(dot('arena')).toHaveCSS('width', '8px')
    await expect(dot('settings')).toHaveCount(0)
    await expect(dot('game')).toHaveAttribute('data-attention-weight', '4')
    await expect(dot('game')).toHaveCSS('width', '10px')
    await expect(dot('progress')).toHaveCount(0)
  })
}
