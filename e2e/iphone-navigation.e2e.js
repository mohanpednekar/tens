import { expect, test } from '@playwright/test'

for (const [width, theme] of [[320, 'light'], [430, 'dark']]) {
  test(`iPhone navigation keeps four native slots and working shortcuts at ${width}px in ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(theme => {
      window.CapacitorCustomPlatform = { name: 'ios' }
      window.Capacitor = {
        PluginHeaders: [{ name: 'NativeAppNav', methods: ['render', 'hide', 'hidePageIndicator', 'showPageIndicator']
          .map(name => ({ name, rtype: 'promise' })) }],
        nativePromise(_name, method, options) {
          if (method === 'render') window.navSnapshot = JSON.parse(options.snapshot)
          return Promise.resolve({ bottomClearance: 80 })
        },
      }
      localStorage.setItem('tens_theme_preference', theme)
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      localStorage.setItem('tens_game_state', JSON.stringify({
        intro: { byteCreated: true, mainGameUnlocked: true, capacity: 128, speedCapacity: 64, bits: 128 },
        purge: { count: 1, points: 10 },
        guides: { catalog: 2, seen: Object.fromEntries([
          'byteFoundry', 'compile', 'factory', 'accelerate', 'scaleUp', 'overclock', 'googol',
          'prestigeLadder', 'purge', 'firmware', 'tierAutobuyers', 'buyMax', 'factoryChallenges',
          'trials', 'achievements', 'sleep', 'store', 'cloudSave',
        ].map(id => [id, '0.58.0'])) },
      }))
    }, theme)

    await page.goto('')
    const nativeSelection = id => page.evaluate(id => {
      window.dispatchEvent(Object.assign(new Event('tensNativeNavSelect'), { id }))
    }, id)
    const active = () => page.evaluate(() => window.navSnapshot?.items.filter(i => i.active).map(i => i.id))
    await expect.poll(() => page.evaluate(() => window.navSnapshot?.items.map(i => i.label)))
      .toEqual(['Data', 'Systems', 'Arena', 'Firmware'])
    const shortcuts = page.getByRole('navigation', { name: 'game shortcuts' })
    await expect(shortcuts).toBeVisible()
    const progress = shortcuts.getByRole('button', { name: 'open progress' })
    const tools = shortcuts.getByRole('button', { name: 'open tools' })
    const boxes = await Promise.all([progress.boundingBox(), tools.boundingBox()])
    expect(boxes.every(box => box.width >= 44 && box.height >= 44 && box.x + box.width <= width)).toBe(true)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)

    await nativeSelection('perks')
    await expect.poll(active).toEqual(['perks'])
    await expect(page.getByRole('heading', { level: 1, name: /firmware upgrades/i })).toBeVisible()
    await nativeSelection('perks')
    await expect(page.getByRole('tab', { name: /open prestige/i })).toHaveAttribute('aria-selected', 'true')

    await progress.click()
    await expect(page.getByRole('heading', { level: 1, name: /achievements/i })).toBeVisible()
    await expect(progress).toHaveAttribute('aria-current', 'page')
    await expect.poll(active).toEqual([])
    await tools.click()
    await expect(page.getByRole('heading', { level: 1, name: /settings/i })).toBeVisible()
    await nativeSelection('game')
    await expect(page.getByRole('heading', { level: 1, name: /byte factory/i })).toBeVisible()
  })
}
