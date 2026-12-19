// Player-facing changelog for the in-game What's new pop up and full changelog (Settings → About).
// Built from CHANGELOG.md at build time by the `virtual:tens-changelog` module (viteConfigFactory.js),
// with the same internal-entry filter and plain-text cleanup as the store release notes: tooling
// entries are dropped, and each entry keeps only its first sentence, without markdown or issue refs.
import { firstSentence, isPlayerFacing, plain } from '../store-release-notes.mjs'

// Security and Deprecated entries are about dependencies and code, not play.
export const SECTION_LABELS = { Added: 'New', Changed: 'Changed', Fixed: 'Fixed', Removed: 'Removed' }

// Issue refs left after `plain` ("(epic #1046)", "the #988 rename") mean nothing to a player.
const dropIssueRefs = text => text
  .replace(/\s*\((?:epic|issue|PR)\s+#\d+[^)]*\)/gi, '')
  .replace(/\s+#\d+\b/g, '')
  .replace(/\s+([:;,.])/g, '$1')
  .trim()

const tidy = text => dropIssueRefs(firstSentence(dropIssueRefs(plain(text))))

// Keep the age-gated feature out of the in-game release notes for everyone.
const describesDarkWeb = /\bdark[ -]web\b|\bonion (?:site|address|routing)\b/i

const VERSION_HEADING = /^## \[([^\]]+)\](?:\s*-\s*(\d{4}-\d{2}-\d{2}))?/

// Returns released versions, newest first: [{ version, date, sections: [{ kind, label, items: [{ text, details }] }] }].
// Versions left with no player-facing entry are omitted. `## [Unreleased]` is never included.
export const parsePlayerChangelog = markdown => {
  const versions = []
  let version = null
  let section = null
  let item = null
  for (const line of String(markdown).split('\n')) {
    const heading = line.match(VERSION_HEADING)
    if (heading) {
      version = heading[1] === 'Unreleased' ? null : { version: heading[1], date: heading[2] ?? null, sections: [] }
      if (version) versions.push(version)
      section = null
      item = null
      continue
    }
    if (!version) continue
    const sub = line.match(/^### (\w+)/)
    if (sub) {
      section = SECTION_LABELS[sub[1]] ? { kind: sub[1], label: SECTION_LABELS[sub[1]], raw: [] } : null
      if (section) version.sections.push(section)
      item = null
      continue
    }
    if (!section) continue
    const top = line.match(/^- (.+)/)
    if (top) {
      item = { text: top[1], details: [] }
      section.raw.push(item)
      continue
    }
    if (!item) continue
    const nested = line.match(/^\s+- (.+)/)
    if (nested) {
      item.details.push(nested[1])
      continue
    }
    const continuation = line.match(/^\s+(\S.*)/)
    if (continuation) {
      if (item.details.length) item.details[item.details.length - 1] += ` ${continuation[1]}`
      else item.text += ` ${continuation[1]}`
    } else if (line.trim()) {
      item = null
    }
  }

  return versions
    .map(({ version: id, date, sections }) => ({
      version: id,
      date,
      sections: sections
        .map(({ kind, label, raw }) => {
          const seen = new Set()
          const items = raw
            .filter(entry => {
              const all = [entry.text, ...entry.details].join(' ')
              return isPlayerFacing(all) && !describesDarkWeb.test(all)
            })
            .map(entry => ({ text: tidy(entry.text), details: entry.details.map(tidy).filter(Boolean) }))
            .filter(entry => entry.text && !seen.has(entry.text) && seen.add(entry.text))
          return { kind, label, items }
        })
        .filter(entry => entry.items.length > 0),
    }))
    .filter(entry => entry.sections.length > 0)
}
