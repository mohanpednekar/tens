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
    for (let node = element; node; node = node.parentElement ?? node.getRootNode()?.host) {
      const style = getComputedStyle(node)
      if (Number(style.opacity) === 0 || style.contentVisibility === 'hidden' || node.inert) return false
    }
    return true
  }), { timeout, message: 'Player action requires a visible, non-transparent, non-inert control' }).toBe(true)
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
