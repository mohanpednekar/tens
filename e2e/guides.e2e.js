import { expect, test } from '@playwright/test'

const saveKey = 'tens_game_state'
const foundryGuide = page => page.getByRole('dialog', { name: 'Byte Foundry', exact: true })
const openToolsView = async (page, view) => {
  const tools = page.getByRole('button', { name: 'open tools' })
  const active = tools.getByText(view, { exact: true })
  for (let i = 0; i < 3 && !await active.isVisible(); i++) await tools.click()
  await expect(active).toBeVisible()
}
const openSettings = page => openToolsView(page, 'Settings')
const openFoundry = page => page.getByRole('button', { name: 'open data' }).click()
const openGuideSettings = async page => {
  await openSettings(page)
  await page.getByRole('button', { name: 'Guides settings' }).click()
}

const seed = async (page, entries) => {
  await page.addInitScript(values => {
    if (sessionStorage.getItem('tens_guide_test_seeded')) return
    for (const [key, value] of Object.entries(values)) localStorage.setItem(key, JSON.stringify(value))
    sessionStorage.setItem('tens_guide_test_seeded', 'yes')
  }, entries)
  await page.goto('')
}

test.use({ viewport: { width: 430, height: 932 } })

test('first taps stay clear, Compile opens the guide, and Escape persists dismissal', async ({ page }) => {
  await page.goto('')
  const ping = page.getByRole('button', { name: 'ping to generate a bit' })
  const compile = page.getByRole('button', { name: 'compile 8 bits into a Byte' })
  for (let i = 0; i < 8; i += 1) await ping.click()
  await expect(foundryGuide(page)).toHaveCount(0)

  await compile.click()
  const guide = foundryGuide(page)
  await expect(page.getByRole('status', { name: 'achievement notifications' })).toContainText('It compiles, ship it')
  await expect(guide).toHaveCount(0)
  await expect(guide).toBeVisible({ timeout: 12000 })
  await expect(guide.getByRole('heading')).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(guide.getByRole('button', { name: 'Next' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(guide.getByRole('button', { name: 'Skip', exact: true })).toBeFocused()
  await guide.getByRole('button', { name: 'Next' }).click()
  await expect(page.getByRole('dialog', { name: 'Upgrade the Data Stream' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)

  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.guides?.seen?.byteFoundry, saveKey)).toBeTruthy()
  await page.reload()
  await expect(page.getByRole('button', { name: 'ping to advance upgrade' })).toBeVisible()
  await expect(foundryGuide(page)).toHaveCount(0)
})

test('skip-all is per save, with replay in Settings and the Manual, and reset re-enables guides', async ({ page }) => {
  const intro = { byteCreated: true }
  const achievements = { earned: { itCompiles: true } }
  const guides = { catalog: 1, seen: {}, skipAll: false }
  await seed(page, {
    [saveKey]: { intro, guides, achievements },
    tens_saves_meta: { activeSlotId: '0', supporterUnlocked: true },
    tens_slot_1_state: { intro, guides, achievements },
  })

  await foundryGuide(page).getByRole('button', { name: 'Skip all guides' }).click()
  await openGuideSettings(page)
  await expect(page.getByRole('button', { name: 'Skip all guides' })).toHaveAttribute('aria-pressed', 'true')
  const replay = page.getByRole('button', { name: 'Replay Byte Foundry guide' })
  await replay.click()
  await foundryGuide(page).getByRole('button', { name: 'Skip', exact: true }).click()
  await expect(replay).toBeFocused()

  await openToolsView(page, 'Manual')
  await page.getByRole('button', { name: 'Byte Foundry topic' }).click()
  await replay.click()
  await foundryGuide(page).getByRole('button', { name: 'Skip', exact: true }).click()

  await openSettings(page)
  await page.getByRole('button', { name: 'Save slots settings' }).click()
  await page.getByRole('button', { name: 'switch to Save 2' }).click()
  await openFoundry(page)
  await expect(foundryGuide(page)).toBeVisible()
  await foundryGuide(page).getByRole('button', { name: 'Skip', exact: true }).click()

  await openGuideSettings(page)
  await expect(page.getByRole('button', { name: 'Skip all guides' })).toHaveAttribute('aria-pressed', 'false')
  await page.getByRole('button', { name: 'Reset guides' }).click()
  await openFoundry(page)
  await expect(foundryGuide(page)).toBeVisible()
})

test('a pending guide waits for the Sleep mode notice', async ({ page }) => {
  await seed(page, {
    [saveKey]: { intro: { byteCreated: true }, achievements: { earned: { itCompiles: true } }, guides: { catalog: 1, seen: {} } },
    tens_last_save_timestamp: Date.now() - 11 * 60 * 1000,
  })
  const notice = page.getByRole('status', { name: 'offline progress notice' })
  await expect(notice).toBeVisible()
  await expect(foundryGuide(page)).toHaveCount(0)
  await notice.getByRole('button', { name: 'Dismiss offline progress notice' }).click()
  await expect(foundryGuide(page)).toBeVisible()
})

test('replay works from Settings when a different page owns the Sleep mode notice', async ({ page }) => {
  const intro = { byteCreated: true }
  const achievements = { earned: { itCompiles: true } }
  const guides = { catalog: 1, seen: { byteFoundry: '0.47.0' }, skipAll: true }
  await seed(page, {
    [saveKey]: { intro, achievements, guides },
    tens_saves_meta: { activeSlotId: '0', supporterUnlocked: true },
    tens_slot_1_state: { intro, achievements, guides },
    tens_slot_1_timestamp: Date.now() - 11 * 60 * 1000,
  })
  await openSettings(page)
  await page.getByRole('button', { name: 'Save slots settings' }).click()
  await page.getByRole('button', { name: 'switch to Save 2' }).click()
  await expect(page.getByRole('status', { name: 'offline progress notice' })).toHaveCount(0)

  await page.getByRole('button', { name: 'Guides settings' }).click()
  await page.getByRole('button', { name: 'Replay Byte Foundry guide' }).click()
  await expect(foundryGuide(page)).toBeVisible()
})

test('existing saves back-fill mechanics already reached before guides shipped', async ({ page }) => {
  await seed(page, {
    [saveKey]: { intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 }, guides: { seen: {} } },
  })
  await expect(page.getByRole('heading', { name: 'Byte Factory' })).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await openFoundry(page)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await openGuideSettings(page)
  await expect(page.getByRole('button', { name: 'Replay Byte Foundry guide' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Replay Reboot & Kernels guide' })).toHaveCount(0)
})

test('Dev Mode previews any guide without consuming its seen state', async ({ page }) => {
  await page.goto('')
  await openToolsView(page, 'Dev Mode')
  await page.getByRole('button', { name: 'dev mode', exact: true }).click()
  await page.getByRole('combobox', { name: 'Guide to preview' }).selectOption('reboot')
  await page.getByRole('button', { name: 'Preview guide' }).click()
  const guide = page.getByRole('dialog', { name: 'Reboot & Kernels' })
  await expect(guide).toBeVisible()
  await guide.getByRole('button', { name: 'Got it' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('tens_dev_state'))?.guides?.seen?.reboot)).toBeUndefined()
})
