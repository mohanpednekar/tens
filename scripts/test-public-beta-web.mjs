// Browser evidence for both real automatic deployment layouts. No provider credentials.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium, expect } from '@playwright/test'
import { build } from 'vite'
import { createViteConfig } from '../viteConfigFactory.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const scratch = await mkdtemp(path.join(tmpdir(), 'tens-public-beta-'))
const srcSha = 'a'.repeat(40)
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' }
const forbidden = ['DEV_MODE_ENABLED', 'ADS_ENABLED', 'WEB_ADS_ENABLED', 'IAP_ENABLED', 'GAME_SERVICES_ENABLED', 'CLOUD_SAVE_ENABLED', 'ICLOUD_ENABLED', 'MIN_IT_ENABLED', 'DARK_WEB_ENABLED', 'SANDBOX_ENABLED', 'SUPPORTER_REDEMPTION_ENABLED']
const lanes = [
  { name: 'cloudflare', prefix: '', page: '/web/', manifest: '/web/release-features.json', env: { CF_PAGES: '1', CF_PAGES_COMMIT_SHA: srcSha, TENS_RELEASE_PROFILE: 'alpha' } },
  { name: 'github', prefix: '/tens', page: '/tens/', manifest: '/tens/release-features.json', env: { TENS_RELEASE_PROFILE: 'beta', GITHUB_SHA: srcSha } },
]
let browser
try {
  browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {})
  for (const lane of lanes) {
    const outDir = path.join(scratch, lane.name)
    await build({ configFile: false, root, ...createViteConfig({ capacitor: false, env: {
      ...lane.env, VITE_TENS_WEB_ADS_TEST_ENABLED: 'true', VITE_TENS_WEB_ADS_PUBLISHER_ID: 'ca-pub-0000000000000000',
      VITE_TENS_IAP_ENABLED: 'true', VITE_TENS_ADS_ENABLED: 'true', VITE_TENS_GAME_SERVICES_ENABLED: 'true',
      VITE_FIREBASE_API_KEY: 'test', VITE_FIREBASE_PROJECT_ID: 'test', VITE_FIREBASE_APP_ID: 'test',
    } }), build: { emptyOutDir: true, outDir }, logLevel: 'error' })
    const server = createServer(async (request, response) => {
      const pathname = new URL(request.url, 'http://127.0.0.1').pathname
      if (lane.prefix && !pathname.startsWith(lane.prefix + '/')) { response.writeHead(404).end(); return }
      let file = path.join(outDir, pathname.slice(lane.prefix.length))
      try {
        if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html')
        response.writeHead(200, { 'Content-Type': mime[path.extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' })
        response.end(await readFile(file))
      } catch { if (!response.headersSent) response.writeHead(404); response.end() }
    })
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    const origin = `http://127.0.0.1:${server.address().port}`
    const context = await browser.newContext({ viewport: { width: 320, height: 820 } })
    try {
      const result = await context.request.get(origin + lane.manifest)
      assert.equal(result.status(), 200)
      const proof = await result.json()
      assert.equal(proof.profile, 'beta')
      assert.equal(proof.sourceSha, srcSha)
      assert.equal(proof.features.IS_NATIVE_BUILD, false)
      assert.equal(proof.features.SPRINTS_ENABLED, true)
      assert.equal(proof.features.HIDE_PAID_THEMES, true)
      for (const key of forbidden) assert.equal(proof.features[key], false, `${lane.name}: ${key}`)
      const page = await context.newPage()
      // A previously selected style is illustrative of a real persisted preference,
      // and does not activate the style or bypass any visible control.
      await page.addInitScript(() => {
        if (localStorage.getItem('tens_public_beta_fixture')) return
        localStorage.setItem('tens_public_beta_fixture', '1')
        localStorage.setItem('tens_theme_style', 'tensneon')
        localStorage.setItem('tens_whats_new_seen', '999.0.0')
        localStorage.setItem('tens_game_state', JSON.stringify({ intro: { bits: 1 } }))
      })
      await page.goto(origin + lane.page)
      const settings = page.getByRole('button', { name: 'open settings', exact: true })
      await expect(settings).toBeVisible()
      await settings.click()
      const style = page.getByRole('button', { name: 'Style settings', exact: true })
      await expect(style).toBeVisible()
      await style.click()
      const styles = page.getByRole('group', { name: 'theme style', exact: true })
      await expect(styles.getByRole('button')).toHaveCount(3)
      await expect(styles.getByRole('button', { name: 'use Tens style', exact: true })).toHaveAttribute('aria-pressed', 'true')
      await expect(page.getByRole('button', { name: /(?:Tens Labs|Supporter|Dev Mode) settings/i })).toHaveCount(0)
      await expect(page.getByRole('button', { name: 'Restore purchases', exact: true })).toHaveCount(0)
      await expect(page.getByRole('button', { name: 'open dev mode', exact: true })).toHaveCount(0)
      assert.equal(await page.evaluate(() => localStorage.getItem('tens_theme_style')), 'tensneon')
      const contrast = styles.getByRole('button', { name: 'use High Contrast style', exact: true })
      await expect(contrast).toBeVisible()
      await contrast.click()
      await expect(contrast).toHaveAttribute('aria-pressed', 'true')
      await page.evaluate(() => navigator.serviceWorker.ready)
      await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))
      await context.setOffline(true)
      await page.reload()
      await expect(settings).toBeVisible()
      await settings.click()
      if (!await styles.isVisible()) await style.click()
      await expect(contrast).toHaveAttribute('aria-pressed', 'true')
      await context.setOffline(false)
      console.log(`${lane.name}: actual built public beta manifest, visible Settings and offline reload verified`)
    } finally {
      await context.close()
      await new Promise(resolve => server.close(resolve))
    }
  }
} finally {
  if (browser) await browser.close()
  await rm(scratch, { recursive: true, force: true })
}
