#!/usr/bin/env node
// Bundles the Min It rules into one script for the Apple Watch app, which runs it in QuickJS.
// Output: ios/App/TensWatch/Generated/minute-engine.js (generated, not committed).
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'rolldown'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const WATCH_ENGINE_OUT = resolve(root, 'ios/App/TensWatch/Generated/minute-engine.js')

export const buildWatchEngine = async (file = WATCH_ENGINE_OUT) => {
  mkdirSync(dirname(file), { recursive: true })
  await build({
    input: resolve(root, 'src/watch/host.js'),
    platform: 'neutral',
    logLevel: 'warn',
    output: { file, format: 'iife', minify: true, comments: { legal: false } },
    write: true,
  })
  return file
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = await buildWatchEngine(process.argv[2] ? resolve(process.argv[2]) : undefined)
  console.log(`Built ${file}`)
}
