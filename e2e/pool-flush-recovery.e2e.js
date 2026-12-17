import { expect, test } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

const guideState = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
const sizes = [8000, 80000, 800000]
const shells = Object.fromEntries(sizes.map(size => [size, 9]))

test('Flush Pool shows actual recovery inside its own card, including while collapsed', async ({ page }) => {
  const now = Date.now()
  await page.clock.install({ time: now })
  await page.clock.pauseAt(now + 1000)
  await page.addInitScript(({ guideState, shells }) => {
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
    localStorage.setItem('tens_game_state', JSON.stringify({
      saveSchemaVersion: 3,
      guides: guideState,
      purchaseLevels: { tier01: 2 },
      intro: {
        byteCreated: true, mainGameUnlocked: true, capacity: 8388608,
        unlockedDiskSteps: 4, disksBuiltTotal: shells, disks: shells,
        dataLakes: { 1: { capacityLevel: 3, depositedUnits: 1000, purchased: 1000 } },
      },
    }))
  }, { guideState, shells })
  await page.setViewportSize({ width: 1133, height: 744 })
  await page.goto('')
  await page.getByRole('button', { name: 'open byte foundry', exact: true }).click()
  const pool = page.getByLabel('pool 1', { exact: true })
  const other = page.getByLabel('pool 2', { exact: true })
  const meter = pool.getByRole('region', { name: 'Pool Flush recovery' })
  await expect(meter).toHaveCount(0)
  await pool.getByRole('button', { name: 'flush the KB Storage Pool' }).click()
  const dialog = page.getByRole('dialog', { name: 'Flush KB Storage Pool?', exact: true })
  const confirm = dialog.getByRole('button', { name: 'Flush Pool', exact: true })
  await expect(dialog.getByRole('button', { name: 'Cancel', exact: true })).toBeFocused()
  await page.setViewportSize({ width: 320, height: 640 })
  const gain = dialog.getByText('Gain', { exact: true })
  const keep = dialog.getByRole('list', { name: 'Keep', exact: true })
  const lose = dialog.getByRole('list', { name: 'Lose', exact: true })
  await expect(gain).toBeInViewport()
  await expect(keep.getByRole('listitem')).toHaveText(['Other pools', 'Power', 'Earlier pool bonuses', 'Factory progress'])
  await expect(lose.getByRole('listitem')).toHaveText(['This pool’s live storage', 'This pool’s lake contents'])
  const [gainBox, keepBox, loseBox] = await Promise.all([gain.boundingBox(), keep.boundingBox(), lose.boundingBox()])
  expect(gainBox.y).toBeLessThan(keepBox.y)
  expect(Math.abs(keepBox.y - loseBox.y)).toBeLessThan(1)
  expect(keepBox.x + keepBox.width).toBeLessThan(loseBox.x)
  await expect(confirm).toBeInViewport()
  if (process.env.TENS_RESET_SCREENSHOTS) {
    await dialog.screenshot({ path: '/tmp/tens-reset-flush-pool.png' })
  }
  await page.setViewportSize({ width: 1133, height: 744 })
  await confirm.click()
  await expect(meter.getByRole('progressbar', { name: 'Disks restored' })).toHaveAttribute('aria-valuenow', '0')
  await expect(meter.getByRole('progressbar', { name: 'Disks restored' })).toHaveText('0/27')
  await expect(meter.getByRole('progressbar', { name: 'Disks restored' })).toHaveAttribute('aria-valuetext', '0 of 27 disks restored')
  await expect(other.getByRole('region', { name: 'Pool Flush recovery' })).toHaveCount(0)
  await expect(meter.getByRole('progressbar', { name: 'Preparing next disk' })).toHaveAttribute('aria-valuetext', '0% for 1 KB disk')
  await page.clock.runFor(100)
  await expect(meter.getByRole('progressbar', { name: /staging|filling read cache/i })).toBeVisible()
  await pool.getByRole('button', { name: 'expand pool 1' }).click()
  await expect(meter).toBeVisible()
  await pool.getByRole('button', { name: 'collapse pool 1' }).click()
  await expect(meter).toBeVisible()
})
