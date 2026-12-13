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
  const manifest = JSON.parse(await readFile(path.join(current, 'manifest.webmanifest'), 'utf8'))
  assert.equal(manifest.id, '/')
  assert.equal(manifest.start_url, '/web/')
  assert.equal(manifest.scope, '/web/')
  assert.deepEqual(manifest, JSON.parse(await readFile(path.join(current, 'web/manifest.webmanifest'), 'utf8')))
  for (const { src } of manifest.icons) assert.equal(await isFile(path.join(current, src)), true)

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
  await expect(page.getByRole('link', { name: /play/i }).first()).toHaveAttribute('href', '/web/')
  await expect(page.locator('#root')).toHaveCount(0)
  await expect(page.locator('#official-trailers')).toBeVisible()
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://tens.mohanpednekar.com/')

  // Mimic an old iOS home screen shortcut retaining /. It forwards only when standalone.
  const installed = await context.newPage()
  await installed.addInitScript(() => Object.defineProperty(navigator, 'standalone', { get: () => true }))
  await installed.goto(`${origin}/?legacy=1#entry`)
  await expect(installed).toHaveURL(`${origin}/web/?legacy=1#entry`)
  await expectGame(installed)
  const legacyEntry = await context.request.get(`${origin}/tens`)
  assert.equal(legacyEntry.url(), `${origin}/web/`)
  assert.equal((await context.request.get(origin + '/web')).url(), origin + '/web/')
  for (const [route, title] of [['/ios/', 'TENS for iPhone and iPad'], ['/android/', 'TENS for Android']]) {
    const result = await context.request.get(origin + route)
    assert.equal(result.status(), 200)
    assert.ok((await result.text()).includes('<title>' + title + '</title>'))
  }
  for (const route of ['/beta', '/privacy', '/terms', '/support']) {
    const result = await context.request.get(`${origin}${route}`)
    assert.equal(result.status(), 200)
    const body = await result.text()
    assert.doesNotMatch(body, /id="root"/)
    if (/Play (?:Tens|on the web)</.test(body)) assert.match(body, /href="(?:https:\/\/tens\.mohanpednekar\.com)?\/web\/"(?=>Play)/)
  }
  await installed.waitForFunction(() => navigator.serviceWorker.controller?.scriptURL.endsWith('/web/sw.js'))
  await context.setOffline(true)
  await installed.reload()
  await expectGame(installed)
  // The compatibility worker only supplies a small offline entry for the old launch URL.
  await installed.goto(origin)
  await expect(installed).toHaveURL(`${origin}/web/`)
  await expectGame(installed)
  console.log('Old cached PWA → landing and standalone /web/ → offline reload and shortcut: save preserved.')
} finally {
  if (browser) await browser.close()
  if (server.listening) await new Promise(resolve => server.close(resolve))
  await rm(scratch, { force: true, recursive: true })
}
