import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { planChangelogBump } from './bump-version.mjs'
import { BETA_NOTES_LIMIT, makeBetaNotes } from './testflight-what-to-test.mjs'

const changelog = `## [Unreleased]

### Changed
- Arena shows different Sprint goals.
- GitHub CI updated.

### What to Test
- Open Arena and change an Autobuyer before Start.
  Confirm the timer stays still.
- Verify signing. <!-- internal -->

## [0.54.1] - 2026-12-09

### Fixed
- Purge progress sits directly above the tabs.
`

describe('TestFlight What to Test', () => {
  it('uses instructions committed before the push for internal snapshots', () => {
    const notes = makeBetaNotes({ changelog, version: '0.54.1', mode: 'internal', commit: '0123456789' })
    expect(notes).toContain('snapshot 01234567')
    expect(notes).toContain('Open Arena and change an Autobuyer before Start. Confirm the timer stays still.')
    expect(notes).not.toMatch(/Purge|GitHub|signing/)
  })

  it('uses only the exact release section for tagged builds', () => {
    const notes = makeBetaNotes({ changelog, version: '0.54.1', mode: 'external' })
    expect(notes).toContain('Purge progress sits directly above the tabs.')
    expect(notes).not.toMatch(/Autobuyer|generic|Arena/)
    expect(() => makeBetaNotes({ changelog, version: '0.54.9', mode: 'external' })).toThrow(/Missing changelog/)
  })

  it('carries tester checks from Unreleased to the tag through the deterministic bump', () => {
    const plan = planChangelogBump(changelog, '0.54.1', '2026-12-09')
    const notes = makeBetaNotes({ changelog: plan.nextText, version: plan.nextVersion, mode: 'external' })
    expect(notes).toContain('Confirm the timer stays still.')
    expect(notes).not.toMatch(/Purge|signing/)
  })

  it('supports reviewed version-specific notes, rejects empty and oversized overrides', () => {
    const args = { changelog, version: '0.54.1', mode: 'external' }
    expect(makeBetaNotes({ ...args, releaseNotes: 'Try the streak calendar. 🔥' })).toBe('Try the streak calendar.')
    expect(() => makeBetaNotes({ ...args, releaseNotes: ' ' })).toThrow(/Empty or oversized/)
    expect(() => makeBetaNotes({ ...args, releaseNotes: '漢'.repeat(BETA_NOTES_LIMIT) })).toThrow(/Empty or oversized/)
  })

  it('handles a maintenance-only beta without suggesting absent features', () => {
    const notes = makeBetaNotes({ changelog: '## [0.54.1]\n### Changed\n- Signing checks. <!-- internal -->', version: '0.54.1', mode: 'external' })
    expect(notes).toContain('No player-facing changes')
    expect(notes).toContain('relaunch and check progress')
    expect(notes).not.toContain('Signing')
  })

  it('renders the tracked notes for the exact v0.54.1 backfill target', () => {
    const target = JSON.parse(readFileSync('fastlane/testflight/backfill.json', 'utf8'))
    expect(target).toEqual({ version: '0.54.1', build_number: '72' })
    const notes = execFileSync(process.execPath, ['scripts/testflight-what-to-test.mjs', target.version, 'external'], { encoding: 'utf8' })
    expect(notes).toMatch(/Autobuyer[\s\S]*Checkpoint[\s\S]*Liquid Glass/)
    expect(Buffer.byteLength(notes.trim())).toBeLessThan(BETA_NOTES_LIMIT)
  })
})
