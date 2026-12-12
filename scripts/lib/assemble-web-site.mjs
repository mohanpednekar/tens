import { cp, mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'

// Stage 1: prepare stable URLs without taking over the existing game at "/".
const PLATFORM_SITE_DIRS = ['ios', 'android', 'landing']

const isDirectory = async file => {
  try { return (await stat(file)).isDirectory() } catch (error) {
    if (error.code === 'ENOENT') return false
    throw error
  }
}

export const assembleWebSite = async ({ root, outDir }) => {
  const output = path.resolve(root, outDir)
  const web = path.join(output, 'web')
  const original = await readFile(path.join(output, 'index.html'), 'utf8')
  const manifest = JSON.parse(await readFile(path.join(output, 'manifest.webmanifest'), 'utf8'))
  // Fail closed if the parallel URL would accidentally fork the original installation.
  if (manifest.start_url !== '/' || manifest.scope !== '/') throw new Error('The TENS staged site must keep the root PWA')
  await mkdir(web)
  // The alias uses the same absolute script/manifest URLs and stored game as root. Vite preserves the
  // relative Apple icon link in the original index, so make just that link root-relative here.
  const alias = original.replace('href="./apple-touch-icon.png"', 'href="/apple-touch-icon.png"')
  await writeFile(path.join(web, 'index.html'), alias)

  const redirects = path.join(output, '_redirects')
  const existing = await readFile(redirects, 'utf8')
  await writeFile(redirects, `${existing.trimEnd()}\n/web /web/ 302\n`)

  const site = path.join(root, 'site')
  for (const name of PLATFORM_SITE_DIRS) {
    const source = path.join(site, name)
    if (await isDirectory(source)) await cp(source, path.join(output, name), { recursive: true })
  }
  // site/index.html is intentionally NOT deployed until the separate root-switch approval.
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
