import { parse } from 'acorn'

const name = node => node?.name ?? node?.value
const callbackAPIs = new Set(['evaluate', 'evaluateAll', 'evaluateHandle', 'addInitScript', 'waitForFunction', '$eval', '$$eval'])
const domActions = new Set(['click', 'dispatchEvent', 'focus', 'blur', 'submit', 'requestSubmit', 'scrollTo', 'scrollBy', 'scrollIntoView'])
const escapeHatches = new Set(['force', 'includeHidden'])

export const findPlayerActionBypasses = (source, file) => {
  const issues = []
  const lines = source.split('\n')
  const ast = parse(source, { ecmaVersion: 'latest', sourceType: 'module', locations: true })
  const declarations = new Map()
  const children = function* (node) {
    for (const child of Object.values(node)) {
      if (Array.isArray(child)) yield* child.filter(entry => typeof entry?.type === 'string')
      else if (typeof child?.type === 'string') yield child
    }
  }
  const collect = node => {
    const binding = node.type === 'VariableDeclarator' && node.id.type === 'Identifier' ? [node.id.name, node.init]
      : node.type === 'FunctionDeclaration' && node.id ? [node.id.name, node] : null
    if (binding?.[1]) {
      const [id, definition] = binding
      declarations.set(id, [...(declarations.get(id) ?? []), definition])
    }
    for (const child of children(node)) collect(child)
  }
  collect(ast)
  const visited = [new WeakSet(), new WeakSet()]
  const responses = new Set()
  const resolvedCallbacks = new WeakSet()
  const report = (node, message) => {
    const key = `${node.start}:${message}`
    if (responses.has(key)) return
    responses.add(key)
    issues.push(`${file}:${node.loc.start.line}: ${message}`)
  }
  const exception = node => /^\s*\/\/\s*e2e:allow-synthetic\s+\S/.test(lines[node.loc.start.line - 2] ?? '')
  const visitCallback = node => {
    if (!node || resolvedCallbacks.has(node)) return
    resolvedCallbacks.add(node)
    if (node.type === 'Identifier') {
      for (const definition of declarations.get(node.name) ?? []) visitCallback(definition)
    } else {
      visit(node, true)
    }
  }
  const visit = (node, inBrowser = false) => {
    const seen = visited[Number(inBrowser)]
    if (!node || typeof node.type !== 'string' || seen.has(node)) return
    seen.add(node)
    if (node.type === 'ImportDeclaration' && node.source.value === '@playwright/test') report(node, 'Use the checked player-test fixture.')
    if (node.type === 'Property' && escapeHatches.has(name(node.key)) && node.value.value !== false) {
      report(node, `Do not bypass player actionability with ${name(node.key)}.`)
    }
    if (node.type === 'AssignmentExpression' && inBrowser &&
        ['scrollTop', 'scrollLeft', 'value', 'checked', 'hidden', 'disabled'].includes(name(node.left.property)) && !exception(node)) {
      report(node, 'Use genuine input instead of mutating a DOM control.')
    }
    if (inBrowser && node.type === 'CallExpression' && node.callee.type === 'Identifier') visitCallback(node.callee)
    if (node.type === 'CallExpression' && node.callee.type === 'MemberExpression') {
      const method = name(node.callee.property)
      if ((method === 'dispatchEvent' || (inBrowser && domActions.has(method))) && !exception(node)) {
        report(node, `Use a player action, not browser-script ${method}().`)
      }
      if (callbackAPIs.has(method)) {
        visit(node.callee, inBrowser)
        const callbackIndex = method.startsWith('$') ? 1 : 0
        for (const [index, argument] of node.arguments.entries()) {
          if (index === callbackIndex) visitCallback(argument)
          else visit(argument, inBrowser)
        }
        return
      }
    }
    for (const child of children(node)) visit(child, inBrowser)
  }
  visit(ast)
  return issues
}
