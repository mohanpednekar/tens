// @vitest-environment node
import { readFileSync, readdirSync } from 'node:fs'
import { expect, test } from 'vitest'
import { findPlayerActionBypasses } from './lint-e2e-player-actions.mjs'

test('browser specs do not bypass real player input', () => {
  const base = new URL('../e2e/', import.meta.url)
  const specs = readdirSync(base, { recursive: true }).filter(file => /\.(?:[cm]?js|ts)$/.test(file) && file !== 'player-test.js')
  const issues = specs.flatMap(file => findPlayerActionBypasses(readFileSync(new URL(file, base), 'utf8'), `e2e/${file}`))
  expect(issues, issues.join('\n')).toEqual([])
})

test('rejects force, hidden role lookup, direct dispatch and scripted input', () => {
  const source = `
    page.getByRole('button', { includeHidden: true }).click({ force: true })
    await testButton.dispatchEvent('click')
    await testButton.evaluate(el => el.click())
    await page.evaluate(() => { document.body.scrollTop = 50 })
    await page.waitForFunction(() => document.querySelector('button').click())
  `
  expect(findPlayerActionBypasses(source, 'e2e/example.e2e.js')).toHaveLength(6)
})

test('allows state setup, DOM assertions, real gestures and documented lifecycle probes', () => {
  const source = `
    await page.keyboard.press('Enter')
    await page.addInitScript(() => localStorage.setItem('save', '{}'))
    await expect(page.getByRole('button')).toBeHidden()
    await page.evaluate(() => document.body.scrollTop)
    await page.evaluate(() => {
      // e2e:allow-synthetic Lifecycle fixture, not player input.
      document.dispatchEvent(new Event('visibilitychange'))
    })
  `
  expect(findPlayerActionBypasses(source, 'e2e/example.e2e.js')).toEqual([])
})


test('finds browser actions in named, hoisted, aliased and recursive callbacks', () => {
  const source = `
    const activate = el => el.click()
    const alias = activate
    await locator.evaluate(alias)
    await page.$eval('input', setValue)
    function setValue(input) {
      if (!input) return setValue()
      input.value = 'hello'
    }
  `
  const issues = findPlayerActionBypasses(source, 'e2e/example.e2e.js')
  expect(issues).toHaveLength(2)
  expect(issues.join('\n')).toMatch(/browser-script click/)
  expect(issues.join('\n')).toMatch(/mutating a DOM control/)
})
