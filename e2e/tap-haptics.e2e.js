import { expect, test } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT, TICK_RATE_MS } from '../src/game/layers.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

test.use({ viewport: { width: 430, height: 932 }, hasTouch: true, reducedMotion: 'reduce' })

const openFoundry = async (page, { enabled = true, state = { intro: { byteCreated: false }, guides: { catalog: 2, seen: { lastBit: '0.51.0' } } }, holdTicks = false, taps = true, events = true, hidden = false } = {}) => {
  await page.addInitScript(({ enabled, state, holdTicks, tickRate, taps, events, hidden }) => {
    if (hidden) Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => window.tensVisible ? 'visible' : 'hidden' })
    if (holdTicks) {
      const setInterval = window.setInterval.bind(window)
      window.setInterval = (callback, delay, ...args) => setInterval(
        delay === tickRate ? (...args) => { if (window.tensAllowTicks) callback(...args) } : callback,
        delay, ...args,
      )
    }
    if (!localStorage.getItem('tens_game_state')) localStorage.setItem('tens_game_state', JSON.stringify(state))
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
    localStorage.setItem('tens_game_haptics', enabled ? 'on' : 'off')
    if (!taps) localStorage.setItem('tens_game_haptics_taps', 'off')
    if (!events) localStorage.setItem('tens_game_haptics_events', 'off')
    window.CapacitorCustomPlatform = { name: 'ios' }
    window.tensTestPulses = []
    window.Capacitor = {
      PluginHeaders: [{
        name: 'GameHaptics',
        methods: [{ name: 'supports', rtype: 'promise' }, { name: 'play', rtype: 'promise' }],
      }],
      nativePromise: async (plugin, method, options) => {
        if (plugin === 'GameHaptics' && method === 'supports') {
          return { supported: true }
        }
        if (plugin === 'GameHaptics' && method === 'play') window.tensTestPulses.push(options.pulse)
      },
    }
  }, { enabled, state, holdTicks, tickRate: TICK_RATE_MS, taps, events, hidden })
  await page.goto('')
  return page.getByRole('button', { name: 'ping to generate a bit' })
}

const returnToFoundry = async page => {
  const edge = page.getByRole('button', { name: 'Previous screen: Byte Foundry', exact: true })
  if (await edge.isVisible()) {
    await edge.click()
    return
  }
  await page.getByRole('button', { name: 'open systems', exact: true }).click()
  if (await edge.isVisible()) await edge.click()
}

const pulses = page => page.evaluate(() => window.tensTestPulses)

test('accepted Ping taps tick; synthetic, blocked and background taps do not; Compile retains its own pulse', async ({ page }) => {
  const ping = await openFoundry(page)
  // e2e:allow-synthetic Explicit negative control: script-click must not emit haptics.
  await ping.evaluate(button => button.click())
  for (let i = 0; i < 7; i++) await ping.tap()
  await expect(ping).toBeDisabled()
  await expect.poll(() => pulses(page)).toEqual(Array(7).fill('tap'))
  const box = await ping.boundingBox()
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2)
  await page.touchscreen.tap(2, 2)
  await page.getByRole('button', { name: 'compile 8 bits into a Byte' }).tap()
  await expect(page.locator('[data-manual-feedback="compile"]')).toBeVisible()
  await expect.poll(() => pulses(page)).toEqual([...Array(7).fill('tap'), 'light'])
  // Let any fallback scheduled by the same activation and passive ticks run.
  await expect(page.locator('[data-manual-feedback="compile"]')).toHaveCount(0)
  expect(await pulses(page)).toEqual([...Array(7).fill('tap'), 'light'])
})

test('the existing Haptics preference also silences fallback taps', async ({ page }) => {
  const ping = await openFoundry(page, { enabled: false })
  for (let i = 0; i < 8; i++) await ping.tap()
  await expect(ping).toBeDisabled()
  expect(await pulses(page)).toEqual([])
})

test('a capped pool Ping stays silent until its bonus decays', async ({ page }) => {
  const cap = FILL_MULTIPLIER_TAP_BONUS_CAP_PERCENT
  const seed = SEEDS.s2()
  await openFoundry(page, {
    holdTicks: true,
    events: false, // Isolate the tap; the live Factory can produce while Foundry is open.
    state: {
      ...seed,
      intro: { ...seed.intro, poolTapBonusPercents: { 1: cap } },
      guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) },
    },
  })
  await returnToFoundry(page)
  const poolPing = page.getByRole('button', { name: 'ping pool 1 staging' })
  const bonus = page.getByRole('progressbar', { name: 'pool 1 fill-based bandwidth multiplier ping bonus' })
  await page.getByRole('button', { name: 'KB Pool', exact: true }).tap()
  // Account for haptics from the actual route and disclosure, not just the Ping.
  const baseline = await pulses(page)
  await expect(bonus).toHaveAttribute('aria-valuenow', String(cap))
  await poolPing.tap()
  await page.evaluate(() => new Promise(resolve => window.setTimeout(resolve, 0)))
  expect(await pulses(page)).toEqual(baseline)
  // Enable decay so that the next tap is accepted; the tally detects any extra capped tick.
  await page.evaluate(() => { window.tensAllowTicks = true })
  await expect(bonus).not.toHaveAttribute('aria-valuenow', String(cap))
  await poolPing.tap()
  await expect.poll(() => pulses(page)).toEqual([...baseline, 'tap'])
})

for (const { disabled, expected } of [
  { disabled: 'Tap haptics', expected: ['light'] },
  { disabled: 'Game event haptics', expected: Array(8).fill('tap') },
]) {
  test(`disabling ${disabled} leaves the other feedback enabled after reload`, async ({ page }) => {
    const ping = await openFoundry(page)
    const controls = async () => {
      const tools = page.getByRole('button', { name: 'open tools', exact: true })
      const haptics = page.getByRole('button', { name: 'Haptics settings', exact: true })
      const about = page.getByRole('button', { name: 'About TENS settings', exact: true })
      await expect(tools).toBeVisible()
      if (!await about.isVisible()) await tools.click()
      await expect(about).toBeVisible()
      await expect(haptics).toHaveAttribute('aria-expanded', 'false')
      const displaySwitch = page.getByRole('switch', { name: disabled, exact: true })
      await expect(displaySwitch).toHaveCount(0)
      await haptics.click()
      await expect(haptics).toHaveAttribute('aria-expanded', 'true')
      return displaySwitch
    }
    const setting = await controls()
    await expect(setting).toHaveAttribute('aria-checked', 'true')
    await setting.tap()
    await expect(setting).toHaveAttribute('aria-checked', 'false')
    await page.reload()
    await expect(await controls()).toHaveAttribute('aria-checked', 'false')
    const other = disabled === 'Tap haptics' ? 'Game event haptics' : 'Tap haptics'
    await expect(page.getByRole('switch', { name: other, exact: true })).toHaveAttribute('aria-checked', 'true')
    await returnToFoundry(page)
    const baseline = await pulses(page)
    for (let i = 0; i < 8; i++) await ping.tap()
    await page.getByRole('button', { name: 'compile 8 bits into a Byte' }).tap()
    await expect(page.locator('[data-manual-feedback="compile"]')).toBeVisible()
    await expect(page.locator('[data-manual-feedback="compile"]')).toHaveCount(0)
    expect((await pulses(page)).slice(baseline.length)).toEqual(expected)
  })
}


const factorySeed = () => {
  const seed = SEEDS.s1()
  return {
    ...seed,
    owned: { ...seed.owned, tier01: 0 },
    resources: { ...seed.resources, tier01: 0 },
    guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) },
  }
}
const savedTier01 = page => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).resources.tier01 ?? 0)

for (const { events, hidden, expected } of [
  { events: true, hidden: false, expected: ['tap'] },
  { events: false, hidden: false, expected: [] },
  { events: true, hidden: true, expected: [] },
]) {
  test(`Factory production zero edge: events ${events}, hidden ${hidden}`, async ({ page }) => {
    await openFoundry(page, { state: factorySeed(), holdTicks: true, taps: false, events, hidden })
    expect(await savedTier01(page)).toBe(0)
    expect(await pulses(page)).toEqual([])
    await page.evaluate(() => { window.tensAllowTicks = true })
    await expect.poll(() => savedTier01(page)).toBeGreaterThan(0)
    const firstBalance = await savedTier01(page)
    if (hidden) {
      await page.evaluate(() => {
        window.tensVisible = true
        // e2e:allow-synthetic Mocked page lifecycle or device sensor, not a control activation.
        document.dispatchEvent(new Event('visibilitychange'))
      })
    }
    // A second production delivery must not tick while already positive.
    await expect.poll(() => savedTier01(page)).toBeGreaterThan(firstBalance)
    expect(await pulses(page)).toEqual(expected)
  })
}

for (const taps of [true, false]) {
  test(`buying into an empty Factory tier gives one tick with tap haptics ${taps}`, async ({ page }) => {
    await openFoundry(page, { state: factorySeed(), holdTicks: true, taps })
    const firstBuy = page.getByRole('button', { name: /^Buy.*completed levels/ }).first()
    await expect(firstBuy).toBeEnabled()
    await firstBuy.tap()
    await expect.poll(() => savedTier01(page)).toBeGreaterThan(0)
    await expect.poll(() => pulses(page)).toEqual(['tap'])
  })
}
