import { createServer } from 'vite'
import { expect, test } from './player-test.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'
import { createViteConfig } from '../viteConfigFactory.js'

let server
let url

test.beforeAll(async () => {
  // Use the actual native-configured web bundle, not the public web game's feature flags.
  server = await createServer({
    ...createViteConfig({ capacitor: true }),
    configFile: false,
    server: { host: '127.0.0.1', port: 41781 + test.info().workerIndex, strictPort: true, hmr: false },
  })
  await server.listen()
  url = server.resolvedUrls.local[0]
})
test.afterAll(async () => { await server?.close() })

for (const [theme, hide] of [['dark', 'pending'], ['light', 'rejected']]) {
  test(`Snapshots actions clear the stale native tab bar: ${theme}, hide ${hide}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 430, height: 932 })
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    const sample = SEEDS.mid()
    await page.addInitScript(({ sample, theme, hide }) => {
      const accountToken = 'disposable-test-account'
      const version = 'test-shared'
      const now = Date.now()
      window.CapacitorCustomPlatform = { name: 'ios' }
      window.requestedNavHide = 0
      window.snapshotFixtureWrites = 0
      window.Capacitor = {
        PluginHeaders: [
          ['NativeAppNav', ['hide']],
          ['ICloudBackup', ['status', 'inspect', 'foreground', 'recoveryList', 'recoveryRead', 'forceReconcile']],
        ].map(([name, methods]) => ({ name, methods: methods.map(name => ({ name, rtype: 'promise' })) })),
        async nativePromise(plugin, method) {
          if (plugin === 'NativeAppNav' && method === 'hide') {
            window.requestedNavHide++
            if (hide === 'rejected') throw new Error('Disposable test bridge rejected hide')
            return new Promise(() => {})
          }
          switch (method) {
            case 'status': return { configured: true, forceReconciliation: true }
            case 'foreground': return { otherActive: false }
            case 'inspect': return { accountToken, version }
            case 'recoveryList': return { entries: [1, 4, 12, 24, 168].map((hours, i) => ({
              key: `${hours}-1`, version: `test-snapshot-${i}`, savedAt: new Date(now - hours * 3_600_000).toISOString(),
              schemaVersion: sample.saveSchemaVersion,
            })) }
            case 'recoveryRead': return { payload: JSON.stringify(sample) }
            case 'forceReconcile': window.snapshotFixtureWrites++; throw new Error('Test must not write')
            default: throw new Error(`Unsupported disposable test bridge method: ${plugin}.${method}`)
          }
        },
      }
      localStorage.setItem('tens_theme_preference', theme)
      localStorage.setItem('tens_game_state', JSON.stringify(sample))
      localStorage.setItem('tens_last_save_timestamp', String(now))
      localStorage.setItem('tens_icloud_sync_v1_0', JSON.stringify({ accountToken, version, localHash: 'a'.repeat(64) }))
      sessionStorage.setItem('tens_review_icloud_recovery', '0')
      // A pointer-intercepting stand-in for a retained UIKit overlay. The app
      // uses its real CSS; the fixture models only the native obstruction.
      document.addEventListener('DOMContentLoaded', () => {
        const bar = document.createElement('div')
        bar.setAttribute('aria-hidden', 'true')
        Object.assign(bar.style, {
          position: 'fixed', inset: 'auto 0 0', height: '74px', zIndex: '2147483647',
          background: theme === 'light' ? '#dadbe1' : '#252730',
        })
        document.body.append(bar)
      }, { once: true })
    }, { sample, theme, hide })
    await page.goto(url)
    const heading = page.getByRole('heading', { name: 'Snapshots', exact: true })
    const content = page.getByRole('region', { name: 'Snapshot content' })
    const continueButton = page.getByRole('button', { name: 'Continue playing' })
    const deviceButton = page.getByRole('button', { name: 'Use this device’s progress everywhere…' })
    await expect(heading).toBeVisible()
    await expect.poll(() => page.evaluate(() => window.requestedNavHide)).toBeGreaterThan(0)
    await expect(page.getByRole('main')).toHaveAttribute('data-native-nav-pending', '')
    await expect(content).toBeVisible()
    await expect(deviceButton).toBeVisible()
    const snapshotsCapture = testInfo.outputPath(`snapshots-${theme}.png`)
    await page.screenshot({ path: snapshotsCapture })
    await testInfo.attach(`snapshots-${theme}`, { path: snapshotsCapture, contentType: 'image/png' })
    await page.setViewportSize({ width: 430, height: 520 })
    const before = await deviceButton.boundingBox()
    expect(before.y + before.height).toBeLessThanOrEqual(520 - 74)
    await content.hover()
    await page.mouse.wheel(0, 400)
    await expect.poll(() => content.evaluate(element => element.scrollTop)).toBeGreaterThan(0)
    expect(await deviceButton.boundingBox()).toEqual(before)
    // Trial clicks prove normal pointer hit testing without changing any save.
    await continueButton.click({ trial: true })
    await deviceButton.click()
    await expect(page.getByRole('heading', { name: 'Replace shared progress?' })).toBeVisible()
    await page.getByRole('button', { name: 'Replace progress on all devices' }).click({ trial: true })
    await page.setViewportSize({ width: 430, height: 932 })
    const confirmationCapture = testInfo.outputPath(`confirmation-${theme}.png`)
    await page.screenshot({ path: confirmationCapture })
    await testInfo.attach(`confirmation-${theme}`, { path: confirmationCapture, contentType: 'image/png' })
    await page.getByRole('button', { name: 'Cancel', exact: true }).click()
    await expect(heading).toBeVisible()
    await expect.poll(() => page.evaluate(() => window.snapshotFixtureWrites)).toBe(0)
  })
}
