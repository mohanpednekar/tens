import { cp, mkdir, readFile, readdir, rename, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'

export const WEB_GAME_BASE = '/web/'
const GAME = WEB_GAME_BASE.slice(1, -1)
const ROOT_PUBLIC = new Set(['_redirects', '_headers', 'app-ads.txt', 'beta.html', 'privacy.html', 'robots.txt', 'support.html', 'terms.html', 'tens'])
const reserved = new Set([...ROOT_PUBLIC, GAME, 'sw.js', 'manifest.webmanifest', 'legacy-install.js', 'apple-touch-icon.png', 'favicon.ico'])

const installedLink = '/legacy-install.js'
// Old iOS home-screen shortcuts keep launching their original URL even after the web manifest is
// updated. An ordinary visit to the same URL must remain on the landing page.
const installBridge = `if (navigator.standalone === true || matchMedia("(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)").matches) {
  location.replace("${WEB_GAME_BASE}" + location.search + location.hash)
}`

const offlineEntry = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>TENS offline</title><h1>You’re offline</h1><p><a href="${WEB_GAME_BASE}">Open TENS</a> if you have played the new web version online on this device.</p><script>${installBridge}</script></html>`

// Replaces the old root-scoped Workbox worker. Do not unregister and immediately lose the old
// installed shortcut's offline entry, delete caches (the nested worker owns its cache), or serve
// an old HTML/JS bundle that could save an obsolete state. No interception under /web, policy
// paths, old redirects or the new landing's assets. New visitors never register this worker.
const legacyWorker = `self.addEventListener("install", event => event.waitUntil(self.skipWaiting()))
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()))
self.addEventListener("fetch", event => {
  const { request } = event
  const url = new URL(request.url)
  if (request.mode !== "navigate" || url.origin !== self.location.origin || !["/", "/index.html"].includes(url.pathname)) return
  event.respondWith(fetch(request).catch(() => new Response(${JSON.stringify(offlineEntry)}, {
    headers: {"Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store"}
  })))
})
`

const isDirectory = async file => {
  try { return (await stat(file)).isDirectory() } catch (error) {
    if (error.code === 'ENOENT') return false
    throw error
  }
}

// Vite first writes the app and Workbox files to a clean dist as usual. Keeping its original
// output directory also keeps the existing Cloudflare build/output settings and native build intact.
export const assembleWebSite = async ({ root, outDir }) => {
  const output = path.resolve(root, outDir)
  const game = path.join(output, GAME)
  const entries = await readdir(output)
  await mkdir(game)
  await Promise.all(entries.filter(name => !ROOT_PUBLIC.has(name)).map(name => rename(path.join(output, name), path.join(game, name))))
  const manifest = path.join(game, 'manifest.webmanifest')
  await Promise.all(['manifest.webmanifest', 'apple-touch-icon.png', 'favicon.ico'].map(name => cp(path.join(game, name), path.join(output, name))))
  // Fail closed if build configuration drifts; scope and identity must not fork an old install.
  const { id, start_url, scope } = JSON.parse(await readFile(manifest, 'utf8'))
  if (id !== '/' || start_url !== WEB_GAME_BASE || scope !== WEB_GAME_BASE) throw new Error('Invalid TENS web manifest migration')

  const redirects = path.join(output, '_redirects')
  const legacyRedirects = await readFile(redirects, 'utf8')
  await writeFile(redirects, legacyRedirects.replace(/^(\/tens(?:\/index\.html|\/)?) \/ 302$/gm, `$1 ${WEB_GAME_BASE} 302`) + `/web ${WEB_GAME_BASE} 302\n`)

  // Standalone public documents keep their root URLs; update only their existing game CTAs on
  // the custom domain. The source HTML remains usable in the legacy GitHub Pages/native builds.
  await Promise.all(['beta.html', 'privacy.html', 'terms.html', 'support.html'].map(async name => {
    const file = path.join(output, name)
    const source = await readFile(file, 'utf8')
    const linked = source.replace(/href="(?:\.\/|https:\/\/tens\.mohanpednekar\.com\/)"(?=>Play (?:Tens|on the web)<)/g, `href="${WEB_GAME_BASE}"`)
    if (linked !== source) await writeFile(file, linked)
  }))

  const site = path.join(root, 'site')
  if (await isDirectory(site)) {
    const names = await readdir(site)
    for (const name of names) {
      if (reserved.has(name)) throw new Error(`Landing asset would overwrite reserved TENS route: ${name}`)
      await cp(path.join(site, name), path.join(output, name), { recursive: true })
    }
  }
  const landing = path.join(output, 'index.html')
  const html = await readFile(landing, 'utf8').catch(error => {
    if (error.code === 'ENOENT') throw new Error('The TENS promo homepage is missing from the deployment')
    throw error
  })
  if (!/<\/head>/i.test(html)) throw new Error('TENS root landing must have a closing head element')
  await Promise.all([
    writeFile(landing, html.replace(/<\/head>/i, `<script src="${installedLink}" defer></script></head>`)),
    writeFile(path.join(output, 'legacy-install.js'), installBridge),
    writeFile(path.join(output, 'sw.js'), legacyWorker),
  ])
}

export const assembleWebSitePlugin = () => {
  let config
  return {
    name: 'tens-assemble-web-site',
    apply: 'build',
    configResolved(resolved) { config = resolved },
    closeBundle: {
      order: 'post',
      sequential: true,
      async handler(error) {
        if (!error) await assembleWebSite({ root: config.root, outDir: config.build.outDir })
      },
    },
  }
}
