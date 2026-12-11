import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 320, height: 740 }, hasTouch: true, reducedMotion: 'reduce' })

test('Up next jumps to the exact achievement from a collapsed group or series', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('tens_game_state', JSON.stringify({
      intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
      guides: { seen: { factory: '0.41.0', byteFoundry: '0.47.0', storage: '0.45.0' } },
      achievements: { earned: { helloWorld: true, kibiNotKilo: true, itCompiles: true }, counters: { pings: 200, maxRapidClicks: 6 } },
    }))
  })
  await page.goto('')
  const progress = page.getByRole('button', { name: 'open progress', exact: true })
  const heading = page.getByRole('heading', { name: 'Achievements', exact: true })
  for (let i = 0; i < 3 && !await heading.isVisible(); i++) await progress.tap()
  await expect(heading).toBeVisible()
  const shortcuts = page.getByLabel('up next', { exact: true })
  const pingDetails = page.getByRole('button', { name: 'Ping of Death details', exact: true })
  await expect(pingDetails).toHaveCount(0)
  await shortcuts.getByRole('button', { name: 'Ping of Death up next 200 of 256' }).tap()
  await expect(pingDetails).toBeFocused()
  await expect(pingDetails).toBeInViewport()
  await expect(page.getByLabel('Ping of Death requirement', { exact: true })).toBeVisible()

  const clickDetails = page.getByRole('button', { name: 'Click fast, buy max details', exact: true })
  await shortcuts.getByRole('button', { name: 'Click fast, buy max up next 6 of 10' }).press('Enter')
  await expect(clickDetails).toBeFocused()
  await expect(clickDetails).toBeInViewport()
  await expect(page.getByLabel('Click fast, buy max requirement', { exact: true })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})
