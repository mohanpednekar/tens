import { readFile } from 'node:fs/promises'
import { register } from 'node:module'
import { parseArgs } from 'node:util'
import { fileURLToPath } from 'node:url'
register(new URL('../.claude/skills/simulate-run-times/ext-loader.mjs', import.meta.url))
const { createRebootEstimate, REBOOT_STRATEGIES } = await import('../.claude/skills/simulate-run-times/reboot-estimator.mjs')

try {
  const { values } = parseArgs({
    options: {
      save: { type: 'string' },
      strategy: { type: 'string', default: 'all' },
      days: { type: 'string', default: '90' },
      seconds: { type: 'string', default: '30' },
      help: { type: 'boolean', short: 'h' },
    },
  })
  if (values.help) {
    console.log('node scripts/estimate-reboot.mjs [--save exported.json] [--strategy all|quick|hold|overflow] [--days 90] [--seconds 30]')
    console.log('No save means a fresh start. Limits are per strategy. Output is JSON; etaGameSeconds is null unless the simulation reaches 1e100 unspent PP.')
  } else {
    let state
    if (values.save) {
      const json = await readFile(values.save, 'utf8')
      const { createServer } = await import('vite')
      const server = await createServer({
        root: fileURLToPath(new URL('../', import.meta.url)),
        logLevel: "silent",
        server: { middlewareMode: true, hmr: false, watch: null },
      })
      try {
        const { parseImportedGame } = await server.ssrLoadModule('/src/game/storage.js')
        const result = parseImportedGame(json)
        if (!result.ok) throw new Error(`Save cannot be read: ${result.reason}`)
        state = result.state
      } finally {
        await server.close()
      }
    }
    const strategies = values.strategy === 'all' ? Object.keys(REBOOT_STRATEGIES) : [values.strategy]
    const results = []
    for (const strategy of strategies) {
      const estimator = createRebootEstimate({
        state, strategy, maxGameSeconds: Math.round(Number(values.days) * 86400), maxWallSeconds: Number(values.seconds),
      })
      let result = estimator.result()
      while (result.status === 'running') result = estimator.advance()
      results.push(result)
    }
    console.log(JSON.stringify(results, null, 2))
  }
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
