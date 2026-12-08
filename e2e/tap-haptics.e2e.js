import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 430, height: 932 }, hasTouch: true, reducedMotion: 'reduce' })

const openFoundry = async (page, enabled = true) => {
  await page.addInitScript(enabled => {
    localStorage.setItem('tens_game_state', JSON.stringify({ intro: { byteCreated: false } }))
    localStorage.setItem('tens_game_haptics', enabled ? 'on' : 'off')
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
  }, enabled)
  await page.goto('')
  return page.getByRole('button', { name: 'ping to generate a bit' })
}

const pulses = page => page.evaluate(() => window.tensTestPulses)

test('accepted Ping taps tick; synthetic, blocked and background taps do not; Compile retains its own pulse', async ({ page }) => {
  const ping = await openFoundry(page)
  // This invokes game logic but is not a player activation.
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
  const ping = await openFoundry(page, false)
  for (let i = 0; i < 8; i++) await ping.tap()
  await expect(ping).toBeDisabled()
  expect(await pulses(page)).toEqual([])
})
