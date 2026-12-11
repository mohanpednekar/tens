import { expect, test } from '@playwright/test'

const saveKey = 'tens_game_state'
const foundryGuide = page => page.getByRole('dialog', { name: 'Byte Foundry', exact: true })
const openToolsView = async (page, view) => {
  const tools = page.getByRole('button', { name: 'open tools' })
  const active = page.getByRole('heading', { level: 1, name: view, exact: true })
  for (let i = 0; i < 3 && !await active.isVisible(); i++) await tools.click()
  await expect(active).toBeVisible()
}
const openSettings = page => openToolsView(page, 'Settings')
const openFoundry = page => page.getByRole('button', { name: 'open data' }).click()
const acknowledgeFoundry = async page => {
  await foundryGuide(page).getByRole('button', { name: 'Next' }).click()
  const guide = page.getByRole('dialog', { name: 'Upgrade the Data Stream' })
  await expect(guide.getByText(/upgrade draws bits from the Data Stream/i)).toBeVisible()
  await guide.getByRole('button', { name: 'Got it' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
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

test('the first Ping reveals one bit before the full-screen story, which resumes without repeating', async ({ page }) => {
  await page.goto('')
  const ping = page.getByRole('button', { name: 'ping to generate a bit' })
  await expect(page.getByRole('button')).toHaveCount(1)
  await expect(page.getByRole('region', { name: 'Current mission' })).toHaveCount(0)
  await expect(ping).toBeVisible()
  await expect(page.getByRole('navigation')).toHaveCount(0)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await ping.click()
  await expect(page.getByText('0 → 1 bit')).toBeVisible()
  await expect(ping).toHaveAttribute('aria-disabled', 'true')
  await ping.evaluate(button => button.click())
  await expect(page.getByText('Now you’re qualified to play')).toBeVisible()
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.achievements?.counters?.pings, saveKey)).toBe(1)
  const opening = page.getByRole('dialog', { name: 'An answer' })
  await expect(opening).toHaveAttribute('data-guide-presentation', 'full')
  const bounds = await opening.boundingBox()
  await expect(opening.getByText('The Last Bit', { exact: true })).toBeVisible()
  await expect(opening.getByText('Scene 1 of 2')).toBeVisible()
  expect(bounds).toMatchObject({ x: 0, y: 0, width: 430, height: 932 })
  await page.keyboard.press('Escape')
  await expect(opening).toBeVisible()
  await opening.getByRole('button', { name: 'Next' }).click()
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.guides?.openingScene, saveKey)).toBe(1)
  await page.reload()
  const nextScene = page.getByRole('dialog', { name: 'The workbench' })
  await expect(nextScene.getByRole('heading')).toBeFocused()
  await page.getByRole('button', { name: 'Take the shift' }).click()
  await expect(ping).toBeVisible()
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.guides?.seen?.lastBit, saveKey)).toBeTruthy()
  expect(await page.evaluate(key => JSON.parse(localStorage.getItem(key))?.achievements?.counters?.pings ?? 0, saveKey)).toBe(1)
  await page.reload()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await ping.click()
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.achievements?.counters?.pings, saveKey)).toBe(2)
  for (let i = 2; i < 8; i++) await ping.click()
  await page.getByRole('button', { name: 'compile 8 bits into a Byte' }).click()
  await expect(page.locator('[data-manual-feedback="compile"]')).toHaveAttribute('data-first-manual-feedback', 'true')
  const finale = page.getByRole('dialog', { name: 'Company at last' })
  await expect(finale).toBeVisible()
  await expect(finale.getByText('Final scene')).toBeVisible()
  await finale.getByRole('button', { name: 'Continue' }).click()
  const upgrades = page.getByRole('dialog', { name: 'Upgrade the Data Stream' })
  await expect(upgrades.getByText(/no up-front payment/)).toBeVisible()
  await upgrades.getByRole('button', { name: 'Got it' }).click()
  const mission = page.getByRole('region', { name: 'Current mission' })
  const bitrateTip = mission.getByText('Upgrade Bitrate to finish Capacity upgrades faster.')
  await expect(mission).toContainText('Grow the Data Stream to 2 B')
  await expect(bitrateTip).toHaveCount(0)
  await expect(mission.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '1 / 2 B capacity')
  await page.getByRole('button', { name: 'upgrade data stream capacity' }).click()
  await expect(mission).toContainText('Capacity upgrade running')
  await expect(mission.getByRole('progressbar')).toHaveAttribute('aria-valuetext', /bits invested/)
  await expect(mission).toContainText('Grow the Data Stream to 4 B', { timeout: 15000 })
  await page.reload()
  await expect(mission).toContainText('Grow the Data Stream to 4 B')
  await expect(bitrateTip).toBeVisible()
  const upgradeBitrate = page.getByRole('button', { name: 'upgrade data stream bitrate' })
  await expect(upgradeBitrate).toBeEnabled()
  await upgradeBitrate.click()
  await expect(mission).toContainText('Finish the Bitrate upgrade')
  await expect(bitrateTip).toHaveCount(0)
  await expect(finale).toHaveCount(0)
})

test('Compile requires acknowledging every guide step and Escape cannot dismiss it', async ({ page }) => {
  await seed(page, { [saveKey]: { intro: { byteCreated: false } } })
  const ping = page.getByRole('button', { name: 'ping to generate a bit' })
  const compile = page.getByRole('button', { name: 'compile 8 bits into a Byte' })
  for (let i = 0; i < 8; i += 1) await ping.click()
  await expect(foundryGuide(page)).toHaveCount(0)

  await compile.click()
  await expect(page.locator('[data-manual-feedback="compile"]')).toHaveAttribute('data-first-manual-feedback', 'true')
  const guide = foundryGuide(page)
  await expect(page.getByRole('status', { name: 'achievement notifications' })).toContainText('It compiles, ship it')
  await expect(guide).toHaveCount(0)
  await expect(guide).toBeVisible({ timeout: 12000 })
  await expect(guide).toHaveAttribute('data-guide-presentation', 'full')
  await expect(guide.getByRole('heading')).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(guide.getByRole('button', { name: 'Next' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(guide.getByRole('button', { name: 'Next' })).toBeFocused()
  await expect(guide.getByRole('button')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(guide).toBeVisible()
  await page.mouse.click(8, 8)
  await expect(guide).toBeVisible()
  await page.evaluate(() => {
    const toast = document.createElement('div')
    toast.dataset.achievementToast = ''
    toast.id = 'test-guide-toast'
    document.body.append(toast)
  })
  await expect(guide).toBeVisible()
  await page.evaluate(() => document.getElementById('test-guide-toast').remove())
  await acknowledgeFoundry(page)

  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.guides?.seen?.byteFoundry, saveKey)).toBeTruthy()
  await page.reload()
  await expect(page.getByRole('button', { name: 'ping to generate a bit' })).toBeVisible()
  await expect(foundryGuide(page)).toHaveCount(0)
})

test('each save acknowledges a guide once, with no replay or skip controls', async ({ page }) => {
  const intro = { byteCreated: true }
  const achievements = { earned: { itCompiles: true } }
  const guides = { catalog: 1, seen: {}, skipAll: true }
  await seed(page, {
    [saveKey]: { intro, guides, achievements },
    tens_saves_meta: { activeSlotId: '0', supporterUnlocked: true },
    tens_slot_1_state: { intro, guides, achievements },
  })

  await acknowledgeFoundry(page)
  await openSettings(page)
  await expect(page.getByRole('button', { name: 'Guides settings' })).toHaveCount(0)
  await openToolsView(page, 'Manual')
  await page.getByRole('button', { name: 'Byte Foundry topic' }).click()
  await page.getByRole('button', { name: 'The loop subtopic' }).click()
  await expect(page.getByText(/Compile spends 8 collected bits immediately/)).toBeVisible()
  await expect(page.getByRole('button', { name: /Replay.*guide/i })).toHaveCount(0)

  await openSettings(page)
  await page.getByRole('button', { name: 'Game slots settings' }).click()
  await page.getByRole('button', { name: 'switch to Game 2' }).click()
  await openFoundry(page)
  await expect(foundryGuide(page)).toBeVisible()
  await acknowledgeFoundry(page)

  await openSettings(page)
  await page.getByRole('button', { name: 'Game slots settings' }).click()
  await page.getByRole('button', { name: 'switch to Game 1' }).click()
  await openFoundry(page)
  await expect(foundryGuide(page)).toHaveCount(0)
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

test('existing saves back-fill mechanics already reached before guides shipped', async ({ page }) => {
  await seed(page, {
    [saveKey]: { intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 }, guides: { seen: {} } },
  })
  await expect(page.getByRole('heading', { name: 'Byte Factory' })).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await openFoundry(page)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await openSettings(page)
  await expect(page.getByRole('button', { name: 'Guides settings' })).toHaveCount(0)
})

test('Dev Mode previews any guide without consuming its seen state', async ({ page }) => {
  await seed(page, { [saveKey]: { intro: { byteCreated: false } } })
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

test('the Factory handoff explains the Data Stream while a smaller guide remains a sheet', async ({ page }) => {
  await seed(page, { [saveKey]: {
    intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
    guides: { catalog: 2, seen: { storage: '0.45.0', byteFoundry: '0.47.0' } },
    achievements: { earned: { kibiNotKilo: true } },
  } })
  const factory = page.getByRole('dialog', { name: 'Foundry feeds the Factory' })
  await expect(factory).toHaveAttribute('data-guide-presentation', 'full', { timeout: 12000 })
  const chain = factory.getByRole('region', { name: 'How data becomes Factory production' })
  await expect(chain.getByRole('heading')).toHaveText(['Byte Foundry', '8,000 bits → 1 KB unit', 'Byte Factory'])
  await expect(chain.getByText('Automatic transfer')).toBeVisible()
  await expect(chain.getByText(/Tap Buy to spend that balance immediately/)).toBeVisible()
  await expect(factory.getByText('1 KiB unlocks the Factory.')).toBeVisible()
  await expect(factory.getByRole('button')).toHaveCount(1)
  await factory.getByRole('button', { name: 'Open Byte Factory', exact: true }).click()
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.guides?.seen?.factory, saveKey)).toBeTruthy()
  await expect(page.getByRole('dialog', { name: 'Scale Up', exact: true })).toHaveAttribute('data-guide-presentation', 'sheet', { timeout: 15000 })
})


test('Factory is offered in the Foundry at the capacity unlock and its action opens the Factory', async ({ page }) => {
  await page.clock.install()
  await seed(page, { [saveKey]: {
    intro: { byteCreated: true, mainGameUnlocked: false, capacity: 4096, bits: 4096 },
    guides: { catalog: 2, seen: { byteFoundry: '0.47.0', storage: '0.45.0', scaleUp: '0.41.0' } },
    achievements: { earned: { kibiNotKilo: true, itCompiles: true, bitrateGain1: true, bitrateGain2: true, bitrateGain3: true } },
  } })
  await expect(page.getByRole('dialog', { name: 'Foundry feeds the Factory' })).toHaveCount(0)
  await openFoundry(page)
  await page.getByRole('button', { name: 'upgrade data stream capacity', exact: true }).click()
  const ping = page.getByRole('button', { name: 'ping to generate a bit' })
  await expect(ping).toHaveText('👆 Ping')
  await page.clock.runFor(60_000)
  const reveal = page.getByRole('dialog', { name: 'Foundry feeds the Factory' })
  await expect(reveal).toBeVisible({ timeout: 25000 })
  await reveal.getByRole('button', { name: 'Open Byte Factory' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Byte Factory' })).toBeVisible()
  const mission = page.getByRole('region', { name: 'Current mission' })
  await expect(mission).toContainText('Complete the next KB level')
  await expect(mission).toContainText('0 / 3 KB levels')
  await expect(mission).not.toContainText(/googol/i)
  await openFoundry(page)
  const purpose = page.getByText('Disks fill with Foundry data and automatically complete matching Factory levels. Then they refill.')
  await expect(purpose).toBeVisible()
  await expect(page.getByRole('button', { name: 'provision disk', exact: true })).toBeVisible()
})
