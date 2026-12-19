import { expect, test } from './player-test.js'
import { detectAchievements } from '../src/game/engine.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

// Exercise the screen and its Settings action separately from Apple's signed-device
// contract. The real browser never supplies an adult decision.
test.beforeEach(async ({ page }) => {
  await page.route('**/src/services/ageAccess.js*', route => route.fulfill({
    contentType: 'application/javascript',
    body: 'export const ageRangeAvailable = () => true; export const requestAdultAccess = async () => true;',
  }))
})

const seed = async (page, theme, extraEarned = {}) => {
  await page.addInitScript(({ theme, extraEarned }) => {
    localStorage.setItem('tens_theme_preference', theme)
    localStorage.setItem('tens_game_state', JSON.stringify({
      intro: { byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
      achievements: { earned: { kibiNotKilo: true, rtfm: true, ...extraEarned }, counters: { manualLinks: 1 } },
    }))
  }, { theme, extraEarned })
  await page.goto('')
}

const openDarkWeb = async page => {
  const tools = page.getByRole('button', { name: 'open tools', exact: true })
  const settings = page.getByRole('button', { name: 'open settings', exact: true })
  const share = page.getByRole('button', { name: 'Share age range', exact: true })
  for (let i = 0; i < 4 && !await share.isVisible(); i++) {
    if (await settings.isVisible()) await settings.click()
    else await tools.click()
    try { await share.waitFor({ timeout: 1000 }) } catch { /* Cycle to Settings. */ }
  }
  await share.click()
  const progress = page.getByRole('button', { name: 'open progress', exact: true })
  await progress.click()
  const darkWeb = page.getByRole('tab', { name: 'open darkweb' })
  if (await darkWeb.isVisible()) await darkWeb.click()
  else {
    for (let i = 0; i < 3; i++) await progress.click()
  }
  await expect(page.getByLabel('Dark web achievement group')).toBeVisible()
}

test('an ordinary web player cannot open Dark Web even after earning its reveal', async ({ page }) => {
  await page.unroute('**/src/services/ageAccess.js*')
  await page.setViewportSize({ width: 430, height: 932 })
  await seed(page, 'dark', { titleDeed: true, notFound: true, pandorasBox: true })
  const progress = page.getByRole('button', { name: 'open progress', exact: true })
  for (let i = 0; i < 3; i++) await progress.click()
  await expect(page.getByRole('tab', { name: 'open darkweb' })).toHaveCount(0)
  await expect(page.getByLabel('Dark web achievement group')).toHaveCount(0)
})

for (const theme of ['dark', 'light']) {
  test(`the violet reaches the unframed screen and nav at 320px in ${theme} mode`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 668 })
    await seed(page, theme)
    const body = page.locator('body')
    const baseline = await body.evaluate(el => getComputedStyle(el).backgroundColor)
    await openDarkWeb(page)
    const frame = page.locator('[data-dark-web-frame]')
    const pane = page.locator('section').filter({ has: frame }).first()
    await expect(pane).toHaveCSS('background-image', /linear-gradient/)
    await expect(body).toHaveCSS('background-color', 'rgb(36, 21, 57)')
    await expect(frame).toHaveCSS('border-left-style', 'dotted')
    const reward = page.getByLabel('RTFM reward earned')
    await expect(reward).toContainText('A bookmark for the page you won’t read')
    await expect(reward).toHaveCSS('white-space', 'normal')
    expect(await reward.evaluate(element => {
      const text = [...element.childNodes].find(node => node.nodeType === Node.TEXT_NODE)
      const range = document.createRange()
      range.selectNodeContents(text)
      return [...range.getClientRects()].length
    })).toBeGreaterThan(1)
    await expect(page.getByText('An onion that refuses to identify itself')).toHaveCount(0)
    await expect(page.getByRole('navigation', { name: 'main navigation' })).toHaveCSS('background-color', 'rgb(45, 30, 70)')
    expect((await pane.boundingBox()).width).toBe(320)
    expect((await frame.boundingBox()).x).toBeGreaterThan(0)
    await page.getByRole('button', { name: 'open progress', exact: true }).click()
    await expect(body).toHaveCSS('background-color', baseline)
    await expect(frame).toHaveCount(0)
  })
}

test('a normal companion keeps the normal theme on a foldable beside Dark web', async ({ page }) => {
  await page.setViewportSize({ width: 1133, height: 800 })
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1133, height: 800, deviceScaleFactor: 1, mobile: false,
    displayFeature: { orientation: 'vertical', offset: 566, maskLength: 0 }, devicePosture: { type: 'folded' },
  })
  await seed(page, 'light')
  const baseline = await page.locator('body').evaluate(el => getComputedStyle(el).backgroundColor)
  await openDarkWeb(page)
  await expect(page.locator('[data-pane="primary"]')).toHaveCSS('background-image', /linear-gradient/)
  await expect(page.locator('[data-pane="side"]')).toHaveCSS('background-color', baseline)
})

const openDisclosureGame = async (page, theme = 'dark') => {
  await page.setViewportSize({ width: 430, height: 932 })
  await page.addInitScript(({ snapshot, theme }) => {
    if (sessionStorage.getItem('title-disclosure-test')) return
    localStorage.setItem('tens_theme_preference', theme)
    localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
    sessionStorage.setItem('title-disclosure-test', 'yes')
  }, {
    theme,
    snapshot: {
      ...detectAchievements(SEEDS.s2()),
      guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) },
    },
  })
  await page.goto('')
}

const openingCounters = page => page.evaluate(() => {
  const { titleDescriptionOpened = 0, manualPlaceholderOpened = 0 } = JSON.parse(localStorage.getItem('tens_game_state')).achievements.counters
  return [titleDescriptionOpened, manualPlaceholderOpened]
})

const openManual = async page => {
  const tools = page.getByRole('button', { name: 'open tools', exact: true })
  const title = page.getByRole('heading', { name: 'Manual', exact: true, level: 1 })
  for (let i = 0; i < 3 && !await title.isVisible(); i++) await tools.click()
  await expect(title).toBeVisible()
}

test('a Factory description qualifies through keyboard activation; its badge and ordinary Manual navigation do not reveal a secret', async ({ page }) => {
  await openDisclosureGame(page)
  await page.getByRole('button', { name: 'open systems', exact: true }).click()
  const scaleUpTitle = page.getByLabel('scale up panel').locator('summary')
  const scaleUpHeading = scaleUpTitle.getByRole('heading', { name: 'Scale Up', exact: true })
  const badge = scaleUpTitle.getByText(/×/)
  await badge.scrollIntoViewIfNeeded()
  const { x, y, width, height } = await badge.boundingBox()
  await page.mouse.click(x + width / 2, y + height / 2)
  await expect(scaleUpTitle.locator('..')).not.toHaveAttribute('open')
  expect(await openingCounters(page)).toEqual([0, 0])

  await scaleUpTitle.focus()
  await page.keyboard.press('Space')
  await expect(scaleUpTitle.locator('..')).toHaveAttribute('open', '')
  const toasts = page.getByLabel('achievement notifications', { exact: true })
  await expect(toasts.getByText('Title Deed', { exact: true })).toHaveCount(1)
  await expect.poll(() => openingCounters(page)).toEqual([1, 0])
  await scaleUpHeading.click()
  await expect(scaleUpTitle.locator('..')).not.toHaveAttribute('open')
  await scaleUpHeading.click()
  await expect(scaleUpTitle.locator('..')).toHaveAttribute('open', '')

  await openManual(page)
  await page.getByRole('button', { name: 'Overview topic', exact: true }).click()
  expect(await openingCounters(page)).toEqual([1, 0])
  // Title Deed was verified immediately after opening; its toast may have timed out now.
  await expect(toasts.getByText('Lorem Ipsum', { exact: true })).toHaveCount(0)
})

test('opening an achievement series title qualifies, but its group heading does not', async ({ page }) => {
  await openDisclosureGame(page)
  await page.getByRole('button', { name: 'open progress', exact: true }).click()
  const group = page.getByRole('button', { name: /^First session.*group$/i })
  if (await group.getAttribute('aria-expanded') === 'true') await group.click()
  await group.click()
  expect(await openingCounters(page)).toEqual([0, 0])

  const series = page.getByRole('button', { name: /, Ping details$/ })
  await series.click()
  await expect(series).toHaveAttribute('aria-expanded', 'true')
  const toasts = page.getByLabel('achievement notifications', { exact: true })
  await expect(toasts.getByText('Title Deed', { exact: true })).toHaveCount(1)
  await expect.poll(() => openingCounters(page)).toEqual([1, 0])
})

test('the filler stays buried inside Manual Troubleshooting and still unlocks Lorem Ipsum only once', async ({ page }) => {
  await openDisclosureGame(page, 'light')
  await openManual(page)
  const topic = page.getByRole('button', { name: 'The space between buttons subtopic', exact: true })
  const overview = page.getByRole('button', { name: 'Overview topic', exact: true })
  const troubleshooting = page.getByRole('button', { name: 'Troubleshooting subtopic', exact: true })
  await expect(topic).toHaveCount(0)
  const search = page.getByRole('searchbox', { name: 'Search unlocked topics' })
  const emptyMessage = page.getByText('No unlocked topics match that search.')
  for (const query of ['lorem ipsum', 'space between']) {
    await search.fill(query)
    await expect(topic).toHaveCount(0)
    await expect(emptyMessage).toBeVisible()
  }
  await search.clear()
  await expect(overview).toHaveAttribute('aria-expanded', 'false')
  expect(await openingCounters(page)).toEqual([0, 0])
  await overview.click()
  await expect(topic).toHaveCount(0)
  await troubleshooting.click()
  await expect(topic).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByText(/^Lorem ipsum dolor/)).toHaveCount(0)
  await expect.poll(() => openingCounters(page)).toEqual([1, 0])

  await topic.click()
  await expect(topic).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByText(/^Lorem ipsum dolor/)).toBeVisible()
  const toasts = page.getByLabel('achievement notifications', { exact: true })
  await expect(toasts.getByText('Title Deed', { exact: true })).toHaveCount(1)
  await expect(toasts.getByText('Lorem Ipsum', { exact: true })).toHaveCount(1)
  await expect.poll(() => openingCounters(page)).toEqual([1, 1])

  await topic.click()
  await expect(topic).toHaveAttribute('aria-expanded', 'false')
  await topic.click()
  await expect(topic).toHaveAttribute('aria-expanded', 'true')
  await expect(toasts.getByText('Lorem Ipsum', { exact: true })).toHaveCount(1)
  await troubleshooting.click()
  await expect(topic).toHaveCount(0)
  await troubleshooting.click()
  await expect(topic).toHaveAttribute('aria-expanded', 'false')
  await page.reload()
  await openManual(page)
  await expect(topic).toHaveCount(0)
  expect(await openingCounters(page)).toEqual([1, 1])
  await expect(toasts.getByText('Title Deed', { exact: true })).toHaveCount(0)
  await expect(toasts.getByText('Lorem Ipsum', { exact: true })).toHaveCount(0)
  await openDarkWeb(page)
  await expect(page.getByText('Placeholder reward goes here')).toBeVisible()
  await expect(page.getByText('A deed to one square pixel')).toBeVisible()
})


test('downloading a real local backup earns Write that down! once and saves the pre-action snapshot', async ({ page }) => {
  await openDisclosureGame(page, 'light')
  const tools = page.getByRole('button', { name: 'open tools', exact: true })
  const settings = page.getByRole('button', { name: 'Back up progress settings', exact: true })
  for (let i = 0; i < 5 && !await settings.isVisible(); i++) { await tools.click(); await page.waitForTimeout(300) }
  await settings.click()
  const section = page.getByRole('region', { name: 'back up progress section' })
  const toasts = page.getByLabel('achievement notifications', { exact: true })
  const toast = toasts.getByText('Write that down!', { exact: true })
  await expect(toast).toHaveCount(0)

  const download = () => Promise.all([
    page.waitForEvent('download'),
    section.getByRole('button', { name: 'Download file', exact: true }).click(),
  ]).then(([file]) => file)
  const file = await download()
  expect(file.suggestedFilename()).toBe('tens-backup.json')
  const stream = await file.createReadStream()
  const chunks = []
  for await (const chunk of stream) chunks.push(chunk)
  const snapshot = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  expect(snapshot.achievements.earned.writeThatDown).toBeUndefined()
  await expect(toast).toHaveCount(1)
  await download()
  await expect(toast).toHaveCount(1)

  await page.reload()
  await expect.poll(() => page.evaluate(() => (
    JSON.parse(localStorage.getItem('tens_game_state')).achievements.counters.manualBackupMade
  ))).toBe(1)
  await expect(toast).toHaveCount(0)
  await openDarkWeb(page)
  await expect(page.getByText('A pen with unlimited undo')).toBeVisible()
})

test('Pandora’s Box stays hidden until the first intentional leak open', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await seed(page, 'dark', { titleDeed: true, notFound: true })
  await openDarkWeb(page)

  const panel = page.getByLabel('Dark web achievement group')
  const details = panel.getByRole('button', { name: 'RTFM details', exact: true })
  const notifications = page.getByLabel('achievement notifications', { exact: true })
  const toast = notifications.getByText('Pandora’s Box', { exact: true })
  await expect(panel.getByText('Pandora’s Box', { exact: true })).toHaveCount(0)
  await expect(toast).toHaveCount(0)

  await details.click()
  await expect(toast).toBeVisible()
  await expect(notifications.getByText('The FBI would like to know your location.')).toBeVisible()
  await details.click()
  await details.click()
  await expect(toast).toHaveCount(1)
  await expect.poll(() => page.evaluate(() => Boolean(
    JSON.parse(localStorage.getItem('tens_game_state')).achievements.earned.pandorasBox
  ))).toBe(true)
})

test('Tear One needs three distinct earned leak descriptions in a single visit', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await seed(page, 'dark', { titleDeed: true, notFound: true, pandorasBox: true })
  await openDarkWeb(page)

  const panel = page.getByLabel('Dark web achievement group')
  const progress = page.getByRole('button', { name: 'open progress', exact: true })
  const details = name => panel.getByRole('button', { name: name + ' details', exact: true })
  const notifications = page.getByLabel('achievement notifications', { exact: true })
  const reward = panel.getByText('One tissue, end-to-end encrypted.')
  await expect(panel.getByText('Tear One', { exact: true })).toHaveCount(0)
  await details('RTFM').click()
  await details('RTFM').click() // closing is not a peel
  await details('RTFM').click() // the same leak is not another peel
  await details('Title Deed').click()
  await expect(reward).toHaveCount(0)

  await progress.click() // Dark web → Achievements uses the same React page component.
  await expect(panel).toHaveCount(0)
  for (let i = 0; i < 4 && !await panel.isVisible(); i++) await progress.click()
  await expect(panel).toBeVisible()
  await details('404 Not Found').click()
  await expect(reward).toHaveCount(0) // the two opens from the previous visit are gone
  await details('Title Deed').click()
  await expect(reward).toHaveCount(0)
  await details('RTFM').focus()
  await page.keyboard.press('Enter')
  await expect(reward).toBeVisible()
  await expect(notifications.getByText('Tear One', { exact: true })).toHaveCount(1)
  await expect(notifications.getByText('Peel back enough layers and even incognito can’t hide the tears.')).toBeVisible()
  await expect.poll(() => page.evaluate(() => Boolean(
    JSON.parse(localStorage.getItem('tens_game_state')).achievements.earned.tearOne
  ))).toBe(true)
})


test('Tear One keeps the visit when a foldable closes to a single page', async ({ page }) => {
  await page.setViewportSize({ width: 1133, height: 800 })
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1133, height: 800, deviceScaleFactor: 1, mobile: false,
    displayFeature: { orientation: 'vertical', offset: 566, maskLength: 0 }, devicePosture: { type: 'folded' },
  })
  await seed(page, 'dark', { titleDeed: true, notFound: true, pandorasBox: true })
  await openDarkWeb(page)
  const dark = page.locator('[data-pane="primary"]').getByLabel('Dark web achievement group')
  await dark.getByRole('button', { name: 'RTFM details', exact: true }).click()
  await dark.getByRole('button', { name: 'Title Deed details', exact: true }).click()
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1133, height: 800, deviceScaleFactor: 1, mobile: false })
  await expect(page.getByRole('region', { name: 'Side: Achievements' })).toHaveCount(0)
  await dark.getByRole('button', { name: '404 Not Found details', exact: true }).click()
  await expect(dark.getByLabel('Tear One achievement earned')).toBeVisible()
})
