#!/usr/bin/env node
// Deterministic: read only the build's checked-out files. No API calls or generation service.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { changelogSection, formatNotes, isPlayerFacing, plain, releaseBullets } from './store-release-notes.mjs'

export const BETA_NOTES_LIMIT = 4000
const VERSION = /^\d+\.\d+\.\d+$/
const modes = ['external', 'internal']

export const cleanBetaNotes = text => text.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D|</gu, '').trim()

const curatedBullets = section => {
  const body = section?.match(/^### What to Test\s*$\n([\s\S]*?)(?=^### |$(?![\s\S]))/im)?.[1] ?? ''
  return body.replace(/\n[ \t]+(?=\S)/g, ' ').split('\n')
    .map(line => line.match(/^- (.+)/)?.[1]).filter(Boolean).filter(isPlayerFacing).map(plain)
}

export function makeBetaNotes({ changelog, version, mode, releaseNotes, commit }) {
  if (!VERSION.test(version) || !modes.includes(mode)) throw new Error('Expected an exact version and internal/external TestFlight mode')
  const release = changelogSection(changelog, version)
  if (release === null) throw new Error(`Missing changelog section for TENS ${version}`)
  const unreleased = changelogSection(changelog, 'Unreleased')
  const source = mode === 'internal' && (curatedBullets(unreleased).length || releaseBullets(unreleased ?? '').length)
    ? unreleased : release
  if (source === release && releaseNotes !== undefined) {
    const notes = cleanBetaNotes(releaseNotes)
    if (!notes || Buffer.byteLength(notes) > BETA_NOTES_LIMIT) throw new Error(`Empty or oversized What to Test notes for TENS ${version}`)
    return notes
  }

  const custom = curatedBullets(source)
  const bullets = (custom.length ? custom : releaseBullets(source))
    .map(cleanBetaNotes).filter(Boolean)
  const snapshot = mode === 'internal' && /^[a-f0-9]{7,40}$/i.test(commit ?? '') ? ` snapshot ${commit.slice(0, 8)}` : ''
  const heading = `TENS ${version}${snapshot}:\n\n`
  const body = bullets.length
    ? `${custom.length ? 'Try these in TestFlight:' : 'Check these changes in TestFlight:'}\n${formatNotes(bullets, 900)}`
    : 'No player-facing changes are listed for this build. Open TENS on iPhone or iPad, confirm your progress loads, switch from Factory to Arena and back, then relaunch and check progress is still there.'
  return heading + body
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , version, mode, commit] = process.argv
  if (!VERSION.test(version)) throw new Error('Expected an exact version')
  const root = dirname(dirname(fileURLToPath(import.meta.url)))
  const changelog = readFileSync(join(root, 'CHANGELOG.md'), 'utf8')
  let releaseNotes
  try {
    releaseNotes = readFileSync(join(root, 'fastlane/testflight', `${version}.txt`), 'utf8')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  console.log(makeBetaNotes({ changelog, version, mode, releaseNotes, commit }))
}
