import { readFileSync } from 'node:fs'
import { buildChangelogModule, CHANGELOG_MODULE_ID, createViteConfig } from '../../viteConfigFactory.js'
import { parsePlayerChangelog } from './player-changelog.mjs'

const CHANGELOG = `# Changelog

## [Unreleased]

### Added
- Not released yet.

## [1.2.0] - 2026-11-02

### Added
- **Themes** — pick a style under Settings (#12). Second sentence with detail.
- Nine new styles:
  - High Contrast: black and white.
  - Tens Pop: round and glossy
    panels.
- Optional error reporting through Sentry.
- Achievements (epic #1046): a list of goals.

### Changed
- Leftover labels from the #988 rename are fixed.
- Low-risk auto-merge for the autonomous maintenance workflow.

### Security
- Bumped a dependency.

## [1.1.0] - 2026-11-01

### Fixed
- Hidden refactor. <!-- internal -->

## [1.0.0] - 2026-10-01

### Fixed
- A fix.
`

describe('parsePlayerChangelog', () => {
  const parsed = parsePlayerChangelog(CHANGELOG)

  test('lists released versions with player-facing sections, newest first', () => {
    expect(parsed.map(entry => entry.version)).toEqual(['1.2.0', '1.0.0'])
    expect(parsed[0].date).toBe('2026-11-02')
    expect(parsed[0].sections.map(section => [section.kind, section.label])).toEqual([['Added', 'New'], ['Changed', 'Changed']])
  })

  test('keeps first sentences in plain words, with nested entries as details', () => {
    expect(parsed[0].sections[0].items).toEqual([
      { text: 'Themes — pick a style under Settings.', details: [] },
      { text: 'Nine new styles', details: ['High Contrast: black and white.', 'Tens Pop: round and glossy panels.'] },
      { text: 'Achievements: a list of goals.', details: [] },
    ])
    expect(parsed[0].sections[1].items).toEqual([{ text: 'Leftover labels from the rename are fixed.', details: [] }])
  })

  test('drops tooling and build entries, and versions left empty', () => {
    const text = JSON.stringify(parsed)
    expect(text).not.toMatch(/Sentry|auto-merge|refactor|dependency|Not released/)
  })

  test('the real CHANGELOG.md parses into readable entries', () => {
    const real = parsePlayerChangelog(readFileSync('CHANGELOG.md', 'utf8'))
    expect(real.length).toBeGreaterThan(0)
    for (const entry of real) {
      for (const section of entry.sections) {
        for (const item of section.items) {
          expect(item.text).not.toMatch(/\*\*|`|\(#\d+|<!--/)
        }
      }
    }
  })

  test('the virtual module is a script-safe JSON export', () => {
    const source = buildChangelogModule('## [1.0.0] - 2026-01-01\n\n### Fixed\n- A </script> tag.\n')
    expect(source).not.toMatch(/<\/script>/)
    expect(source.startsWith('export default [')).toBe(true)
  })
})

test('native Production ships only the reviewed public-release changelog', () => {
  const load = options => {
    const plugin = createViteConfig(options).plugins.find(candidate => candidate.name === 'tens-changelog')
    return plugin.load.call({ addWatchFile() {} }, `\0${CHANGELOG_MODULE_ID}`)
  }
  const production = load({ capacitor: true, env: { TENS_RELEASE_PROFILE: 'production' } })
  expect(production).toContain('open the Byte Factory')
  expect(production).not.toMatch(/\b(Min It|Sprints|Dark Web|iCloud|Sandbox)\b/i)
  const history = buildChangelogModule(readFileSync('CHANGELOG.md', 'utf8'))
  expect(load({ capacitor: true, env: { TENS_RELEASE_PROFILE: 'beta' } })).toBe(history)
  expect(load({ capacitor: false, env: {} })).toBe(history)
})

it('keeps age-gated Dark Web details out of in-game release history', () => {
  const changes = parsePlayerChangelog('## [1.2.3]\n### Added\n- A new Factory control.\n- Dark Web updates.\n- Another setting.\n  - It displays an onion address.\n')
  expect(changes.flatMap(version => version.sections.flatMap(section => section.items.map(item => item.text))))
    .toEqual(['A new Factory control.'])
})
