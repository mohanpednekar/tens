import { expect, test } from '@playwright/test'

const trailerURL = 'https://www.mohanpednekar.com/projects/tens/just-one-more-upgrade.mp4'

const openAbout = async (page, platform) => {
  await page.addInitScript(platform => {
    if (platform === 'ios') window.CapacitorCustomPlatform = { name: 'ios' }
    localStorage.setItem('tens_game_state', JSON.stringify({ intro: { byteCreated: false } }))
  }, platform)
  await page.goto('')
  const tools = page.getByRole('button', { name: 'open tools', exact: true })
  const about = page.getByRole('button', { name: 'About settings', exact: true })
  await tools.click()
  await about.click()
}

test('iOS About waits for a tap before requesting the trailer and handles playback failure', async ({ page }) => {
  let requests = 0
  await page.route(trailerURL, route => {
    requests += 1
    return route.abort()
  })
  await page.setViewportSize({ width: 320, height: 740 })
  await openAbout(page, 'ios')
  const watch = page.getByRole('button', { name: 'Watch trailer' })
  await expect(watch).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('video')).toHaveCount(0)
  expect(requests).toBe(0)

  await watch.click()
  const close = page.getByRole('button', { name: 'Close trailer' })
  await expect(close).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByText(/Trailer unavailable/)).toBeVisible()
  expect(requests).toBeGreaterThan(0)
  await expect(page.getByRole('link', { name: 'Project website' })).toBeVisible()
  await close.click()
  await expect(page.locator('video')).toHaveCount(0)
  await expect(watch).toBeFocused()
})

test('web About keeps its existing project link', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openAbout(page, 'web')
  await expect(page.getByRole('link', { name: 'Project website' })).toBeVisible()
  await expect(page.getByText('The Exponential Number Sequence', { exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Watch trailer' })).toHaveCount(0)
})
