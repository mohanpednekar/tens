import { parse } from 'acorn'

const name = node => node?.name ?? node?.value
const callbackAPIs = new Set(['evaluate', 'evaluateAll', 'evaluateHandle', 'addInitScript', 'waitForFunction', '$eval', '$$eval'])
const domActions = new Set(['click', 'dispatchEvent', 'focus', 'blur', 'submit', 'requestSubmit', 'scrollTo', 'scrollBy', 'scrollIntoView'])
const escapeHatches = new Set(['force', 'includeHidden'])

export const findPlayerActionBypasses = (source, file) => {
  const issues = []
  const lines = source.split('\n')
  const ast = parse(source, { ecmaVersion: 'latest', sourceType: 'module', locations: true })
  const report = (node, message) => issues.push(`${file}:${node.loc.start.line}: ${message}`)
  const exception = node => /^\s*\/\/\s*e2e:allow-synthetic\s+\S/.test(lines[node.loc.start.line - 2] ?? '')
  const visit = (node, inBrowser = false) => {
    if (!node || typeof node.type !== 'string') return
    if (node.type === 'ImportDeclaration' && node.source.value === '@playwright/test') report(node, 'Use the checked player-test fixture.')
    if (node.type === 'Property' && escapeHatches.has(name(node.key)) && node.value.value !== false) {
      report(node, `Do not bypass player actionability with ${name(node.key)}.`)
    }
    if (node.type === 'AssignmentExpression' && inBrowser &&
        ['scrollTop', 'scrollLeft', 'value', 'checked', 'hidden', 'disabled'].includes(name(node.left.property)) && !exception(node)) {
      report(node, 'Use genuine input instead of mutating a DOM control.')
    }
    if (node.type === 'CallExpression' && node.callee.type === 'MemberExpression') {
      const method = name(node.callee.property)
      if ((method === 'dispatchEvent' || (inBrowser && domActions.has(method))) && !exception(node)) {
        report(node, `Use a player action, not browser-script ${method}().`)
      }
      if (callbackAPIs.has(method)) {
        visit(node.callee, inBrowser)
        for (let i = 0; i < node.arguments.length; i++) visit(node.arguments[i], inBrowser || i === (method.startsWith('$') ? 1 : 0))
        return
      }
    }
    for (const child of Object.values(node)) {
      if (Array.isArray(child)) for (const entry of child) visit(entry, inBrowser)
      else visit(child, inBrowser)
    }
  }
  visit(ast)
  return issues
}
