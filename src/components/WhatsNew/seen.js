import { compareVersions } from 'game/guides'

// Device-side UI state, like the daily thought: separate from save slots, exports and cloud saves.
// Holds the last app version whose What's new the player has closed.
export const WHATS_NEW_SEEN_KEY = 'tens_whats_new_seen'

const VERSION = /^\d+\.\d+\.\d+$/

export const readSeenVersion = (storage = null) => {
  try {
    const value = (storage ?? window.localStorage).getItem(WHATS_NEW_SEEN_KEY)
    return VERSION.test(value ?? '') ? value : null
  } catch {
    return null
  }
}

export const markVersionSeen = (version, storage = null) => {
  try {
    (storage ?? window.localStorage).setItem(WHATS_NEW_SEEN_KEY, version)
  } catch { /* storage unavailable: the pop up may show again next launch */ }
}

// Nothing to show: already seen this version (or a newer one, after a downgrade).
export const isVersionSeen = (seen, current) => seen != null && compareVersions(seen, current) >= 0

// Changelog entries the player hasn't seen, newest first. With no record, a player who has
// already played (they updated from a build without this pop up) sees only the current version;
// a brand-new player sees nothing, since every note would describe something they never had.
export const unseenEntries = (changelog, { seen, current, hasPlayed }) => {
  if (isVersionSeen(seen, current)) return []
  if (seen == null && !hasPlayed) return []
  return changelog.filter(entry => compareVersions(entry.version, current) <= 0
    && (seen == null ? entry.version === current : compareVersions(entry.version, seen) > 0))
}

// The pop up stays short; the full changelog holds the rest.
export const POPUP_ITEM_LIMIT = 6
export const POPUP_VERSION_LIMIT = 3

// Trims unseen entries to the pop up's size. Returns { entries, more } where `more` counts the
// items (top-level entries) left out.
export const summarizeForPopup = (entries, { itemLimit = POPUP_ITEM_LIMIT, versionLimit = POPUP_VERSION_LIMIT } = {}) => {
  let remaining = itemLimit
  let total = 0
  const kept = []
  entries.forEach((entry, index) => {
    const sections = []
    for (const section of entry.sections) {
      total += section.items.length
      if (index >= versionLimit || remaining <= 0) continue
      const items = section.items.slice(0, remaining)
      remaining -= items.length
      if (items.length) sections.push({ ...section, items })
    }
    if (sections.length) kept.push({ ...entry, sections })
  })
  const shown = kept.reduce((sum, entry) => sum + entry.sections.reduce((count, section) => count + section.items.length, 0), 0)
  return { entries: kept, more: total - shown }
}
