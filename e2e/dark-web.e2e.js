import { expect, test } from '@playwright/test'

const seed = async (page, theme, layout = 'single') => {
  await page.addInitScript(({ theme, layout }) => {
    localStorage.setItem('tens_theme_preference', theme)
    localStorage.setItem('tens_layout_preference', JSON.stringify({ mode: layout }))
    localStorage.setItem('tens_game_state', JSON.stringify({
      intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
      achievements: { earned: { kibiNotKilo: true, rtfm: true }, counters: { manualLinks: 1 } },
    }))
  }, { theme, layout })
  await page.goto('')
}

const openDarkWeb = async page => {
  const progress = page.getByRole('button', { name: 'open progress', exact: true })
  await progress.click()
  const darkWeb = page.getByRole('tab', { name: 'open darkweb' })
  if (await darkWeb.isVisible()) await darkWeb.click()
  else {
    for (let i = 0; i < 3; i++) await progress.click()
  }
  await expect(page.getByLabel('Dark web achievement group')).toBeVisible()
}

for (const theme of ['dark', 'light']) {
  test(`the violet reaches the unframed screen and nav at 320px in ${theme} mode`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 668 })
    await seed(page, theme)
    const body = page.locator('body')
    const baseline = await body.evaluate(el => getComputedStyle(el).backgroundColor)
    await openDarkWeb(page)
    const frame = page.locator('[data-dark-web-frame]')
    const pane = page.locator('section').filter({ has: frame }).first()
    await expect(pane).toHaveCSS('background-image', /linear-gradient/)
    await expect(body).toHaveCSS('background-color', 'rgb(36, 21, 57)')
    await expect(frame).toHaveCSS('border-left-style', 'dotted')
    const reward = page.getByLabel('RTFM reward earned')
    await expect(reward).toContainText('A bookmark for the page you won’t read')
    await expect(reward).toHaveCSS('white-space', 'normal')
    expect(await reward.evaluate(element => {
      const text = [...element.childNodes].find(node => node.nodeType === Node.TEXT_NODE)
      const range = document.createRange()
      range.selectNodeContents(text)
      return [...range.getClientRects()].length
    })).toBeGreaterThan(1)
    await expect(page.getByText('An onion that refuses to identify itself')).toHaveCount(0)
    await expect(page.getByRole('navigation', { name: 'main navigation' })).toHaveCSS('background-color', 'rgb(45, 30, 70)')
    expect((await pane.boundingBox()).width).toBe(320)
    expect((await frame.boundingBox()).x).toBeGreaterThan(0)
    await page.getByRole('button', { name: 'open progress', exact: true }).click()
    await expect(body).toHaveCSS('background-color', baseline)
    await expect(frame).toHaveCount(0)
  })
}

test('a normal companion pane keeps the normal theme beside a violet Dark web pane', async ({ page }) => {
  await page.setViewportSize({ width: 1133, height: 800 })
  await seed(page, 'light', 'split')
  const baseline = await page.locator('body').evaluate(el => getComputedStyle(el).backgroundColor)
  await openDarkWeb(page)
  await expect(page.locator('[data-pane="primary"]')).toHaveCSS('background-image', /linear-gradient/)
  await expect(page.locator('[data-pane="side"]')).toHaveCSS('background-color', baseline)
})
