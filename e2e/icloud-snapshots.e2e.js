import { createServer } from 'vite'
import { expect, test } from './player-test.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'
import { createViteConfig } from '../viteConfigFactory.js'

let server
let url
test.beforeAll(async () => {
  server = await createServer({
    ...createViteConfig({ capacitor: true }),
    configFile: false,
    server: { host: '127.0.0.1', port: 41781 + test.info().workerIndex, strictPort: true, hmr: false },
  })
  await server.listen()
  url = server.resolvedUrls.local[0]
})
test.afterAll(async () => { await server?.close() })

for (const [theme, shouldCopy] of [['dark', false], ['light', true]]) {
  test(`Review and ${shouldCopy ? 'copy' : 'cancel'} another device’s save: ${theme}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 430, height: 932 })
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    const sample = { ...SEEDS.mid(), guides: { catalog: GUIDE_CATALOG, seen: Object.fromEntries(
      GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)]),
    ) } }
    await page.addInitScript(({ sample, theme }) => {
      const now = Date.now()
      const payload = JSON.stringify({ ...sample, purge: { ...sample.purge, points: 23 } })
      window.CapacitorCustomPlatform = { name: 'ios' }
      window.deviceReads = 0
      window.cloudWrites = []
      window.Capacitor = {
        PluginHeaders: [{ name: 'ICloudBackup', methods: ['status', 'deviceAccount', 'deviceList', 'deviceRead', 'deviceBackup']
          .map(name => ({ name, rtype: 'promise' })) }],
        async nativePromise(plugin, method, args) {
          if (plugin !== 'ICloudBackup') throw Error(`Unexpected plugin ${plugin}`)
          switch (method) {
            case 'status': return { configured: true, deviceSaves: true }
            case 'deviceList': return { accountToken: 'test-account', localId: 'own', entries: [{
              id: 'guest', name: 'Office iPad', savedAt: new Date(now - 70 * 60_000).toISOString(),
              version: 'guest-v1', schemaVersion: sample.saveSchemaVersion,
            }] }
            case 'deviceRead':
              if (args.sourceId !== 'guest' || args.version !== 'guest-v1' || args.accountToken !== 'test-account') throw Error('Wrong source')
              window.deviceReads++
              return { payload }
            case 'deviceAccount': return { accountToken: 'test-account' }
            case 'deviceBackup':
              if (args.accountToken !== 'test-account' || args.sourceId) throw Error('Wrong backup target')
              window.cloudWrites.push(JSON.parse(args.payload).purge.points)
              return { id: 'own', name: 'This device', version: `own-v${window.cloudWrites.length}`,
                savedAt: new Date().toISOString(), schemaVersion: args.schemaVersion }
            default: throw Error(`Unexpected iCloud method ${method}`)
          }
        },
      }
      localStorage.setItem('tens_theme_preference', theme)
      localStorage.setItem('tens_whats_new_seen', '999.0.0')
      localStorage.setItem('tens_game_state', JSON.stringify({ ...sample, purge: { ...sample.purge, points: 7 } }))
      localStorage.setItem('tens_last_save_timestamp', String(now))
    }, { sample, theme })
    await page.goto(url)
    // Trophy banners are unrelated to this settings photo/test fixture.
    await page.addStyleTag({ content: '[aria-label="achievement notifications"] { display: none; }' })
    await expect.poll(() => page.evaluate(() => window.deviceReads)).toBe(0)
    await page.getByRole('button', { name: 'open settings', exact: true }).click()
    await page.getByRole('button', { name: 'iCloud backup settings', exact: true }).click()
    const backup = page.getByRole('region', { name: 'iCloud Backup', exact: true })
    // Always on: no switch, and this device's own progress is already backed up.
    await expect(backup.getByRole('switch')).toHaveCount(0)
    await expect(backup.getByText(/This device is backed up/)).toBeVisible()
    expect((await page.evaluate(() => window.cloudWrites)).length).toBeGreaterThan(0)
    await backup.getByRole('button', { name: /^Snapshots / }).click()
    if (shouldCopy) {
      await backup.getByRole('textbox', { name: 'Device name' }).fill('Travel phone')
      await backup.getByRole('button', { name: 'Save device name' }).click()
      await expect(backup.getByText('Device name saved.')).toBeVisible()
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('tens_icloud_device_name')).name)).toBe('Travel phone')
    }
    const other = backup.getByRole('region', { name: 'Office iPad', exact: true })
    await expect(other.getByRole('heading', { name: 'Office iPad' })).toBeVisible()
    await expect.poll(() => page.evaluate(() => window.deviceReads)).toBe(0)
    const screenshots = async title => {
      const path = testInfo.outputPath(`${title}-${theme}.png`)
      await page.screenshot({ path })
      await testInfo.attach(`${title}-${theme}`, { path, contentType: 'image/png' })
    }
    await screenshots('device-list')
    await other.getByRole('button', { name: 'Review latest backup: Office iPad', exact: true }).click()
    const review = page.getByRole('dialog', { name: 'Review Office iPad' })
    await expect(review.getByText('23', { exact: true })).toBeVisible()
    await expect(review.getByText(/overwrites Game 1 on this device only/i)).toBeVisible()
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.points)).toBe(7)
    await screenshots('device-confirmation')
    await page.setViewportSize({ width: 430, height: 520 })
    const confirm = review.getByRole('button', { name: 'Replace progress on this device', exact: true })
    const before = await confirm.boundingBox()
    expect(before.y + before.height).toBeLessThanOrEqual(520)
    if (shouldCopy) await confirm.click()
    else await review.getByRole('button', { name: 'Cancel', exact: true }).click()
    await expect(review).toBeHidden()
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.points)).toBe(shouldCopy ? 23 : 7)
    expect(await page.evaluate(() => window.deviceReads)).toBe(shouldCopy ? 2 : 1)
    // Another device's save is never written to; a copied save backs up as this device's own.
    if (shouldCopy) await expect.poll(() => page.evaluate(() => window.cloudWrites.at(-1))).toBe(23)
    else expect(await page.evaluate(() => window.cloudWrites)).not.toContain(23)
    if (shouldCopy) {
      await expect(backup.getByRole('button', { name: /^Before last replacement/ })).toBeVisible()
      expect(await page.evaluate(() => JSON.parse(JSON.parse(localStorage.getItem('tens_icloud_before_copy_0')).payload).purge.points)).toBe(7)
    }
  })
}
