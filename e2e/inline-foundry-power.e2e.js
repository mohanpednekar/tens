import { expect, test } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

const guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
const save = (automated = false, emptyThirdTier = false, queued = false, earlyBattery = false, manualBatteries = false) => {
  const state = SEEDS.mid()
  return {
    ...state,
    guides,
    intro: {
      ...state.intro,
      capacity: emptyThirdTier ? 8_589_934_592 : 8_388_608,
      bits: 8_388_608,
      computeMergePageUnlocked: true,
      computeCores: emptyThirdTier ? 0 : 9,
      autoMergeCoresIntoNode: automated,
      computeAutoBoostEnabled: false,
      ...(earlyBattery ? { capacity: 1_048_576, bits: 1_048_576, computeNodes: 1,
        autoMergeCoresIntoNode: true, disksBuiltTotal: { 8000: 1 } } : {}),
      ...(manualBatteries ? { computeNodes: 1, chargerUnlockProgress: { autoMergeNodesIntoCluster: 1 } } : {}),
      ...(queued ? { computeBoosts: { burst: { queue: [1, 2], remainingSeconds: 400 } } } : {}),
      disksBuiltTotal: { 8000: 1, 8_000_000: 1, ...(emptyThirdTier ? { 8_000_000_000: 1 } : {}) },
    },
  }
}

const boot = async (page, { width, iPad = false, automated = false, emptyThirdTier = false, queued = false, earlyBattery = false, manualBatteries = false, motion = false }) => {
  await page.setViewportSize({ width, height: iPad ? 744 : 844 })
  await page.emulateMedia({ reducedMotion: motion ? 'no-preference' : 'reduce' })
  await page.addInitScript(({ state, iPad }) => {
    window.CapacitorCustomPlatform = { name: 'ios' }
    if (iPad) Object.defineProperty(navigator, 'userAgent', { value: 'Mozilla/5.0 (iPad; CPU OS 26_0 like Mac OS X)', configurable: true })
    else window.Capacitor = {
      PluginHeaders: [{
        name: 'NativeAppNav',
        methods: ['render', 'hide', 'hidePageIndicator', 'showPageIndicator'].map(name => ({ name, rtype: 'promise' })),
      }],
      nativePromise(_plugin, method, options) {
        if (method === 'render') window.navSnapshot = JSON.parse(options.snapshot)
        return Promise.resolve({ bottomClearance: 80 })
      },
    }
    localStorage.setItem('tens_game_state', JSON.stringify(state))
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
  }, { state: save(automated, emptyThirdTier, queued, earlyBattery, manualBatteries), iPad })
  await page.goto('')
}

const select = (page, id) => page.evaluate(id => {
  // e2e:allow-synthetic Bridge simulation or deterministic touch-gesture regression, not a shortcut to a control.
  window.dispatchEvent(Object.assign(new Event('tensNativeNavSelect'), { id }))
}, id)

for (const width of [320, 430]) {
  test(`iPhone Systems and inline boosters at ${width}px`, async ({ page }) => {
    await boot(page, { width, automated: width === 320 })
    await expect.poll(() => page.evaluate(() => window.navSnapshot?.items.map(item => item.label)))
      .toEqual(['Systems', 'Firmware', 'Arena', 'Progress', 'Tools'])
    // UIKit still decodes attention as a string even when no action is pending.
    await expect.poll(() => page.evaluate(() => window.navSnapshot.items.every(item => typeof item.attention === 'string'))).toBe(true)
    // With a Factory save restored, reselecting Systems cycles via its unlocked siblings.
    for (let step = 0; step < 3 && !(await page.getByRole('heading', { name: 'Byte Foundry', level: 1, exact: true }).count()); step++) {
      await select(page, 'game')
      await page.getByRole('heading', { level: 1 }).first().waitFor()
    }
    await expect(page.getByRole('heading', { name: 'Byte Foundry', level: 1, exact: true })).toBeVisible()
    if (width === 430) await expect(page.getByRole('heading', { name: 'Byte Foundry', level: 1 }).locator('[data-nav-attention]')).toBeVisible()
    const tier = n => page.locator(`[data-tier-stack="${n}"]:not([data-tier-detail])`)
    const kbPower = tier(1).getByRole('region', { name: 'KB Power card' })
    const kbLake = tier(1).getByRole('button', { name: 'KB Lake', exact: true })
    await expect(kbPower.locator('[data-cell-meter] > i')).toHaveCount(10)
    await expect(kbLake).toHaveAttribute('aria-expanded', 'false')
    await expect(tier(1).getByRole('region', { name: 'KB Lake card' }).getByRole('button')).toHaveCount(1)
    await kbPower.getByRole('button', { name: 'KB Power', exact: true }).click()
    await expect(kbLake).toHaveAttribute('aria-expanded', 'false')
    const turbo = kbPower.getByRole('button', { name: /activate turbo compute boost/i })
    await expect(turbo).toBeVisible()
    const target = await turbo.boundingBox()
    const face = await turbo.locator('[data-boost-face]').boundingBox()
    expect(target.height).toBeGreaterThanOrEqual(44)
    expect(face.height).toBeLessThan(target.height)
    expect(face.y).toBeGreaterThan((await kbPower.locator('[data-cell-meter]').boundingBox()).y + 8)
    await expect(kbPower.getByRole('button', { name: /^charge up 8 cells/i })).toHaveCount(width === 320 ? 0 : 1)
    await turbo.click()
    await expect(kbPower.getByRole('button', { name: /queue turbo compute boost/i })).toBeVisible()
    await expect(kbPower.getByRole('group', { name: 'active boost controls' })).toBeVisible()
    await kbLake.click()
    await expect(kbLake).toHaveAttribute('aria-expanded', 'true')
    await expect(turbo.or(kbPower.getByRole('button', { name: /queue turbo/i }))).toBeVisible()
    await tier(2).getByRole('button', { name: 'MB Lake', exact: true }).click()
    await expect(kbLake).toHaveAttribute('aria-expanded', 'false')
    await expect(kbPower.getByRole('button', { name: 'KB Power', exact: true })).toHaveAttribute('aria-expanded', 'false')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await select(page, 'perks')
    await expect(page.getByRole('heading', { name: 'Automation', exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'Next screen: Prestige', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Prestige', exact: true })).toBeVisible()
  })
}

test('iPad selects a tier on the left and keeps disk work above all three expanded sections', async ({ page }) => {
  await boot(page, { width: 1133, iPad: true })
  await page.getByRole('button', { name: 'open byte foundry', exact: true }).click()
  const list = page.locator('[data-side-panel-main]')
  const details = page.getByRole('group', { name: 'Tier details' })
  await expect(page.getByRole('button', { name: 'open power', exact: true })).toHaveCount(0)
  await list.getByRole('button', { name: 'KB Lake', exact: true }).click()
  const detail = details.locator('[data-tier-stack="1"][data-tier-detail]')
  await expect(detail).toBeVisible()
  await expect(detail.getByRole('button', { name: 'KB Pool', exact: true })).toHaveAttribute('aria-expanded', 'true')
  await expect(detail.getByRole('button', { name: 'KB Lake', exact: true })).toHaveAttribute('aria-expanded', 'true')
  await expect(detail.getByRole('group', { name: 'compute boost' })).toBeVisible()
  await expect(list.getByRole('button', { name: 'KB Lake', exact: true })).toHaveAttribute('aria-expanded', 'false')
  const diskWork = details.locator('[aria-label="Provision Disk"]')
  await expect(diskWork).toBeVisible()
  expect((await diskWork.boundingBox()).y).toBeLessThan((await detail.boundingBox()).y)
  await list.getByRole('button', { name: 'MB Power', exact: true }).click()
  await expect(details.locator('[data-tier-stack="2"][data-tier-detail]')).toBeVisible()
  await expect(detail).toHaveCount(0)
  await expect(diskWork).toBeVisible()
})

test('an empty higher Power tier does not vanish when opened', async ({ page }) => {
  await boot(page, { width: 430, emptyThirdTier: true })
  await expect.poll(() => page.evaluate(() => Boolean(window.navSnapshot))).toBe(true)
  const heading = page.getByRole('heading', { level: 1, name: 'Byte Foundry' })
  for (let step = 0; step < 3 && !(await heading.count()); step++) {
    await select(page, 'game')
    await page.getByRole('heading', { level: 1 }).first().waitFor()
  }
  const gbPower = page.getByRole('region', { name: 'GB Power card' })
  await gbPower.getByRole('button', {name: 'GB Power', exact: true}).click()
  await expect(gbPower.getByText('Packs', { exact: false })).toBeVisible()
  await expect(gbPower.getByRole('button', { name: /activate turbo compute boost/i })).toBeDisabled()
})

test('only the active funding tier shows whole-lane boost controls', async ({ page }) => {
  await boot(page, { width: 430, queued: true })
  await expect.poll(() => page.evaluate(() => Boolean(window.navSnapshot))).toBe(true)
  const heading = page.getByRole('heading', { level: 1, name: 'Byte Foundry' })
  for (let step = 0; step < 3 && !(await heading.count()); step++) {
    await select(page, 'game')
    await page.getByRole('heading', { level: 1 }).first().waitFor()
  }
  const kbPower = page.getByRole('region', { name: 'KB Power card' })
  const mbPower = page.getByRole('region', { name: 'MB Power card' })
  await mbPower.getByRole('button', { name: 'MB Power', exact: true }).click()
  await expect(mbPower.getByText('Boost queued', { exact: true })).toBeVisible()
  await expect(mbPower.getByRole('group', { name: 'active boost controls' })).toHaveCount(0)
  await kbPower.getByRole('button', { name: 'KB Power', exact: true }).click()
  await expect(kbPower.getByRole('group', { name: 'active boost controls' })).toBeVisible()
})

test('an earned Battery can fund a boost before the MB pool is revealed', async ({ page }) => {
  await boot(page, { width: 430, earlyBattery: true })
  await expect.poll(() => page.evaluate(() => Boolean(window.navSnapshot))).toBe(true)
  const heading = page.getByRole('heading', { level: 1, name: 'Byte Foundry' })
  for (let step = 0; step < 3 && !(await heading.count()); step++) {
    await select(page, 'game')
    await page.getByRole('heading', { level: 1 }).first().waitFor()
  }
  const power = page.getByRole('region', { name: 'MB Power card' })
  await expect(page.getByRole('button', { name: 'MB Pool', exact: true })).toHaveCount(0)
  await power.getByRole('button', { name: 'MB Power', exact: true }).click()
  await power.getByRole('button', { name: /activate turbo compute boost/i }).click()
  await expect(power.getByRole('group', { name: 'active boost controls' })).toBeVisible()
})

test('the manually charged Batteries meter fits the left column', async ({ page }) => {
  for (const width of [320, 430]) {
    await boot(page, { width, manualBatteries: true })
    await expect.poll(() => page.evaluate(() => Boolean(window.navSnapshot))).toBe(true)
    const heading = page.getByRole('heading', { level: 1, name: 'Byte Foundry' })
    for (let step = 0; step < 3 && !(await heading.count()); step++) {
      await select(page, 'game')
      await page.getByRole('heading', { level: 1 }).first().waitFor()
    }
    const power = page.getByRole('region', { name: 'MB Power card' })
    await power.getByRole('button', { name: 'MB Power', exact: true }).click()
    const left = power.getByRole('button', { name: /^MB Power, Batteries/ })
    const meter = left.locator('[data-cell-meter]')
    const charger = power.getByRole('button', { name: /^charge up 8 batteries/i })
    const [leftBox, meterBox, chargeBox] = await Promise.all([left.boundingBox(), meter.boundingBox(), charger.boundingBox()])
    expect(meterBox.x).toBeCloseTo(leftBox.x, 0)
    expect(meterBox.width).toBeCloseTo(leftBox.width, 0)
    expect(meterBox.x + meterBox.width).toBeLessThan(chargeBox.x)
    expect(meterBox.y + meterBox.height / 2).toBeGreaterThan(chargeBox.y + chargeBox.height * 0.7)
    expect(meterBox.y + meterBox.height).toBeLessThanOrEqual(chargeBox.y + chargeBox.height)
    await expect(meter.locator('i[data-full]')).toHaveCount(1)
  }
})


test('the Foundry attention dot lands with its symbol on swipe and tap, and returns on cancellation', async ({ page }) => {
  await page.addInitScript(() => {
    const animate = Element.prototype.animate
    Element.prototype.animate = function (frames, options) {
      const animation = animate.call(this, frames, options)
      if (this.matches('[data-swipe-stage] > div, [data-swipe-icon-flight], [data-swipe-attention-flight]')) {
        animation.playbackRate = 0.32
      }
      return animation
    }
  })
  await boot(page, { width: 430, motion: true, manualBatteries: true })
  await page.addStyleTag({ content: '[data-nav-attention]{animation:none!important;width:8px!important;height:8px!important}' })
  const factory = page.getByRole('heading', { name: 'Byte Factory', level: 1, exact: true })
  const foundry = page.getByRole('heading', { name: 'Byte Foundry', level: 1, exact: true })
  const source = page.getByRole('button', { name: 'Previous screen: Byte Foundry' }).locator('[data-nav-attention]')
  const flight = page.locator('[data-swipe-attention-flight]').first()
  const glyph = page.locator('[data-swipe-icon-flight]').first()
  const center = el => el.getBoundingClientRect().left + el.getBoundingClientRect().width / 2
  const at = (type, x) => factory.evaluate((target, { type, x }) => {
    const touch = new Touch({ identifier: 14, target, clientX: x, clientY: 48 })
    // e2e:allow-synthetic Bridge simulation or deterministic touch-gesture regression, not a shortcut to a control.
    target.dispatchEvent(new TouchEvent(type, {
      bubbles: true, cancelable: true, changedTouches: [touch],
      touches: type === 'touchstart' || type === 'touchmove' ? [touch] : [],
    }))
  }, { type, x })
  await expect(factory).toBeVisible()
  await expect(source).toBeVisible()
  await at('touchstart', 100)
  await at('touchmove', 161)
  await expect(glyph).toHaveText('🔥')
  await expect(flight).toBeVisible()
  const capture = await flight.evaluate(element => {
    const edge = element.closest('[data-swipe-stage]').querySelector('[data-page-neighbor="previous"] [data-swipe-attention-hidden]')
    const centerOf = dot => { const box = dot.getBoundingClientRect(); return box.left + box.width / 2 }
    return [centerOf(element), centerOf(edge)]
  })
  expect(capture[0]).toBeCloseTo(capture[1], 0)
  await expect(page.locator('[data-swipe-attention-hidden]')).toHaveCount(2)
  const start = await flight.evaluate(center)
  await at('touchmove', 234)
  expect(await flight.evaluate(center)).toBeGreaterThan(start)
  await at('touchcancel', 234)
  await expect(flight).toBeHidden()
  await expect(source).toBeVisible()
  await expect(page.locator('[data-swipe-attention-hidden]')).toHaveCount(0)

  await page.getByRole('button', { name: 'Previous screen: Byte Foundry' }).click()
  await expect(flight).toBeVisible()
  await expect.poll(() => flight.evaluate(el => {
    const animation = el.getAnimations()[0]
    const stage = el.closest('[data-swipe-stage]')
    const incoming = stage.querySelector('[data-swipe-preview]')
    const destination = incoming.querySelector('[data-page-title-glyph] [data-nav-attention]')
    if (!animation || !destination) return false
    const frames = animation.effect.getKeyframes()
    const end = new DOMMatrix(frames[1].transform).m41 + el.offsetWidth / 2
    const rect = destination.getBoundingClientRect()
    const target = rect.left + rect.width / 2 - stage.getBoundingClientRect().left -
      new DOMMatrix(getComputedStyle(incoming).transform).m41
    return Math.abs(end - target) < 1
  })).toBe(true)
  await expect(foundry.locator('[data-nav-attention]')).toBeVisible()
  await expect(flight).toBeHidden()
  await expect(page.locator('[data-swipe-attention-hidden]')).toHaveCount(0)
})

test('the Foundry dot lands immediately when Reduce Motion is on', async ({ page }) => {
  await boot(page, { width: 430 })
  await page.getByRole('button', { name: 'Previous screen: Byte Foundry' }).click()
  await expect(page.getByRole('heading', { name: 'Byte Foundry', level: 1, exact: true }).locator('[data-nav-attention]')).toBeVisible()
  await expect(page.locator('[data-swipe-attention-flight]:not([hidden])')).toHaveCount(0)
  await expect(page.locator('[data-swipe-attention-hidden]')).toHaveCount(0)
})
