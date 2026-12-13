import { test, expect } from './player-test.js'

test('groups existing settings by task and keeps larger-text controls readable at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 })
  await page.addInitScript(() => {
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
    localStorage.setItem('tens_game_state', JSON.stringify({ intro: { bits: 1 } }))
  })
  await page.goto('')
  await page.getByRole('button', { name: 'open tools', exact: true }).click()
  const settings = page.getByRole('main').filter({ has: page.getByRole('heading', { name: 'Saved Progress', exact: true, level: 2 }) })
  await expect(settings.getByRole('heading', { level: 2 }).filter({ hasNotText: /^Settings$/ })).toHaveText([
    'Saved Progress', 'Display', 'Feedback', 'Game Tools', 'Purchases', 'About',
  ])
  await expect(settings.getByRole('button', { name: 'Game slots settings', exact: true })).toHaveAccessibleDescription('Game 1')
  await expect(settings.getByRole('button', { name: 'Restore purchases', exact: true })).toHaveCount(0)
  await expect(settings.getByRole('button', { name: 'Erase all game progress', exact: true })).toHaveCount(0)

  const checkChoices = async () => {
    const bounds = await settings.boundingBox()
    for (const name of ['theme preference', 'layout preference']) {
      const buttons = settings.getByRole('group', { name, exact: true }).getByRole('button')
      await expect(buttons).toHaveCount(3)
      for (const control of await buttons.all()) {
        const box = await control.boundingBox()
        expect(box.x).toBeGreaterThanOrEqual(bounds.x)
        expect(box.x + box.width).toBeLessThanOrEqual(bounds.x + bounds.width)
        expect(box.width).toBeGreaterThanOrEqual(44)
        expect(box.height).toBeGreaterThanOrEqual(44)
      }
    }
  }
  await checkChoices()
  // Model a resized WebView without modifying app state or bypassing real controls.
  await page.addStyleTag({ content: 'html { font-size: 85% !important; }' })
  await checkChoices()
  await page.addStyleTag({ content: 'html { font-size: 200% !important; }' })
  await checkChoices()

  const feedback = settings.getByRole('button', { name: 'Achievement notifications settings', exact: true })
  await feedback.focus()
  await feedback.press('Enter')
  await expect(feedback).toHaveAttribute('aria-expanded', 'true')
  await expect(settings.getByRole('switch', { name: 'Swipe to dismiss', exact: true })).toBeVisible()
})
