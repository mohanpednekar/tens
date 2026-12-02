import { expect, test } from '@playwright/test'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

const loadStage = async (page, stage, viewport) => {
  await page.setViewportSize(viewport)
  await page.addInitScript(state => {
    if (!localStorage.getItem('tens_game_state')) localStorage.setItem('tens_game_state', JSON.stringify(state))
  }, { ...SEEDS[stage](), guides: { catalog: 1, seen: {}, skipAll: true } })
  await page.goto('')
}

test('iPad mini rotates between Single and Split without replacing the primary pane', async ({ page }) => {
  await loadStage(page, 's2', { width: 744, height: 1133 })
  const factory = page.getByRole('region', { name: 'Primary: Factory' })
  const side = page.getByRole('region', { name: 'Side: Power' })
  await expect(factory).toBeVisible()
  await expect(side).toHaveCount(0)
  const original = await factory.elementHandle()
  await page.setViewportSize({ width: 1133, height: 744 })
  await expect(side).toBeVisible()
  expect(await original.evaluate(element => element.isConnected)).toBe(true)
  await expect(page.getByRole('separator', { name: 'Resize panes' })).toHaveAttribute('aria-valuenow', '50')
  await page.setViewportSize({ width: 744, height: 1133 })
  await expect(side).toHaveCount(0)
  expect(await original.evaluate(element => element.isConnected)).toBe(true)
})

test('unfolded iPhone Duo uses a rail and adds a companion in landscape', async ({ page }) => {
  await loadStage(page, 's2', { width: 669, height: 867 })
  const navigation = page.getByRole('navigation', { name: 'main navigation' })
  await expect(navigation).toHaveAttribute('data-rail', 'icons')
  await expect(page.getByRole('region', { name: 'Side: Power' })).toHaveCount(0)
  await page.setViewportSize({ width: 951, height: 585 })
  await expect(navigation).toHaveAttribute('data-rail', 'labels')
  await expect(page.getByRole('region', { name: 'Side: Power' })).toBeVisible()
  await page.setViewportSize({ width: 466, height: 678 })
  await expect(navigation).not.toHaveAttribute('data-rail', /.+/)
})

test('pin, resize, swap, close, and persist the layout preference', async ({ page }) => {
  await loadStage(page, 's2', { width: 1133, height: 744 })
  const foundry = page.getByRole('button', { name: 'open byte foundry' })
  await foundry.click({ button: 'right' })
  const side = page.getByRole('region', { name: 'Side: Foundry' })
  await expect(side.getByRole('button', { name: 'Unpin' })).toBeVisible()
  const divider = page.getByRole('separator', { name: 'Resize panes' })
  await divider.press('ArrowRight')
  await expect(divider).toHaveAttribute('aria-valuenow', '52')
  await divider.dblclick()
  await expect(divider).toHaveAttribute('aria-valuenow', '50')
  await foundry.click()
  await expect(page.getByRole('region', { name: 'Primary: Foundry' })).toBeVisible()
  const factory = page.getByRole('region', { name: 'Side: Factory' })
  await factory.getByRole('button', { name: 'Close' }).click()
  await expect(factory).toHaveCount(0)
  await page.getByRole('button', { name: 'open settings' }).click()
  await page.getByRole('button', { name: 'use single layout' }).click()
  await page.reload()
  await expect(divider).toHaveCount(0)
  await page.getByRole('button', { name: 'open settings' }).click()
  await expect(page.getByRole('button', { name: 'use single layout' })).toHaveAttribute('aria-pressed', 'true')
})

test('the first-run Foundry gate keeps Factory out of both panes', async ({ page }) => {
  await loadStage(page, 's0', { width: 1133, height: 744 })
  await expect(page.getByRole('region', { name: 'Primary: Foundry' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'open byte factory' })).toHaveCount(0)
  await expect(page.getByRole('separator', { name: 'Resize panes' })).toHaveCount(0)
  await page.getByRole('button', { name: 'open manual' }).click()
  await expect(page.getByRole('region', { name: 'Primary: Manual' })).toBeVisible()
})

test('the primary scroll position survives folding and unfolding', async ({ page }) => {
  await loadStage(page, 's2', { width: 466, height: 678 })
  await page.getByRole('button', { name: 'open manual' }).click()
  await page.getByRole('button', { name: 'byte foundry topic' }).click()
  await page.getByRole('button', { name: 'storage topic' }).click()
  await page.evaluate(() => window.scrollTo(0, 76))
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(76)
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(resolve)))

  await page.setViewportSize({ width: 951, height: 585 })
  const primary = page.getByRole('region', { name: 'Primary: Manual' })
  await expect.poll(() => primary.evaluate(pane => pane.scrollTop)).toBe(76)
  await page.setViewportSize({ width: 466, height: 678 })
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(76)
})

test('a player can choose Split in a near-square viewport that defaults to Single', async ({ page }) => {
  await loadStage(page, 's2', { width: 850, height: 800 })
  const side = page.getByRole('region', { name: 'Side: Power' })
  await expect(side).toHaveCount(0)
  await page.getByRole('button', { name: 'open settings' }).click()
  await page.getByRole('button', { name: 'use split layout' }).click()
  await page.getByRole('button', { name: 'open byte factory' }).click()
  await expect(side).toBeVisible()
})

test('Factory and Foundry share one offline progress notice', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('tens_last_save_timestamp', String(Date.now() - 1_000_000))
  })
  await loadStage(page, 's1', { width: 1133, height: 744 })
  await expect(page.getByRole('region', { name: 'Side: Foundry' })).toBeVisible()
  const notice = page.getByRole('status', { name: 'offline progress notice', exact: true })
  await expect(notice).toHaveCount(1)
  await notice.getByRole('button', { name: 'Dismiss offline progress notice' }).click()
  await expect(notice).toHaveCount(0)
})
