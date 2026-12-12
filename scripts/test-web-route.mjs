// Two real production builds at the same origin. Run with node scripts/test-web-route.mjs.
// PW_CHROMIUM_PATH can point at an existing Chromium instead of Playwright's installed browser.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium, expect } from '@playwright/test'
import { build } from 'vite'
import { SEEDS } from './large-screen-mockups/manifest.mjs'
import { createViteConfig } from '../viteConfigFactory.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const scratch = await mkdtemp(path.join(tmpdir(), 'tens-web-route-'))
const legacy = path.join(scratch, 'legacy')
const current = path.join(scratch, 'current')
const runBuild = (outDir, legacyRootFixture = false) => build({
  configFile: false,
  root,
  ...createViteConfig({ capacitor: false, env: { CF_PAGES: '1' }, legacyRootFixture }),
  build: { emptyOutDir: true, outDir },
  logLevel: 'error',
})

const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' }
const isFile = async file => { try { return (await stat(file)).isFile() } catch { return false } }
let live = legacy
let redirects = new Map()
let browser
const server = createServer(async (request, response) => {
  try {
    const { pathname, search } = new URL(request.url, 'http://127.0.0.1')
    const redirect = redirects.get(pathname)
    if (live === current && redirect) {
      response.writeHead(redirect.status, { Location: redirect.target + search }).end()
      return
    }
    const base = path.join(live, pathname)
    for (const file of [base, path.join(base, 'index.html'), `${base}.html`]) {
      if (!await isFile(file)) continue
      response.writeHead(200, { 'Content-Type': mime[path.extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' })
      response.end(request.method === 'HEAD' ? undefined : await readFile(file))
      return
    }
    response.writeHead(404).end('Not found')
  } catch {
    response.writeHead(500).end()
  }
})

try {
  await runBuild(legacy, true)
  await runBuild(current)
  redirects = new Map((await readFile(path.join(current, '_redirects'), 'utf8')).split('\n')
    .filter(line => line.startsWith('/')).map(line => {
      const [source, target, status] = line.trim().split(/\s+/)
      return [source, { target, status: Number(status) }]
    }))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const origin = `http://127.0.0.1:${server.address().port}`
  const manifest = await readFile(path.join(current, 'manifest.webmanifest'), 'utf8')
  assert.equal(manifest, await readFile(path.join(legacy, 'manifest.webmanifest'), 'utf8'))
  assert.equal(JSON.parse(manifest).start_url, '/')
  assert.equal(JSON.parse(manifest).scope, '/')
  assert.equal(await readFile(path.join(current, 'index.html'), 'utf8'), await readFile(path.join(legacy, 'index.html'), 'utf8'))
  const alias = await readFile(path.join(current, 'web/index.html'), 'utf8')
  assert.match(alias, /src="\/assets\//)
  assert.match(alias, /href="\/manifest.webmanifest"/)
  assert.equal(await isFile(path.join(current, 'web/sw.js')), false)

  browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {})
  const context = await browser.newContext()
  // Real mid-game schema fixture: resources, built tiers, 1 prior Purge, 12 PP. Only seed
  // once, on the old location. Subsequent navigations read whatever the game saved.
  const page = await context.newPage()
  await page.addInitScript(state => {
    if (localStorage.getItem('web-migration-fixture-used')) return
    localStorage.setItem('web-migration-fixture-used', '1')
    localStorage.setItem('tens_game_state', JSON.stringify(state))
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
  }, SEEDS.s3())
  const expectGame = async p => {
    await expect(p.getByRole('navigation', { name: 'main navigation' })).toBeVisible()
    assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.count), 1)
    assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.points), 12)
  }
  await page.goto(origin)
  await expectGame(page)
  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))

  // The old installed app already has offline play; then publish the new site on its same origin.
  await context.setOffline(true)
  await page.reload()
  await expectGame(page)
  await context.setOffline(false)
  live = current
  await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration('/')
    const changed = new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Old root worker did not change controller')), 10_000)
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        clearTimeout(timeout)
        resolve()
      }, { once: true })
    })
    await registration.update()
    await changed
  })
  await page.reload()
  await expect(page).toHaveURL(`${origin}/`)
  await expectGame(page)
  assert.match(await page.evaluate(() => navigator.serviceWorker.controller.scriptURL), /\/sw\.js$/)

  // Old bookmarks stay at root; the alias hosts the exact same app and preserves its own URL.
  const legacyEntry = await context.request.get(`${origin}/tens`)
  assert.equal(legacyEntry.url(), `${origin}/`)
  const aliasEntry = await context.request.get(`${origin}/web`)
  assert.equal(aliasEntry.url(), `${origin}/web/`)
  assert.match(await aliasEntry.text(), /href="\/apple-touch-icon.png"/)

  for (const route of ['/beta', '/privacy', '/terms', '/support']) {
    await page.goto(`${origin}${route}`)
    await expect(page.getByRole('navigation', { name: 'main navigation' })).toHaveCount(0)
    await expect(page.getByRole('link', { name: /^Play (Tens|on the web)/i })).toHaveAttribute('href', 'https://tens.mohanpednekar.com/web/')
  }
  for (const [route, title] of [['/ios/', 'TENS for iPhone and iPad'], ['/android/', 'TENS for Android']]) {
    await page.goto(`${origin}${route}`)
    await expect(page.getByRole('heading', { name: title })).toBeVisible()
    await expect(page.locator('#root')).toHaveCount(0)
    await expect(page.getByRole('link', { name: /play on the web/i }).first()).toHaveAttribute('href', '/web/')
    if (route === '/android/') {
      await expect(page.getByText('Add to Home screen', { exact: true })).toBeVisible()
      await expect(page.locator('a[href="/#install-android"]')).toHaveCount(0)
    }
  }
  await page.goto(`${origin}/web/`)
  await expect(page).toHaveURL(`${origin}/web/`)
  await expectGame(page)

  // Simulate an already-installed Home Screen shortcut and ensure it never leaves root; both
  // root and the parallel /web/ entry are still usable with no network.
  const installed = await context.newPage()
  await installed.addInitScript(() => Object.defineProperty(navigator, 'standalone', { get: () => true }))
  await context.setOffline(true)
  await installed.goto(origin)
  await expect(installed).toHaveURL(`${origin}/`)
  await expectGame(installed)
  await page.reload()
  await expect(page).toHaveURL(`${origin}/web/`)
  await expectGame(page)
  console.log('Root PWA unchanged; same-origin /web, platform pages, and legacy offline saves verified.')
} finally {
  if (browser) await browser.close()
  if (server.listening) await new Promise(resolve => server.close(resolve))
  await rm(scratch, { force: true, recursive: true })
}
