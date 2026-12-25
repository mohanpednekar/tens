import { expect, test, openSystemsPage } from './player-test.js'

const saveKey = 'tens_game_state'
const factoryGuide = page => page.getByRole('dialog', { name: 'Foundry feeds the Factory', exact: true })
const openToolsView = async (page, view) => {
  const tools = page.getByRole('button', { name: `open ${view.toLowerCase()}` })
  const active = page.getByRole('heading', { level: 1, name: view, exact: true })
  for (let i = 0; i < 3 && !await active.isVisible(); i++) await tools.click()
  await expect(active).toBeVisible()
}
const openSettings = page => openToolsView(page, 'Settings')
const openFoundry = page => openSystemsPage(page, 'Byte Foundry', 'open byte foundry')
const seed = async (page, entries) => {
  await page.addInitScript(values => {
    if (sessionStorage.getItem('tens_guide_test_seeded')) return
    for (const [key, value] of Object.entries(values)) localStorage.setItem(key, JSON.stringify(value))
    sessionStorage.setItem('tens_guide_test_seeded', 'yes')
  }, entries)
  await page.goto('')
}

test.use({ viewport: { width: 430, height: 932 } })

test('one Prologue precedes Ping, then missions teach Compile with both toasts visible', async ({ page }) => {
  await page.clock.install()
  await page.goto('')
  const prelude = page.getByRole('dialog', { name: 'One bit left' })
  const ping = page.getByRole('button', { name: 'ping to generate a bit' })
  await expect(prelude).toBeVisible()
  await expect(prelude.getByText('The Last Bit', { exact: true })).toBeVisible()
  await expect(prelude.getByRole('button')).toHaveCount(1)
  await expect(prelude.getByText(/Scene [0-9]/)).toHaveCount(0)
  await expect(ping).toHaveCount(0)
  await prelude.getByRole('button', { name: 'Start', exact: true }).click()
  await expect(ping).toBeFocused()
  await expect(page.getByRole('button')).toHaveCount(1)
  await page.reload()
  await expect(prelude).toHaveCount(0)
  await expect(ping).toBeVisible()
  await ping.click()
  await expect(page.getByText('0 → 1 bit')).toBeVisible()
  await expect(page.getByText('Now fill it.')).toBeVisible()
  await expect(ping).toHaveAttribute('aria-disabled', 'true')
  // e2e:allow-synthetic Negative control: the visible, busy Ping must ignore a scripted activation.
  await ping.evaluate(button => button.click())
  const mission = page.getByRole('region', { name: 'Current mission' })
  await expect(mission).toContainText('Collect 8 bits')
  await expect(ping).toBeFocused()
  await expect(page.getByText('Byte Generator unlocked.')).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.achievements?.counters?.pings, saveKey)).toBe(1)
  for (let i = 1; i < 8; i++) await ping.click()
  await expect(mission).toContainText('Compile your first Byte')
  await expect(mission).toContainText('makes bits for you')
  await page.getByRole('button', { name: 'compile 8 bits into a Byte' }).click()
  await expect(ping).toHaveCount(0)
  await expect(page.locator('[data-manual-feedback="compile"]')).toHaveAttribute('data-first-manual-feedback', 'true')
  await expect(mission).toContainText('Grow the Data Stream to 10 B')
  await expect(page.getByRole('status', { name: 'achievement notifications' })).toContainText('It compiles, ship it')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(mission.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '0 / 3 steps to 1 KB')
  await page.getByRole('button', { name: 'upgrade data stream capacity' }).click()
  await expect(mission).toContainText('Capacity upgrade running')
  await expect(mission.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '0 / 3 steps to 1 KB')
  // Advance the ordinary production timer without relying on the test runner's wall-clock load.
  await page.clock.runFor(25000)
  await expect(mission).toContainText('Grow the Data Stream to 100 B')
  await expect(mission.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '1 / 3 steps to 1 KB')
  await page.reload()
  await expect(mission).toContainText('Grow the Data Stream to 100 B')
  const bitrateTip = mission.getByText('Upgrade Bitrate makes bits arrive faster.')
  await expect(bitrateTip).toBeVisible()
  await page.getByRole('button', { name: 'upgrade data stream bitrate' }).click()
  await expect(mission).toContainText('Finish the Bitrate upgrade')
  await expect(bitrateTip).toHaveCount(0)
  await expect(mission.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '1 / 3 steps to 1 KB')
})

test('existing partial story progress goes straight to its current Foundry mission', async ({ page }) => {
  await seed(page, { [saveKey]: { intro: { bits: 4 }, guides: { catalog: 2, seen: {}, openingVersion: 2, openingScene: 1 } } })
  await expect(page.getByRole('region', { name: 'Current mission' }).getByRole('progressbar')).toHaveAttribute('aria-valuetext', '4 / 8 bits')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('the first Factory guide waits for Sleep progress and gates Factory controls until read', async ({ page }) => {
  await seed(page, {
    [saveKey]: {
      intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
      guides: { catalog: 2, seen: { scaleUp: '0.56.0', accelerate: '0.57.0' } },
      achievements: { earned: { itCompiles: true, kibiNotKilo: true, bitrateGain1: true, bitrateGain2: true, bitrateGain3: true } },
    },
    tens_last_save_timestamp: Date.now() - 11 * 60 * 1000,
  })
  const notice = page.getByRole('dialog', { name: 'offline progress notice' })
  const guide = factoryGuide(page)
  await expect(notice).toBeVisible()
  await expect(guide).toHaveCount(0)
  await expect(page.getByText('Intro first, then you can get started.')).toBeVisible()
  await expect(page.getByRole('region', { name: 'Current mission' })).toHaveCount(0)
  const kiloToast = page.getByRole('button', { name: 'Dismiss Kilo-what?' })
  await expect(kiloToast).toHaveCount(0)
  await notice.getByRole('button', { name: 'Continue: dismiss offline progress notice' }).click()
  await expect(guide).toBeVisible()
  await expect(kiloToast).toHaveCount(0)
  await expect(page.getByRole('region', { name: 'Current mission' })).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(guide).toBeVisible()
  await guide.getByRole('button', { name: 'Open Byte Factory' }).click()
  await expect(page.getByRole('region', { name: 'Current mission' })).toBeVisible()
  await expect(kiloToast).toBeVisible()
  await page.reload()
  await expect(guide).toHaveCount(0)
  await expect(page.getByRole('region', { name: 'Current mission' })).toBeVisible()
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
  await seed(page, { [saveKey]: { intro: { byteCreated: false, bits: 1 } } })
  await openToolsView(page, 'Dev Mode')
  await page.getByRole('button', { name: 'dev mode', exact: true }).click()
  await page.getByRole('combobox', { name: 'Guide to preview' }).selectOption('reboot')
  await page.getByRole('button', { name: 'Preview guide' }).click()
  const guide = page.getByRole('dialog', { name: 'Reboot & Kernels' })
  await expect(guide).toBeVisible()
  await expect(guide.locator('[data-mechanic-visual]')).toContainText('Kernels')
  await expect(guide).toHaveAccessibleDescription(/A Reboot awards Kernels/)
  await guide.getByRole('button', { name: 'Replay mechanic animation' }).click()
  await expect(guide).toBeVisible()
  await guide.getByRole('button', { name: 'Got it' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('tens_dev_state'))?.guides?.seen?.reboot)).toBeUndefined()
})

test('the Factory handoff shows the disk transfer while a smaller guide remains a sheet', async ({ page }) => {
  await seed(page, { [saveKey]: {
    intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
    guides: { catalog: 2, seen: { storage: '0.45.0', byteFoundry: '0.47.0', accelerate: '0.43.0' } },
    achievements: { earned: { kibiNotKilo: true } },
    resources: { base: 1000000 },
    purchaseLevels: { tier01: 2 },
    purchaseLevelProgress: { tier01: 7 },
  } })
  const factory = page.getByRole('dialog', { name: 'Foundry feeds the Factory' })
  await expect(factory).toHaveAttribute('data-guide-presentation', 'sheet', { timeout: 12000 })
  const bounds = await factory.boundingBox()
  expect(bounds.height).toBeLessThan(page.viewportSize().height * 0.7)
  await expect(page.locator('[aria-label="Data Stream"]').first()).toBeVisible()
  await expect(factory.getByText(/Your disk unlocked the Factory/)).toBeVisible()
  const flow = factory.getByRole('figure', { name: 'First disk → Byte Factory' })
  const disk = flow.locator('[data-funding-route=disk]')
  await expect(disk).toContainText('Full disks can build Factory levels automatically.')
  await expect(flow.locator('[data-funding-route=cache]')).toHaveCount(0)
  const diskPacket = disk.locator('[data-funding-track]')
  // Sample the visible disk packet before, during and after handoff.
  const frames = await disk.evaluate(el => {
    const animations = el.getAnimations({ subtree: true })
    return [0, 499, 501, 1232].map(time => {
      animations.forEach(animation => { animation.pause(); animation.currentTime = time })
      const amount = side => new DOMMatrix(getComputedStyle(el.querySelector(`[data-funding-${side}]`), '::before').transform).a
      const moving = getComputedStyle(el.querySelector('[data-funding-track]'), '::after').opacity === '1'
      return [amount('source'), moving, amount('destination')]
    })
  })
  expect(frames).toEqual([[1, false, 0], [1, false, 0], [0, true, 0], [0, false, 1]])
  const priorPacket = await diskPacket.elementHandle()
  await flow.getByRole('button', { name: 'Replay Factory funding animation' }).click()
  expect(await priorPacket.evaluate(el => el.isConnected)).toBe(false)
  await expect(flow.getByRole('button', { name: 'Replay Factory funding animation' })).toBeFocused()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(flow).toBeVisible()
  await expect(flow.getByRole('button', { name: 'Replay Factory funding animation' })).toHaveCount(0)
  expect(await diskPacket.evaluate(el => getComputedStyle(el, '::after').animationName)).toBe('none')
  await expect(factory.getByRole('button', { name: /^Buy 1 KB unit · / })).toBeEnabled()
  await factory.getByRole('button', { name: 'Open Byte Factory', exact: true }).click()
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.guides?.seen?.factory, saveKey)).toBeTruthy()
  await expect(page.getByLabel('scale up panel', { exact: true })).toHaveCount(0)
  await expect(page.getByRole('dialog', { name: 'Scale Up', exact: true })).toHaveCount(0)
  await page.getByRole('region', { name: 'Kilobytes layer' }).getByRole('button', { name: /^Buy / }).click()
  const scaleUp = page.getByRole('dialog', { name: 'Scale Up', exact: true })
  await expect(scaleUp).toHaveAttribute('data-guide-presentation', 'sheet', { timeout: 15000 })
  const visual = scaleUp.locator('[data-mechanic-visual]')
  await expect(visual).toContainText('Factory restarts')
  await expect(visual).toContainText('Next tier, if available')
  await expect(visual.getByRole('button', { name: 'Replay mechanic animation' })).toHaveCount(0)
  const acknowledge = scaleUp.getByRole('button', { name: 'Got it' })
  await scaleUp.getByRole('heading').press('Shift+Tab')
  await expect(acknowledge).toBeFocused()
  await acknowledge.press('Tab')
  await expect(acknowledge).toBeFocused()
  await acknowledge.click()
  await expect(page.getByRole('button', { name: /^Scale Up \(requires 3 completed Kilobytes levels/ })).toBeDisabled()
})


test('the Storage Manual shows both funding paths at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 668 })
  await seed(page, { [saveKey]: {
    intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
    guides: { catalog: 2, seen: { factory: '0.41.0', storage: '0.45.0', byteFoundry: '0.47.0', scaleUp: '0.41.0' } },
    achievements: { earned: { kibiNotKilo: true } },
  } })
  await openToolsView(page, 'Manual')
  await page.getByRole('button', { name: 'Storage topic', exact: true }).click()
  await page.getByRole('button', { name: 'Cache and automatic pulling subtopic', exact: true }).click()
  const flow = page.getByRole('figure', { name: 'Storage → Factory' })
  await expect(flow).toBeVisible()
  await expect(flow.getByText('💾 Disk', { exact: true })).toBeVisible()
  await expect(flow.getByText('Level 1 units', { exact: false })).toBeVisible()
  const cacheFrames = await flow.locator('[data-funding-route=cache]').evaluate(el => {
    const animations = el.getAnimations({ subtree: true })
    animations.forEach(animation => animation.pause())
    const shot = time => {
      animations.forEach(animation => { animation.currentTime = time })
      const amount = side => new DOMMatrix(getComputedStyle(el.querySelector(`[data-funding-${side}]`), '::before').transform).a
      const moving = getComputedStyle(el.querySelector('[data-funding-track]'), '::after').opacity === '1'
      return [amount('source'), moving, amount('destination')]
    }
    return [[3050, 3480], [3620, 4050], [4190, 4620]].flatMap(([leave, arrive]) =>
      [shot(leave - 1), shot(leave + 1), shot(arrive - 1), shot(arrive + 2)])
  })
  expect(cacheFrames).toEqual([
    [0.75, false, 0], [0.57, true, 0], [0.57, true, 0], [0.57, false, 0.18],
    [0.57, false, 0.18], [0.4, true, 0.18], [0.4, true, 0.18], [0.4, false, 0.35],
    [0.4, false, 0.35], [0.23, true, 0.35], [0.23, true, 0.35], [0.23, false, 0.52],
  ])

  expect(await flow.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('Storage and its guide open at 1 KiB before Factory', async ({ page }) => {
  test.setTimeout(60_000)
  await page.addInitScript(() => localStorage.setItem('tens_whats_new_seen', '999.0.0'))
  await page.clock.install()
  await seed(page, { [saveKey]: {
    intro: { byteCreated: true, mainGameUnlocked: false, capacity: 800, speedCapacity: 800, bits: 800 },
    guides: { catalog: 2, seen: { byteFoundry: '0.47.0', dataLakes: '0.36.0' } },
    achievements: { earned: { itCompiles: true, bitrateGain1: true, bitrateGain2: true, bitrateGain3: true } },
  } })
  await expect(page.getByRole('dialog', { name: 'Foundry feeds the Factory' })).toHaveCount(0)
  await openFoundry(page)
  const pool = page.locator('[data-foundry-pool="1"]')
  await expect(pool).toHaveCount(0)
  const foundryMission = page.getByRole('region', { name: 'Current mission' })
  await expect(foundryMission.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '2 / 3 steps to 1 KB')
  await page.getByRole('button', { name: 'upgrade data stream capacity', exact: true }).click()
  const ping = page.getByRole('button', { name: 'ping to generate a bit' })
  await expect(ping).toHaveCount(0)
  await page.clock.runFor(60_000)
  await expect(pool).toBeVisible()
  await expect(foundryMission.getByText('Add your first disk', { exact: true })).toBeVisible()
  await expect(factoryGuide(page)).toHaveCount(0)
  await expect(page.getByRole('dialog', { name: 'Data Lakes', exact: true })).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1, name: 'Byte Factory' })).toHaveCount(0)
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key)).achievements.earned.kibiNotKilo, saveKey)).toBe(true)

  const storageGuide = page.getByRole('dialog', { name: 'Storage & Disks', exact: true })
  await expect(storageGuide.getByText('First disk', { exact: true })).toBeVisible()
  await storageGuide.getByRole('button', { name: 'Next', exact: true }).click()
  await page.getByRole('dialog', { name: 'Move data sooner', exact: true }).getByRole('button', { name: 'Got it', exact: true }).click()
  await expect(page.getByRole('button', { name: 'install first disk', exact: true })).toBeVisible()
})

test('a completed first disk reveals Factory and its funding story', async ({ page }) => {
  test.setTimeout(60_000)
  await page.clock.install()
  // A first-time player who let Staging and its read cache fill before provisioning.
  await seed(page, { [saveKey]: {
    intro: {
      byteCreated: true, mainGameUnlocked: false, capacity: 8192, bits: 8192, speedCapacity: 8192,
      poolBuffers: { 1: 8000 }, diskCache: { 8000: 8000 },
    },
    guides: { catalog: 2, seen: { byteFoundry: '0.47.0', storage: '0.45.0', dataLakes: '0.36.0' } },
    achievements: { earned: { kibiNotKilo: true, itCompiles: true, bitrateGain1: true, bitrateGain2: true, bitrateGain3: true } },
  } })
  await openFoundry(page)
  await expect(factoryGuide(page)).toHaveCount(0)
  const provision = page.getByRole('button', { name: 'install first disk', exact: true })
  await expect(provision).toBeVisible()
  await provision.click()
  await expect(factoryGuide(page)).toHaveCount(0)
  await page.clock.runFor(45_000)

  const introAction = factoryGuide(page).getByRole('button', { name: 'Open Byte Factory', exact: true })
  await expect(introAction).toBeVisible()
  await introAction.click()
  await expect(page.getByRole('heading', { level: 1, name: 'Byte Factory' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'ping to generate a bit' })).toHaveCount(0)
})

test('Factory handoff buys exactly one unit, then opens the live Factory', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await seed(page, { [saveKey]: {
    intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
    guides: { catalog: 2, seen: { storage: '0.45.0', byteFoundry: '0.47.0', accelerate: '0.43.0' } },
    achievements: { earned: { kibiNotKilo: true, itCompiles: true } },
    resources: { base: 800000 },
  } })
  const guide = factoryGuide(page)
  const buy = guide.getByRole('button', { name: /^Buy 1 KB unit · / })
  await expect(buy).toBeInViewport()
  await expect(buy).toBeEnabled()
  await expect(guide.getByRole('button', { name: 'Open Byte Factory' })).toBeInViewport()
  await buy.click()
  await expect(guide).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1, name: 'Byte Factory' })).toBeVisible()
  const kb = page.getByRole('region', { name: 'Kilobytes layer' })
  await expect(kb.getByTitle('Owned', { exact: true })).toHaveText('Owned: 1')
  await page.reload()
  await expect(guide).toHaveCount(0)
  await expect(kb.getByTitle('Owned', { exact: true })).toHaveText('Owned: 1')
})

test('Factory handoff can be opened without buying when funds are short', async ({ page }) => {
  await seed(page, { [saveKey]: {
    intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
    guides: { catalog: 2, seen: { storage: '0.45.0', byteFoundry: '0.47.0' } },
    achievements: { earned: { kibiNotKilo: true, itCompiles: true } },
  } })
  const guide = factoryGuide(page)
  await expect(guide.getByRole('button', { name: /^Buy 1 KB unit · / })).toBeDisabled()
  await guide.getByRole('button', { name: 'Open Byte Factory' }).click()
  await expect(guide).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1, name: 'Byte Factory' })).toBeVisible()
})

test('Reformat restores Ping until the Foundry recompiles the Byte', async ({ page }) => {
  await page.clock.install()
  await seed(page, { [saveKey]: {
    intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
    guides: { catalog: 2, seen: { byteFoundry: '0.47.0', storage: '0.45.0', factory: '0.41.0', dataLakes: '0.36.0', power: '0.51.0', boosts: '0.59.0' } },
    achievements: { earned: { helloWorld: true, itCompiles: true, kibiNotKilo: true } },
  } })
  await openFoundry(page)
  const ping = page.getByRole('button', { name: 'ping to generate a bit' })
  await expect(ping).toHaveCount(0)

  await openSettings(page)
  await page.getByRole('button', { name: /^Reset & erase.*settings$/ }).click()
  await page.getByRole('button', { name: 'Reformat Byte Foundry', exact: true }).click()
  await page.getByRole('dialog', { name: 'Reformat Byte Foundry?', exact: true }).getByRole('button', { name: 'Reformat', exact: true }).click()
  await openFoundry(page)
  await expect(ping).toBeEnabled()
  const balance = page.getByRole('progressbar', { name: 'data stream bit balance' })
  await expect(balance).toHaveAttribute('aria-valuenow', '0')
  await ping.click()
  await expect(balance).toHaveAttribute('aria-valuenow', '1')
  for (let i = 1; i < 8; i++) await ping.click()
  await page.clock.runFor(2000)
  await expect(ping).toHaveCount(0)
  await expect(page.getByRole('button', { name: /^data stream bitrate / })).toBeVisible()
})

test('Factory mission does not advance until the next tier is visible', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await seed(page, { [saveKey]: {
    intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
    guides: { catalog: 2, seen: { factory: '0.41.0', storage: '0.45.0', byteFoundry: '0.47.0', scaleUp: '0.41.0', accelerate: '0.41.0' } },
    resources: { base: 900000 },
    owned: { tier01: 20 },
    purchaseLevels: { tier01: 3 },
    achievements: { earned: { kibiNotKilo: true, itCompiles: true, firstScaleUp: true } },
  } })
  const mission = page.getByRole('region', { name: 'Current mission' })
  const meter = mission.getByRole('progressbar', { name: 'Factory tier roadmap' })
  const buyKB = page.getByRole('region', { name: 'Kilobytes layer' }).getByRole('button', { name: /^Buy / })
  await expect(meter).toHaveAttribute('aria-valuetext', '1 / 10 tiers open now')
  await buyKB.click()
  await expect(mission).toContainText('Scale Up restarts the Factory. Rebuild KB to open MB.')
  await expect(meter).toHaveAttribute('aria-valuetext', '1 / 10 tiers open now')
  await page.getByRole('button', { name: /^Scale Up \(requires 3 completed Kilobytes levels/ }).click()
  await page.getByRole('dialog', { name: 'Scale Up · KB?', exact: true }).getByRole('button', { name: 'Scale Up', exact: true }).click()
  await expect(mission.getByRole('heading', { name: 'Unlock the MB tier' })).toBeVisible()
  await expect(mission).toContainText('Rebuild 2 KB levels to open MB.')
  await expect(meter).toHaveAttribute('aria-valuetext', '1 / 10 tiers open now')
  await expect(page.getByRole('region', { name: 'Megabytes layer' })).toHaveCount(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('Accelerate first reveals at 1,000 B and is priced from the same balance', async ({ page }) => {
  await page.clock.install()
  await seed(page, { [saveKey]: {
    intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
    guides: { catalog: 2, seen: { factory: '0.41.0', storage: '0.45.0', byteFoundry: '0.47.0' } },
    resources: { base: 7999 },
    owned: { tier01: 1 },
    achievements: { earned: { kibiNotKilo: true, itCompiles: true } },
  } })
  const card = page.getByLabel('global accelerate panel', { exact: true })
  const guide = page.getByRole('dialog', { name: 'Accelerate', exact: true })
  await expect(card).toHaveCount(0)
  await expect(guide).toHaveCount(0)
  await page.clock.runFor(1600)
  const buy = card.getByRole('button', { name: 'Enable Accelerate for 1,000 B' })
  await expect(buy).toBeEnabled()
  await buy.click()
  await expect(card.getByRole('button', { name: /^Upgrade Accelerate for 1e4 B/ })).toBeDisabled()
})

test('the tenth MB reveal retires only its mission and survives reload', async ({ page }) => {
  await seed(page, { [saveKey]: {
    intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
    guides: {
      catalog: 2,
      seen: { factory: '0.41.0', storage: '0.45.0', byteFoundry: '0.47.0', scaleUp: '0.41.0', accelerate: '0.41.0' },
      missionUses: { 'unlock:tier02': 9 },
    },
    resources: { base: 900000 },
    owned: { tier01: 10 },
    purchaseLevels: { tier01: 2 },
    scaleUpTargetTierIndex: 1,
    scaleUpCount: 1,
    everUnlockedTierIds: { tier01: true, tier02: true },
    achievements: { earned: { kibiNotKilo: true, itCompiles: true, firstScaleUp: true } },
  } })
  const mission = page.getByRole('region', { name: 'Current mission' })
  const count = () => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.guides?.missionUses?.['unlock:tier02'], saveKey)
  await expect(mission.getByRole('heading', { name: 'Unlock the MB tier' })).toBeVisible()
  await expect.poll(count).toBe(9)
  await page.getByRole('region', { name: 'Kilobytes layer' }).getByRole('button', { name: /^Buy / }).click()
  await expect(page.getByRole('region', { name: 'Megabytes layer' })).toBeVisible()
  await expect(mission.getByRole('heading', { name: 'Unlock the GB tier' })).toBeVisible()
  await expect.poll(count).toBe(10)
  await page.reload()
  await expect(mission.getByRole('heading', { name: 'Unlock the GB tier' })).toBeVisible()
  await expect.poll(count).toBe(10)
})
