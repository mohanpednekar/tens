import { test, expect, openSystemsPage } from './player-test.js'

test('Hyperscale Reboot remembers the Foundry ladder without carrying live disks or skipping Capacity upgrades', async ({ page }) => {
  const now = Date.now()
  await page.clock.install({ time: now })
  await page.addInitScript(() => {
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    if (sessionStorage.getItem('reboot-foundry-ladder-seeded')) return
    sessionStorage.setItem('reboot-foundry-ladder-seeded', 'yes')
    localStorage.setItem('tens_game_state', JSON.stringify({
      intro: {
        mainGameUnlocked: true, byteCreated: true, unlockedDiskSteps: 2,
        capacity: 800000, speedCapacity: 131072, bits: 2800,
        disks: { 8000: 9, 80000: 1 }, disksBuiltTotal: { 8000: 9, 80000: 2 },
        diskProvisionPasses: { 80000: 2 },
      },
      purge: { xp: 0, points: 1e100, count: 5, highestMilestone: 1 },
      era: { count: 0 },
    }))
  })
  await page.setViewportSize({ width: 430, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('')
  await page.getByRole('button', { name: '⏻ Reboot', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Hyperscale' })).toBeVisible()
  await page.getByRole('button', { name: /reboot — open confirmation/i }).click()
  const dialog = page.getByRole('dialog', { name: 'Reboot?', exact: true })
  await expect(dialog.getByText(/Foundry upgrades that rebuild automatically/)).toBeVisible()
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 400))
  await dialog.getByRole('button', { name: 'Reboot', exact: true }).click()
  await page.clock.runFor(760)
  await expect(page.getByLabel('Hyperscale balances')).toHaveText('Era 2 · 1 Kernel held')
  const getSave = () => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')))
  const after = await getSave()
  expect(after.era.count).toBe(1)
  expect(after.eons.balance).toBeGreaterThanOrEqual(1)
  expect(after.purge.points).toBe(0)
  expect(after.intro.capacity).toBe(8)
  expect(after.intro.disks).toEqual({})
  expect(after.intro.disksBuiltTotal).toEqual({})
  expect(after.intro.unlockedDiskSteps).toBe(2)
  expect(after.intro.foundryResetCaps).toMatchObject({
    capacity: 800000, speedCapacity: 131072, disksBuiltTotal: { 8000: 9, 80000: 2 }, diskProvisionPasses: { 80000: 2 },
  })
  await openSystemsPage(page, 'Byte Foundry', 'open byte foundry')
  await expect(page.getByRole('heading', { level: 1, name: /byte foundry/i })).toBeVisible()
  await page.clock.runFor(20000)
  expect((await getSave()).intro.capacity).toBeGreaterThan(8)
  await page.reload()
  expect((await getSave()).intro.unlockedDiskSteps).toBe(2)
  expect((await getSave()).intro.foundryResetCaps).toEqual(after.intro.foundryResetCaps)
})
