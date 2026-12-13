import { expect, test } from './player-test.js'

test('normal actions respect visible controls, including keyboard and opacity', async ({ page }) => {
  await page.setContent(`
    <script>window.hits = []</script>
    <button onclick="hits.push('visible')">Visible</button>
    <button hidden onclick="hits.push('hidden')">Hidden</button>
    <span style="opacity:0"><button onclick="hits.push('transparent')">Transparent</button></span>
    <button style="position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden" onclick="hits.push('clipped')">Clipped</button>
    <span style="position:absolute;clip:rect(0px,0px,0px,0px)"><button onclick="hits.push('legacy clip')">Legacy clip</button></span>
  `)
  await page.getByRole('button', { name: 'Visible' }).press('Enter')
  await expect(page.getByText('Hidden', { exact: true }).press('Enter', { timeout: 400 })).rejects.toThrow(/toBeVisible/)
  await expect(page.getByRole('button', { name: 'Transparent' }).click({ timeout: 400 })).rejects.toThrow(/non-transparent/)
  await expect(page.getByRole('button', { name: 'Clipped', exact: true }).press('Enter', { timeout: 400 })).rejects.toThrow(/unclipped/)
  await expect(page.getByRole('button', { name: 'Legacy clip', exact: true }).press('Enter', { timeout: 400 })).rejects.toThrow(/unclipped/)
  const disguisedForce = Object.fromEntries([['force', true]])
  await expect(page.getByRole('button', { name: 'Visible' }).click(disguisedForce)).rejects.toThrow(/Forced player action/)
  expect(await page.evaluate(() => window.hits)).toEqual(['visible'])
})
