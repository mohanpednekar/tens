#!/usr/bin/env node
// Writes store "What's new" text for the current package.json version from CHANGELOG.md:
//   fastlane/metadata/android/en-US/changelogs/<versionCode>.txt  (Play, ≤ 500 chars)
//   fastlane/metadata/ios/en-US/release_notes.txt                 (App Store, ≤ 4000 chars)
// Each bullet keeps only its first sentence, markdown stripped, Added → Changed → Fixed, cut at the
// limit with "…and more". `fastlane/release-notes.txt`, when present (gitignored), wins verbatim —
// for a hand-written note such as the first store launch.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const PLAY_LIMIT = 500
export const APP_STORE_LIMIT = 4000
const SECTION_ORDER = ['Added', 'Changed', 'Fixed']

// Mirrors android/app/build.gradle's appVersionCode: package.json "versionCode", unless the
// TENS_VERSION_CODE override is set (env here; the Gradle-property form is local-only).
export const versionCode = (pkg, override = process.env.TENS_VERSION_CODE) => {
  if (override) return Number(override)
  if (!Number.isInteger(pkg.versionCode)) throw new Error('package.json has no integer "versionCode"')
  return pkg.versionCode
}

// CHANGELOG.md also records tooling/automation changes; players never see those. Names of tools
// and repo machinery only — ordinary words like "docs" or "tests" also appear in player entries.
// An entry can also opt out explicitly with `<!-- internal -->`.
// Build and SDK terms (chunks, Sentry, AdMob…) mark entries about how the app is built, not how it plays.
const INTERNAL_ENTRY = /<!--\s*internal\s*-->|\b(workflows?|CI|autonomous|maintenance workflow|Dependabot|GitHub|pull requests?|CLAUDE\.md|AGENTS\.md|Vitest|Playwright|e2e|graphify|fastlane|CodeQL|Stryker|mutation testing|Capacitor|Dev Mode|deploy(ment)?|lockfile|yarn|Sentry|SDK|AdMob|RevenueCat|Firebase config|groundwork|registry|PWA manifest|lazy chunk|entry chunk|initial bundle|refactor(ed|ing)?|jsdom|components?|DOM)\b/i
export const isPlayerFacing = bullet => !INTERNAL_ENTRY.test(bullet)

export const changelogSection = (changelog, version) => {
  const lines = changelog.split('\n')
  const start = lines.findIndex(line => line.startsWith(`## [${version}]`))
  if (start === -1) return null
  const end = lines.findIndex((line, index) => index > start && line.startsWith('## ['))
  return lines.slice(start + 1, end === -1 ? undefined : end).join('\n')
}

export const plain = text => text
  .replace(/\*\*([^*]+)\*\*/g, '$1')
  .replace(/`([^`]+)`/g, '$1')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/\s*\(#\d+[^)]*\)/g, '')
  .replace(/\s+/g, ' ')
  .trim()

// First sentence; abbreviations like "e.g." / "i.e." / "vs." don't end one.
export const firstSentence = text => {
  const match = text.match(/^(?:\b(?:e\.g|i\.e|etc|vs)\.|[^.!?]|\.(?=\S))+?[.!?](?=\s|$)/)
  return (match ? match[0] : text).replace(/[:;,]$/, '')
}

// Joins a bullet's wrapped continuation lines (indented) onto it.
const unwrapBullets = section => section.replace(/\n[ \t]+(?=\S)/g, ' ')

export const releaseBullets = section => {
  const groups = {}
  let current = null
  for (const line of unwrapBullets(section).split('\n')) {
    const heading = line.match(/^### (\w+)/)
    if (heading) { current = heading[1]; continue }
    const bullet = line.match(/^- (.+)/)
    if (bullet && current && isPlayerFacing(bullet[1])) (groups[current] ??= []).push(firstSentence(plain(bullet[1])))
  }
  return SECTION_ORDER.flatMap(name => groups[name] ?? [])
}

export const formatNotes = (bullets, limit) => {
  const more = '…and more'
  const lines = []
  for (const bullet of bullets) {
    const next = [...lines, `• ${bullet}`].join('\n')
    if (next.length + more.length + 1 > limit) {
      if (lines.length === 0) return `• ${bullet.slice(0, limit - 3)}…`
      lines.push(more)
      break
    }
    lines.push(`• ${bullet}`)
  }
  return lines.length ? lines.join('\n') : 'Bug fixes and improvements.'
}

// TestFlight notes use the same release metadata, but are independent from store listing uploads.
export const BETA_NOTES_LIMIT = 4000
const VERSION = /^\d+\.\d+\.\d+$/
const modes = ['external', 'internal', 'external-snapshot', 'production']

export const cleanBetaNotes = text => text.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D|</gu, '').trim()

const curatedBullets = section => {
  const body = section?.match(/^### What to Test\s*$\n([\s\S]*?)(?=^### |$(?![\s\S]))/im)?.[1] ?? ''
  return body.replace(/\n[ \t]+(?=\S)/g, ' ').split('\n')
    .map(line => line.match(/^- (.+)/)?.[1]).filter(Boolean).filter(isPlayerFacing).map(plain)
}

export function makeBetaNotes({ changelog, version, mode, releaseNotes, commit, icloudEnabled = false }) {
  if (!VERSION.test(version) || !modes.includes(mode)) throw new Error('Expected an exact version and recognized TestFlight mode')
  const release = changelogSection(changelog, version)
  if (release === null) throw new Error(`Missing changelog section for TENS ${version}`)
  if (mode === 'production') {
    const bullets = releaseBullets(release).map(cleanBetaNotes).filter(Boolean)
    if (!bullets.length) throw new Error(`No reviewed production release notes for TENS ${version}`)
    return `TENS ${version} Release Candidate:\n\n${formatNotes(bullets, 900)}`
  }
  const unreleased = changelogSection(changelog, 'Unreleased')
  const useUnreleased = mode === 'internal'
    ? curatedBullets(unreleased).length || releaseBullets(unreleased ?? '').length
    : mode === 'external-snapshot' && curatedBullets(unreleased).length;
  const source = useUnreleased ? unreleased : release
  if (source === release && releaseNotes !== undefined && !(mode === 'internal' && icloudEnabled)) {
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
  const internalSync = mode === 'internal' && icloudEnabled
    ? 'iCloud Sync: On iPhone and iPad signed into the same Apple Account, export your current saves first. Use the same disposable normal slot, then go to Settings → iCloud backup → Set up automatic sync. Try a relaunch and confirm conflicting progress leaves both copies untouched.\n\n'
    : ''
  return heading + internalSync + body
}

export const PATHS = {
  play: code => `fastlane/metadata/android/en-US/changelogs/${code}.txt`,
  appStore: 'fastlane/metadata/ios/en-US/release_notes.txt',
  override: 'fastlane/release-notes.txt',
}

// No trailing newline: supply sends the file verbatim, and Play's 500-character limit counts it.
const write = (path, text) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text) }

const main = () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
  const { version } = pkg
  let play
  let appStore
  if (existsSync(PATHS.override)) {
    appStore = readFileSync(PATHS.override, 'utf8').trim()
    play = appStore.length > PLAY_LIMIT ? `${appStore.slice(0, PLAY_LIMIT - 1)}…` : appStore
  } else {
    const section = changelogSection(readFileSync('CHANGELOG.md', 'utf8'), version)
    if (section === null) throw new Error(`CHANGELOG.md has no ## [${version}] section — run yarn bump-version first`)
    const bullets = releaseBullets(section)
    play = formatNotes(bullets, PLAY_LIMIT)
    appStore = formatNotes(bullets, APP_STORE_LIMIT)
  }
  write(PATHS.play(versionCode(pkg)), play)
  write(PATHS.appStore, appStore)
  console.log(`release notes for ${version} (versionCode ${versionCode(pkg)}) written`)
}

const testflightMain = () => {
  const [, , , version, mode, commit, capability] = process.argv
  if (!VERSION.test(version)) throw new Error('Expected an exact version')
  const root = dirname(dirname(fileURLToPath(import.meta.url)))
  const source = mode === 'production' ? 'docs/store-drafts/premiere/player-release-notes.txt' : 'CHANGELOG.md'
  const changelog = readFileSync(join(root, source), 'utf8')
  let releaseNotes
  try {
    releaseNotes = readFileSync(join(root, 'fastlane/testflight', `${version}.txt`), 'utf8')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  console.log(makeBetaNotes({ changelog, version, mode, releaseNotes, commit, icloudEnabled: capability === 'icloud-enabled' }))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === '--testflight') testflightMain()
  else main()
}
