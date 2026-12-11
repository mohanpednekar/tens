import { execFileSync } from 'node:child_process'
import { planChangelogBump } from './bump-version.mjs'
import { readFileSync } from 'node:fs'
import { APP_STORE_LIMIT, BETA_NOTES_LIMIT, PLAY_LIMIT, makeBetaNotes, changelogSection, formatNotes, isPlayerFacing, releaseBullets, versionCode } from './store-release-notes.mjs'

const CHANGELOG = `# Changelog

## [Unreleased]

### Added

## [1.2.3] - 2026-11-01

### Fixed
- A **bold** fix in \`code\` (#12). Extra detail sentence.

### Added
- New [thing](https://x) with Space Grotesk 1.5x speed: more words.
- Second feature.
- Low-risk auto-merge for the autonomous maintenance workflow.
- Achievements page shows each requirement's progress (e.g. 100/256) while
  unearned. Second sentence.
- A Power tier's bottom row is now called the **Charger** (labels, Manual and docs).
- Hidden refactor. <!-- internal -->

## [1.2.2] - 2026-10-01

### Added
- Old entry.
`

describe('store-release-notes', () => {
  test('Gradle, the Fastfile and this script all read package.json versionCode', () => {
    expect(readFileSync('android/app/build.gradle', 'utf8')).toMatch(/packageJson\.versionCode/)
    expect(readFileSync('fastlane/Fastfile', 'utf8')).toMatch(/fetch\('versionCode'\)/)
    expect(Number.isInteger(JSON.parse(readFileSync('package.json', 'utf8')).versionCode)).toBe(true)
  })

  test('versionCode reads package.json, with the TENS_VERSION_CODE override', () => {
    expect(versionCode({ version: '0.43.0', versionCode: 263311330 }, '')).toBe(263311330)
    expect(versionCode({ version: '0.43.0', versionCode: 263311330 }, '10299')).toBe(10299)
    expect(() => versionCode({ version: '0.43.0' }, '')).toThrow(/versionCode/)
  })

  test('isPlayerFacing drops tooling entries', () => {
    expect(isPlayerFacing('Low-risk auto-merge for the autonomous maintenance workflow.')).toBe(false)
    expect(isPlayerFacing('Granted the issues permission to the CI job.')).toBe(false)
    expect(isPlayerFacing('Achievement stars: each achievement awards 1 star.')).toBe(true)
    expect(isPlayerFacing('Light theme contrast fix (tests and docs updated).')).toBe(true)
    expect(isPlayerFacing('Capacitor foundation — @capacitor/core + @capacitor/cli')).toBe(false)
    expect(isPlayerFacing('Dev Mode — a local, dev-build-only sandbox')).toBe(false)
  })

  test('changelogSection returns only the requested version', () => {
    const section = changelogSection(CHANGELOG, '1.2.3')
    expect(section).toContain('A **bold** fix')
    expect(section).not.toContain('Old entry')
    expect(changelogSection(CHANGELOG, '9.9.9')).toBeNull()
  })

  test('releaseBullets orders Added → Changed → Fixed and strips markdown to the first sentence', () => {
    expect(releaseBullets(changelogSection(CHANGELOG, '1.2.3'))).toEqual([
      'New thing with Space Grotesk 1.5x speed: more words.',
      'Second feature.',
      "Achievements page shows each requirement's progress (e.g. 100/256) while unearned.",
      "A Power tier's bottom row is now called the Charger (labels, Manual and docs).",
      'A bold fix in code.',
    ])
  })

  test('formatNotes stays within the limit and says when it cut', () => {
    const bullets = Array.from({ length: 200 }, (_, index) => `Feature number ${index} does something useful.`)
    for (const limit of [PLAY_LIMIT, APP_STORE_LIMIT]) {
      const notes = formatNotes(bullets, limit)
      expect(notes.length).toBeLessThanOrEqual(limit)
      expect(notes.endsWith('…and more')).toBe(true)
    }
    expect(formatNotes(['Short.'], PLAY_LIMIT)).toBe('• Short.')
    expect(formatNotes([], PLAY_LIMIT)).toBe('Bug fixes and improvements.')
    const single = formatNotes(['x'.repeat(600)], PLAY_LIMIT)
    expect(single).toHaveLength(PLAY_LIMIT)
    expect(single.startsWith('• ')).toBe(true)
  })
})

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

  it('uses curated current notes for a nightly on the same version, but never internal-only notes', () => {
    const args = { changelog, version: '0.54.1', mode: 'external-snapshot', releaseNotes: 'Previous version test plan.' }
    const notes = makeBetaNotes(args)
    expect(notes).toContain('Confirm the timer stays still.')
    expect(notes).not.toMatch(/Previous version|signing|snapshot/)
    expect(makeBetaNotes({ ...args, changelog: changelog.replace(/### What to Test[\s\S]*?(?=## \[0\.54)/, '') }))
      .toBe('Previous version test plan.')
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
    const notes = execFileSync(process.execPath, ['scripts/store-release-notes.mjs', '--testflight', target.version, 'external'], { encoding: 'utf8' })
    expect(notes).toMatch(/Autobuyer[\s\S]*Checkpoint[\s\S]*Liquid Glass/)
    expect(Buffer.byteLength(notes.trim())).toBeLessThan(BETA_NOTES_LIMIT)
  })
})
