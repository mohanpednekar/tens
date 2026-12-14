import { test, expect } from './player-test.js'
import { createInitialGameState, getDataLakeUnitBits } from '../src/game/engine.js'
import { INTRO_COMPUTE_CORE_UNLOCK_CAPACITY } from '../src/game/layers.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

const guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }

const seedDataLakeSave = () => {
  const state = createInitialGameState()
  return {
    saveSchemaVersion: 3,
    ...state,
    guides,
    intro: {
      ...state.intro,
      mainGameUnlocked: true,
      byteCreated: true,
      capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY,
      bits: 0,
      computeMergePageUnlocked: true,
      // The KB lake already holds 1 banked unit — its own level-1 capacity is 10, so this isn't
      // full, just enough to afford the very first Booster (cost 1) — and boostersUnlocked is
      // already latched, as it would be the moment a lake's own first (×1) disk ever completes
      // (see fillDataLakeBuffer in engine.js). Seeded directly rather than played through the real
      // pool-overflow fill (a real-time mechanic) to keep this e2e spec fast and deterministic.
      // The manual Booster buy additionally needs the pool "ready" (a built 1 KB disk, see
      // isDataLakePoolReady) — the engine rejects startDataLakeAutoConvert without it.
      disksBuiltTotal: { ...state.intro.disksBuiltTotal, [getDataLakeUnitBits(1)]: 1 },
      dataLakes: {
        ...state.intro.dataLakes,
        1: { depositedUnits: 1, fillBits: 0, purchased: 0, boostersUnlocked: true, autoConvertActive: false, capacityLevel: 1 },
      },
    },
  }
}

test('data lake disk display and manual Booster buy', async ({ page }) => {
  await page.goto('/tens/')
  await page.evaluate(save => {
    localStorage.setItem('tens_game_state', JSON.stringify(save))
  }, seedDataLakeSave())
  await page.reload()

  await page.getByRole('button', { name: 'open byte foundry' }).click()
  // The largest unlocked pool is expanded by default, so its embedded (bare) Data Lake panel is
  // already visible with no extra click — see components/DataLakePanel.
  await expect(page.getByText('Lake')).toBeVisible()
  await expect(page.getByLabel(/full 1 KB lake disk/i)).toBeVisible()
  await expect(page.getByRole('progressbar', { name: /fills its 1 KB buffer/ })).toBeVisible()
  await expect(page.getByRole('progressbar', { name: 'KB storage ready for Tape Drives' })).toHaveCount(0)

  const buyButton = page.getByRole('button', { name: /buy 1 Cell from the KB Data Lake/i })
  await expect(buyButton).toBeEnabled()
  await buyButton.click()

  await page.getByRole('button', { name: 'open power' }).click()
  await expect(page.getByText('Cells 1/10')).toBeVisible()
})

test('the three Tape Drive sizes keep their own names while ordinary disks stay disks', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  const now = Date.now()
  await page.clock.install({ time: now })
  await page.clock.pauseAt(now + 1000)
  const save = seedDataLakeSave()
  await page.addInitScript(snapshot => {
    if (!sessionStorage.getItem('tens_tape_drive_fixture')) {
      localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      sessionStorage.setItem('tens_tape_drive_fixture', '1')
    }
  }, {
    ...save,
    intro: {
      ...save.intro,
      dataLakes: {
        ...save.intro.dataLakes,
        1: {
          ...save.intro.dataLakes[1],
          // At 100 Flushes all three sizes are open; the largest is still consolidating.
          depositedUnits: 1025,
          fillBits: getDataLakeUnitBits(1) / 2,
          capacityLevel: 3,
          resetCount: 100,
          lakeTransfer: { target: 100_000, movedBits: getDataLakeUnitBits(1) * 25_000 },
        },
      },
    },
  })
  await page.goto('/tens/')
  await page.getByRole('button', { name: 'open data', exact: true }).click()
  const meter = page.getByRole('progressbar', { name: 'KB storage ready for Tape Drives' })
  await expect(meter).toBeVisible()
  await expect(meter).toHaveAttribute('aria-valuemax', '1000')
  await expect(meter).toHaveAttribute('aria-valuenow', '25.5')
  await expect(page.getByRole('progressbar', { name: /fills its 1 KB buffer/ })).toHaveCount(0)
  await expect(page.getByText('Tape Drive', { exact: true })).toHaveCount(3)
  for (const size of ['1,000', '10,000', '100,000']) {
    await expect(page.getByRole('group', { name: `${size} KB Tape Drives`, exact: true })).toBeVisible()
  }
  await expect(page.getByLabel('full 1,000 KB Tape Drive')).toBeVisible()
  await expect(page.getByRole('progressbar', { name: /Building a 100,000 KB Tape Drive/ })).toBeVisible()
  await expect(page.getByRole('group', { name: 'KB lake 100 KB disks' })).toHaveCount(0)
  await expect(page.getByRole('group', { name: '1 KB disks', exact: true })).toBeVisible()
})

test('tapping an available Tape Drive starts with a partly full staging meter', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  const now = Date.now()
  await page.clock.install({ time: now })
  await page.clock.pauseAt(now + 1000)
  const save = seedDataLakeSave()
  save.intro.dataLakes[1] = { ...save.intro.dataLakes[1], depositedUnits: 400, capacityLevel: 3, resetCount: 1 }
  await page.addInitScript(snapshot => {
    localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
  }, save)

  await page.goto('')
  await page.getByRole('button', { name: 'open data', exact: true }).click()
  const meter = page.getByRole('progressbar', { name: 'KB storage ready for Tape Drives' })
  await expect(meter).toHaveAttribute('aria-valuenow', '400')
  await page.getByRole('button', { name: 'Fill 1,000 KB Tape Drive' }).click()
  await expect(meter).toHaveAttribute('aria-valuenow', '0')
  const transfer = page.getByRole('progressbar', { name: 'Building a 1,000 KB Tape Drive', exact: true })
  await expect(transfer).toBeVisible()
  await expect(transfer).toHaveAttribute('aria-valuetext', /400 KB funded/)
})
