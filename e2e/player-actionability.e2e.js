import { expect, test } from './player-test.js'

test('normal actions respect visible controls, including keyboard and opacity', async ({ page }) => {
  await page.setContent(`
    <script>window.hits = []</script>
    <button onclick="hits.push('visible')">Visible</button>
    <button hidden onclick="hits.push('hidden')">Hidden</button>
    <span style="opacity:0"><button onclick="hits.push('transparent')">Transparent</button></span>
  `)
  await page.getByRole('button', { name: 'Visible' }).press('Enter')
  await expect(page.getByText('Hidden', { exact: true }).press('Enter', { timeout: 400 })).rejects.toThrow(/toBeVisible/)
  await expect(page.getByRole('button', { name: 'Transparent' }).click({ timeout: 400 })).rejects.toThrow(/non-transparent/)
  const disguisedForce = Object.fromEntries([['force', true]])
  await expect(page.getByRole('button', { name: 'Visible' }).click(disguisedForce)).rejects.toThrow(/Forced player action/)
  expect(await page.evaluate(() => window.hits)).toEqual(['visible'])
})
