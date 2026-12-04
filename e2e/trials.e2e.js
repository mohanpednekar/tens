import { expect, test } from '@playwright/test'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

test('open, start and revisit Trial details on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 })
  await page.addInitScript(state => {
    if (!localStorage.getItem('tens_game_state')) localStorage.setItem('tens_game_state', JSON.stringify(state))
  }, { ...SEEDS.s3(), guides: { catalog: 1, seen: {}, skipAll: true } })
  await page.goto('')
  await page.getByRole('button', { name: 'open challenges' }).click()

  const open = page.getByRole('button', { name: 'open trial 10m' })
  const details = page.getByRole('dialog', { name: 'Daily Trial' })
  await expect(page.getByRole('button', { name: 'start trial 10m' })).toHaveCount(0)
  await open.click()
  await expect(details.getByRole('heading', { name: 'Objective' })).toBeVisible()
  await expect(details.getByLabel('trial 10m conditions')).toBeVisible()
  await expect(details).toBeInViewport({ ratio: 0.99 })
  await page.keyboard.press('Escape')
  await expect(details).toHaveCount(0)
  await expect(open).toBeFocused()

  await open.click()
  await details.getByRole('button', { name: 'start trial 10m' }).click()
  const active = page.getByLabel('trial run 10m', { exact: true })
  await expect(active).toBeVisible()
  await active.getByRole('button', { name: 'trial 10m details' }).click()
  await expect(details.getByRole('heading', { name: 'This run' })).toBeVisible()
  await details.getByRole('button', { name: 'Close Trial details' }).click()
  await active.getByRole('button', { name: 'back to trials' }).click()
  await expect(page.getByRole('progressbar', { name: 'trial 10m progress' })).toBeVisible()
  await page.getByRole('button', { name: 'trial 10m details' }).click()
  await expect(details.getByRole('heading', { name: 'This run' })).toBeVisible()
  await details.getByRole('button', { name: 'Close Trial details' }).click()
  await page.getByRole('button', { name: 'resume trial 10m' }).click()
  await expect(active).toBeVisible()
})
