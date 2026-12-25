// Shared helpers for the Playwright capture scripts. `yarn dev` lifecycle for the Playwright capture scripts (large-screen mockups, store
// assets): refuse a busy port, start the dev server in its own process group, wait for it, and stop
// it on exit — including on Ctrl-C / SIGTERM, which skip `finally` blocks.
import { spawn } from 'node:child_process'
import { connect } from 'node:net'
import { groupForPage } from '../../src/components/AppNav/groups.js'

export const portInUse = port => new Promise(done => {
  const socket = connect({ host: '127.0.0.1', port })
  socket.once('connect', () => { socket.destroy(); done(true) })
  socket.once('error', () => done(false))
})

const waitForServer = async (url, child) => {
  let exited = false
  child.once('exit', () => { exited = true })
  for (let attempt = 0; attempt < 60; attempt++) {
    if (exited) throw new Error('yarn dev exited before the server came up')
    try { if ((await fetch(url)).ok && !exited) return } catch { /* not up yet */ }
    await new Promise(done => setTimeout(done, 500))
  }
  throw new Error(`dev server did not start at ${url}`)
}

export const cleanups = new Set()
export const runCleanups = () => { for (const cleanup of cleanups) cleanup(); cleanups.clear() }
for (const [signal, code] of [['SIGINT', 130], ['SIGTERM', 143]]) {
  process.once(signal, () => { runCleanups(); process.exit(code) })
}

export const startDevServer = async port => {
  // Whatever already answers on the port (e.g. a server orphaned by an earlier run) may be serving
  // older code, and captures must come from this checkout.
  if (await portInUse(port)) throw new Error(`port ${port} is already in use — stop that server or pass --port`)
  const child = spawn('yarn', ['dev', '--port', String(port), '--strictPort'], { stdio: 'ignore', detached: true })
  child.unref()
  // Own process group, so a terminal Ctrl-C doesn't reach it — kill the group explicitly.
  const stop = () => { try { process.kill(-child.pid) } catch { /* already gone */ } cleanups.delete(stop) }
  cleanups.add(stop)
  const url = `http://127.0.0.1:${port}/tens/`
  try { await waitForServer(url, child) } catch (error) { stop(); throw error }
  return { url, stop }
}

export const parseArgs = argv => Object.fromEntries(argv.reduce((pairs, arg, index, all) => {
  if (arg.startsWith('--')) pairs.push([arg.slice(2), all[index + 1] && !all[index + 1].startsWith('--') ? all[index + 1] : 'true'])
  return pairs
}, []))

export const launchOptions = () => (process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {})

// Stable page id → direct wide-rail navigation labels. Compact capture uses the
// same revealed group order and visible buttons as a player.
export const NAVIGATION = {
  foundry: ['open byte foundry'],
  boosters: ['open power'],
  compute: ['open compute'],
  perks: ['open upgrades'],
  challenges: ['open challenges'],
  arena: ['open sprints'],
  milestones: ['open progress', 'open milestones'],
  achievements: ['open progress', 'open achievements'],
  game: ['open byte factory'],
}

// Both store and large-screen captures must actually navigate on the rendered
// layout. Do not click a hidden fallback, dispatch a route event or choose a
// new page in saved state. Unavailable destinations fail, never silently capture
// the wrong page. Callers may intentionally request null for the initial view.
export async function navigateCapturePage(page, pageId) {
  if (pageId == null) return
  const directLabels = NAVIGATION[pageId]
  const group = groupForPage(pageId)
  const target = group?.pages.find(item => item.id === pageId)
  if (!directLabels || !target) throw new Error(`Unknown capture destination: ${pageId}`)
  const nav = page.getByRole('navigation', { name: 'main navigation', exact: true })
  await nav.waitFor({ state: 'visible' })
  const heading = page.getByRole('heading', { name: target.title ?? target.label, level: 1, exact: true })
  if (await nav.getAttribute('data-rail') != null) {
    // Progress alone has second-level buttons in the wide rail view. The
    // first click opens Progress; the second uses the visible selected tab.
    const button = nav.getByRole('button', { name: directLabels[0], exact: true })
    await button.waitFor({ state: 'visible' })
    if (await button.getAttribute('aria-current') !== 'page') await button.click()
    if (directLabels.length > 1) {
      const tab = page.getByRole('tab', { name: directLabels[1], exact: true })
      await tab.waitFor({ state: 'visible' })
      if (await tab.getAttribute('aria-selected') !== 'true') await tab.click()
      if (await tab.getAttribute('aria-selected') !== 'true') throw new Error(`Capture tab not selected: ${pageId}`)
    } else {
      // A page's title can be visually replaced by a live boost HUD. The
      // visible rail item still identifies the page and its heading confirms
      // the renderer is mounted, not a stale route selection.
      await heading.waitFor({ state: 'attached' })
      if (await button.getAttribute('aria-current') !== 'page') throw new Error(`Capture page not selected: ${pageId}`)
    }
    return
  }
  const button = nav.getByRole('button', { name: group.ariaLabel, exact: true })
  for (let i = 0; i < group.pages.length; i++) {
    if (await heading.isVisible() && await button.getAttribute('aria-current') === 'page') return
    await button.click()
    // The active title is supplied by the visible renderer. Waiting for a
    // heading (rather than an arbitrary sleep) also handles lazy page chunks.
    await page.getByRole('heading', { level: 1 }).first().waitFor({ state: 'visible' })
  }
  await heading.waitFor({ state: 'visible' })
  if (await button.getAttribute('aria-current') !== 'page') throw new Error(`Capture group not selected: ${pageId}`)
}
