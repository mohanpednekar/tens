import { test as base, expect } from '@playwright/test'

// Playwright handles scrolling, stable hit targets, and enabled controls. It
// counts opacity:0 as visible, and focus/press do not check visibility at all.
const actions = new Set(['click', 'dblclick', 'tap', 'check', 'uncheck', 'setChecked', 'fill', 'clear', 'selectOption',
  'setInputFiles', 'press', 'pressSequentially', 'focus', 'hover', 'dragTo'])
const wrapped = new WeakMap()
const unwrap = new WeakMap()

const userCanSee = async (target, timeout) => {
  if (typeof target.first === 'function') await expect(target).toBeVisible({ timeout })
  else if (!await target.isVisible()) throw new Error('Player action requires a visible control')
  await expect.poll(() => target.evaluate(element => {
    const offsets = (text, length) => {
      const value = Number.parseFloat(text)
      return text.endsWith('%') ? value * length / 100 : value
    }
    const fullyClipped = (node, style) => {
      // Common visually-hidden (screen-reader-only) styles still have a
      // bounding box, but none of that box can be seen by a player.
      const inset = /^inset\(([^()]*)\)$/.exec(style.clipPath)?.[1].split(/\s+round\s+/)[0]
      if (inset) {
        const [top, right = top, bottom = top, left = right] = inset.trim().split(/\s+/)
        const { width, height } = node.getBoundingClientRect()
        if (width > 0 && offsets(left, width) + offsets(right, width) >= width ||
            height > 0 && offsets(top, height) + offsets(bottom, height) >= height) return true
      }
      const rect = /^rect\(([^()]*)\)$/.exec(style.clip)?.[1]
      if (rect && ['absolute', 'fixed'].includes(style.position)) {
        const [top, right, bottom, left] = rect.split(/,\s*/).map(Number.parseFloat)
        if (right <= left || bottom <= top) return true
      }
      return false
    }
    for (let node = element; node; node = node.parentElement ?? node.getRootNode()?.host) {
      const style = getComputedStyle(node)
      if (Number(style.opacity) === 0 || style.contentVisibility === 'hidden' || node.inert || fullyClipped(node, style)) return false
    }
    return true
  }), { timeout, message: 'Player action requires a visible, non-transparent, non-inert, unclipped control' }).toBe(true)
}

const guard = value => {
  if (Array.isArray(value)) return value.map(guard)
  if (value instanceof Promise) return value.then(guard)
  if (!value || typeof value !== 'object' || unwrap.has(value)) return value
  // Use the public shape, not constructor names (Playwright bundles rename them).
  const kind = typeof value.first === 'function' && typeof value.getByRole === 'function' ? 'locator'
    : typeof value.locator === 'function' && typeof value.evaluate === 'function' ? 'selectorScope'
      : typeof value.ownerFrame === 'function' && typeof value.isVisible === 'function' ? 'handle'
        : typeof value.locator === 'function' || (typeof value.newPage === 'function' && typeof value.pages === 'function') ? 'scope'
          : null
  if (!kind) return value
  if (wrapped.has(value)) return wrapped.get(value)
  const proxy = new Proxy(value, {
    get(target, key) {
      const original = Reflect.get(target, key, target)
      if (key === 'constructor' || typeof original !== 'function') return original
      if (actions.has(key) && kind !== 'scope') {
        return async (...args) => {
          if (args.some(arg => arg && typeof arg === 'object' && arg.force)) throw new Error('Forced player action is not allowed')
          const { timeout } = args.at(-1) ?? {}
          const locator = kind === 'selectorScope' ? target.locator(args[0]) : target
          await userCanSee(locator, timeout)
          if (['press', 'pressSequentially'].includes(key) && typeof locator.first === 'function') {
            await expect(locator).toBeEnabled({ timeout })
          }
          if (key === 'dragTo') await userCanSee(unwrap.get(args[0]) ?? args[0], timeout)
          return original.apply(target, args.map(arg => unwrap.get(arg) ?? arg))
        }
      }
      return (...args) => guard(original.apply(target, args.map(arg => unwrap.get(arg) ?? arg)))
    },
  })
  wrapped.set(value, proxy)
  unwrap.set(proxy, value)
  return proxy
}

export const test = base.extend({
  page: async ({ page }, use) => use(guard(page)),
  context: async ({ context }, use) => use(guard(context)),
})
export { expect }

// Firmware's compact title bar only previews the adjacent view (Automation → Upgrades → Prestige),
// and Upgrades may or may not be unlocked, so step forward until Prestige is the next screen.
export async function openPrestigeTab(page) {
  const prestige = page.getByRole('button', { name: 'Next screen: Prestige', exact: true })
  const upgrades = page.getByRole('button', { name: 'Next screen: Upgrades', exact: true })
  await expect(prestige.or(upgrades)).toBeVisible()
  if (await upgrades.isVisible()) await upgrades.click()
  await prestige.click()
}

// Navigate via visible controls; the compact group remembers its last screen, so
// do not assume the first tap opens a particular page.
export async function openSystemsPage(page, title, railLabel) {
  const direct = page.getByRole('button', { name: railLabel, exact: true })
  if (await direct.isVisible()) { await direct.click(); return }
  const heading = page.getByRole('heading', { name: title, level: 1, exact: true })
  const systems = page.getByRole('button', { name: 'open systems', exact: true })
  for (let i = 0; i < 5 && !await heading.isVisible(); i++) {
    await systems.click()
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible()
  }
  await expect(heading).toBeVisible()
}

export async function openSprints(page) {
  const direct = page.getByRole('button', { name: 'open sprints', exact: true })
  if (await direct.isVisible()) { await direct.click(); return }
  const group = page.getByRole('button', { name: 'open challenges', exact: true })
  const heading = page.getByRole('heading', { name: 'Sprints', level: 1, exact: true })
  for (let i = 0; i < 2 && !await heading.isVisible(); i++) {
    await group.click()
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible()
  }
  await expect(heading).toBeVisible()
}

// Legitimate startup notices can overlay top-page controls in a seeded save.
// Dismiss only actual visible player controls; never hide the overlay or force
// the covered click. A realistic progressed fixture should have few/no notices.
export async function dismissStartupAchievementToasts(page) {
  const dismiss = page.getByRole('status', { name: 'achievement notifications' })
    .getByRole('button', { name: /^Dismiss / })
  for (let i = 0; i < 30 && await dismiss.first().isVisible(); i++) await dismiss.first().click()
}
