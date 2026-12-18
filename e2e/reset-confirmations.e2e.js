import { test, expect } from './player-test.js'
import { applyAutobuyerMilestones, createInitialGameState, enterChallenge, getPurgeGoalBits } from '../src/game/engine.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { ERA_ELIGIBILITY_PP, PURGE_THRESHOLD } from '../src/game/layers.js'
import { RESET_CONFIRMATION_KEY } from '../src/game/resetConfirmation.js'

const boot = async (page, configure, counts = {}) => {
  const start = createInitialGameState()
  const seed = configure({
    ...start,
    intro: { ...start.intro, mainGameUnlocked: true, byteCreated: true },
    guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(g => [g.id, getGuideVersionMark(g)])) },
  })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.addInitScript(({ seed, key, counts }) => {
    if (sessionStorage.getItem('reset-test-seeded')) return
    sessionStorage.setItem('reset-test-seeded', 'yes')
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_game_state', JSON.stringify(seed))
    localStorage.setItem('tens_achievement_notification_seconds', '3')
    localStorage.setItem(key, JSON.stringify(counts))
  }, { seed, key: RESET_CONFIRMATION_KEY, counts })
  await page.goto('')
}

const screenshot = async (page, dialog, name) => {
  if (!process.env.TENS_RESET_SCREENSHOTS) return
  await expect(page.getByRole('button', { name: /^Dismiss / })).toHaveCount(0, { timeout: 15000 })
  await dialog.screenshot({ path: `/tmp/tens-reset-${name}.png` })
}

test('the last optional Overflow Purge confirmation shows the reward and requires acknowledgement before the reset', async ({ page }) => {
  test.setTimeout(60000)
  await boot(page, state => ({
    ...state, resources: { ...state.resources, base: PURGE_THRESHOLD }, purge: { ...state.purge, count: 2, unboundedUnlocked: true },
  }), { purge: 9 })
  await expect(page.getByRole('dialog', { name: 'Purge ready', exact: true })).toHaveCount(0)
  const purge = page.getByRole('button', { name: 'purge points display', exact: true })
  await purge.click()
  const dialog = page.getByRole('dialog', { name: 'Purge?', exact: true })
  await expect(dialog.getByRole('group', { name: 'Purge reward' })).toHaveText('+1 Purge Point')
  const keep = dialog.getByRole('list', { name: 'Keep', exact: true })
  const lose = dialog.getByRole('list', { name: 'Lose', exact: true })
  await expect(keep.getByRole('listitem')).toHaveText(['Foundry', 'Existing Purge Points', 'Upgrades', 'Active Power Boosts'])
  await expect(lose.getByRole('listitem')).toHaveText(['Factory balance', 'Tier levels', 'Accelerate', 'Scale Up', 'Overclock progress'])
  await expect(dialog.getByText('✓', { exact: true })).toBeVisible()
  await expect(dialog.getByText('−', { exact: true })).toBeVisible()
  const keepBox = await keep.boundingBox()
  const loseBox = await lose.boundingBox()
  expect(Math.abs(keepBox.y - loseBox.y)).toBeLessThan(1)
  expect(keepBox.x + keepBox.width).toBeLessThanOrEqual(loseBox.x)
  await expect(dialog.getByText('This is the last time you will see this confirmation.', { exact: true })).toBeVisible()
  await expect(dialog.getByText('Please read carefully', { exact: true })).toBeVisible()
  await screenshot(page, dialog, 'purge')
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click()
  await page.reload()
  await purge.click()
  await expect(dialog.getByText('This is the last time you will see this confirmation.')).toBeVisible()
  await dialog.getByRole('button', { name: 'Continue', exact: true }).click()
  await expect(dialog.getByText('You will never see this confirmation again.')).toBeVisible()
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.count)).toBe(2)
  await dialog.getByRole('button', { name: 'Purge', exact: true }).click()
  await expect(dialog).toHaveCount(0)
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.count)).toBe(3)
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key)).purge, RESET_CONFIRMATION_KEY)).toBe(10)
})

test('a frozen Factory opens its Purge summary directly, without using the confirmation counter', async ({ page }) => {
  await boot(page, state => ({
    ...state, resources: { ...state.resources, base: PURGE_THRESHOLD }, purge: { ...state.purge, count: 2 },
  }), { purge: 9 })
  const summary = page.getByRole('dialog', { name: 'Purge ready', exact: true })
  await expect(summary.getByRole('group', { name: 'Purge reward' })).toHaveText('+1 Purge Point')
  await expect(summary.getByRole('button')).toHaveText(['Purge'])
  await expect(summary.getByText(/confirmation|read carefully/i)).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(summary).toBeVisible()
  await summary.getByRole('button', { name: 'Purge', exact: true }).click()
  await expect(summary).toHaveCount(0)
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.count)).toBe(3)
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key)).purge, RESET_CONFIRMATION_KEY)).toBe(9)
})

test('a halted challenge opens an informational reward screen and resumes the main run', async ({ page }) => {
  await boot(page, state => {
    const entered = enterChallenge('F1')(applyAutobuyerMilestones({
      ...state, purge: { ...state.purge, count: 5, points: 2 },
      purchaseLevels: { ...state.purchaseLevels, tier01: 3 },
    }))
    if (entered.challenges.active !== 'F1') throw new Error('F1 seed did not enter the challenge')
    return { ...entered, resources: { ...entered.resources, base: getPurgeGoalBits(entered) } }
  }, { purge: 9 })
  const summary = page.getByRole('dialog', { name: 'Challenge goal reached', exact: true })
  await expect(summary.getByRole('group', { name: 'Challenge reward' })).toHaveText('Unlock Kilobytes autobuyer speed upgrades')
  await expect(summary.getByRole('button')).toHaveText(['Complete challenge'])
  await expect(summary.getByText(/confirmation|read carefully/i)).toHaveCount(0)
  await summary.getByRole('button', { name: 'Complete challenge', exact: true }).click()
  await expect(summary).toHaveCount(0)
  const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')))
  await expect.poll(async () => (await save()).challenges.active).toBeNull()
  await expect.poll(async () => (await save()).challenges.completed.F1).toBe(true)
  await expect.poll(async () => (await save()).purchaseLevels.tier01).toBe(3)
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key)).purge, RESET_CONFIRMATION_KEY)).toBe(9)
})

test('QB Scale Up starts with twenty confirmations even after KB is exhausted', async ({ page }) => {
  test.setTimeout(60000)
  await boot(page, state => ({
    ...state, scaleUpTargetTierIndex: 9, scaleUpCount: 9,
    purchaseLevels: { ...state.purchaseLevels, tier09: 5, tier10: 4 },
    everUnlockedTierIds: { ...state.everUnlockedTierIds, tier10: true },
  }), { 'scaleUp:tier01': 10 })
  const scaleUp = page.getByRole('region', { name: 'scale up panel' })
  await expect(scaleUp.getByRole('img', { name: 'Next unlock: Overclock', exact: true })).toHaveText('🔓 ⚡')
  if (process.env.TENS_RESET_SCREENSHOTS) {
    await expect(page.getByRole('button', { name: /^Dismiss / })).toHaveCount(0, { timeout: 15000 })
    await scaleUp.screenshot({ path: '/tmp/tens-scale-up-unlock.png' })
  }
  await page.getByRole('button', { name: /^Scale Up \(requires 3 completed Quettabytes levels\)/ }).click()
  const dialog = page.getByRole('dialog', { name: 'Scale Up · QB?', exact: true })
  await expect(dialog.getByText('You will see this confirmation only 19 more times.', { exact: true })).toBeVisible()
  const gains = dialog.getByRole('list', { name: 'Gain', exact: true }).getByRole('listitem')
  await expect(gains).toHaveText([/^×.+ production$/, 'Unlock Overclock'])
  const primary = await gains.nth(0).boundingBox()
  const secondary = await gains.nth(1).boundingBox()
  expect(secondary.y).toBeGreaterThanOrEqual(primary.y + primary.height)
  await screenshot(page, dialog, 'qb')
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click()
  await expect(dialog).toHaveCount(0)
})

test('Reboot shows a separate Kernel reward and ten-display countdown', async ({ page }) => {
  test.setTimeout(60000)
  await boot(page, state => ({
    ...state, purge: { ...state.purge, points: ERA_ELIGIBILITY_PP, count: 1 },
  }))
  await page.getByRole('button', { name: '⏻ Reboot', exact: true }).click()
  await page.getByRole('button', { name: 'Reboot — open confirmation', exact: true }).click()
  const dialog = page.getByRole('dialog', { name: 'Reboot?', exact: true })
  await expect(dialog.getByRole('group', { name: 'Reboot reward' })).toContainText('Kernel')
  await expect(dialog.getByText('You will see this confirmation only 9 more times.', { exact: true })).toBeVisible()
  const more = dialog.getByRole('button', { name: 'More details', exact: true })
  const less = dialog.getByRole('button', { name: 'Fewer details', exact: true })
  await expect(more).toHaveAttribute('aria-expanded', 'false')
  await expect(dialog.getByText('System log', { exact: true })).toHaveCount(0)
  await expect(dialog.getByText('Unspent PP', { exact: true })).toBeVisible()
  await screenshot(page, dialog, 'reboot')
  await more.click()
  await expect(less).toHaveAttribute('aria-expanded', 'true')
  await expect(dialog.getByText('System log', { exact: true })).toBeVisible()
  await expect(dialog.getByText('Purge count', { exact: true })).toBeVisible()
  await less.click()
  await expect(dialog.getByText('System log', { exact: true })).toHaveCount(0)
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click()
  await expect(dialog).toHaveCount(0)
})
