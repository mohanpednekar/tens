import { expect, test, openSystemsPage } from './player-test.js'

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: 'reduce' })

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem('tens_game_state')) {
      localStorage.setItem('tens_game_state', JSON.stringify({ intro: { byteCreated: false } }))
    }
  })
})

const openSettings = async page => {
  const tools = page.getByRole('button', { name: 'open settings', exact: true })
  const achievements = page.getByRole('button', { name: 'Achievement notifications settings', exact: true })
  for (let i = 0; i < 3 && !await achievements.isVisible(); ++i) {
    await tools.tap()
    // Settings is a lazy route; let it mount before cycling past it.
    try { await achievements.waitFor({ timeout: 1300 }) } catch { /* Try the next Tools page. */ }
  }
  await expect(achievements).toHaveAttribute('aria-expanded', 'false')
  await achievements.tap()
  await expect(achievements).toHaveAttribute('aria-expanded', 'true')
}
const ping = page => page.getByRole('button', { name: 'ping to generate a bit' }).tap()
const toast = page => page.locator('[data-achievement-toast]').filter({ hasText: 'Hello, World' })

test('an achievement toast expands on tap and dismisses on a horizontal touch swipe', async ({ page, context }) => {
  await page.goto('')
  await page.getByRole('button', { name: 'Start', exact: true }).tap()
  await ping(page)
  const card = toast(page)
  const details = card.getByRole('button', { name: 'Details for Hello, World' })
  await expect(details).toHaveAttribute('aria-expanded', 'false')
  await details.tap()
  const requirement = card.getByText('Ping for the first time')
  const reward = card.getByRole('group', { name: 'Reward' })
  await expect(requirement).toBeVisible()
  await expect(reward).toHaveText(/🎁.*Byte Generator unlocked/)
  await expect(reward).toHaveCSS('border-top-width', '1px')
  await expect(reward).toHaveCSS('text-align', 'center')
  const row = await reward.boundingBox()
  const rewardText = reward.getByText('Byte Generator unlocked.', { exact: true })
  await expect(rewardText).toBeVisible()
  const label = await rewardText.boundingBox()
  // Allow for the leading gift; the text must not hug the left edge.
  expect(Math.abs((label.x + label.width / 2) - (row.x + row.width / 2))).toBeLessThan(15)
  await expect(requirement).toHaveCSS('border-top-width', '0px')
  await details.tap()
  await expect(card.getByText('Ping for the first time')).toHaveCount(0)
  const box = await card.boundingBox()
  const cdp = await context.newCDPSession(page)
  const x = Math.round(box.x + box.width / 2)
  const y = Math.round(box.y + box.height / 2)
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
  for (const delta of [20, 45, 80]) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + delta, y }] })
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await expect(card).toHaveCount(0, { timeout: 2000 })
})

test('the Achievements section keeps duration and independently saves both gesture switches', async ({ page }) => {
  await page.addInitScript(() => {
    if (sessionStorage.getItem('achievement-preferences-seeded')) return
    localStorage.setItem('tens_game_state', JSON.stringify({ intro: { bits: 1 } }))
    sessionStorage.setItem('achievement-preferences-seeded', 'yes')
  })
  await page.goto('')
  await openSettings(page)
  await expect(page.getByRole('slider')).toBeVisible()
  const swipe = page.getByRole('switch', { name: 'Swipe to dismiss' })
  const tap = page.getByRole('switch', { name: 'Tap to expand' })
  await swipe.tap()
  await expect(swipe).toHaveAttribute('aria-checked', 'false')
  await expect(tap).toHaveAttribute('aria-checked', 'true')
  await tap.tap()
  await page.reload()
  await openSettings(page)
  await expect(swipe).toHaveAttribute('aria-checked', 'false')
  await expect(tap).toHaveAttribute('aria-checked', 'false')
  await openSystemsPage(page, 'Byte Foundry', 'open byte foundry')
  await ping(page)
  const card = toast(page)
  await expect(card).toBeVisible()
  await expect(card.getByRole('button')).toHaveCount(0)
  await expect(card).toHaveCSS('pointer-events', 'none')
})
