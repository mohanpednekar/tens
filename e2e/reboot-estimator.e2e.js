import { expect, test } from './player-test.js'

test.use({ viewport: { width: 430, height: 932 } })

test('Reboot estimator copies the save and can be cancelled', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('tens_game_state', JSON.stringify({ intro: { byteCreated: false, bits: 1 }, purge: { points: 1e100 } }))
  })
  await page.goto('')
  const tools = page.getByRole('button', { name: 'open dev mode' })
  const estimator = page.getByRole('region', { name: 'Reboot estimator' })
  for (let i = 0; i < 3 && !await estimator.isVisible(); i += 1) await tools.click()
  await expect(estimator).toBeVisible()
  await estimator.getByRole('button', { name: 'Run estimate' }).click()
  await expect(estimator.getByText('Time to Reboot: 0s under this policy.')).toBeVisible()
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.points)).toBe(1e100)

  await estimator.getByRole('combobox', { name: 'Starting point' }).selectOption('fresh')
  await estimator.getByRole('button', { name: 'Run estimate' }).click()
  await estimator.getByRole('button', { name: 'Stop simulation' }).click()
  await expect(estimator.getByRole('status')).toContainText('Stopped')
})
