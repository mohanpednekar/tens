import { GUIDE_BY_ID, getGuideVersionMark, isGuideSeen } from './guides.js'

// The app's entry point installs the dev-build localStorage prefix before this is read.
const DEVICE_GUIDES_STORAGE_KEY = 'tens_guides_device_seen'

export const readDeviceSeenGuides = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(DEVICE_GUIDES_STORAGE_KEY) ?? '{}')
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

export const markDeviceGuideSeen = (id, seen = {}) => {
  const def = GUIDE_BY_ID[id]
  if (!def?.deviceScoped) return seen
  const stored = readDeviceSeenGuides()
  const current = { ...seen, ...stored }
  for (const [guideId, version] of Object.entries(seen)) {
    if (isGuideSeen({}, guideId, seen) && !isGuideSeen({}, guideId, stored)) current[guideId] = version
  }
  if (isGuideSeen({}, id, current)) return current
  const updated = { ...current, [id]: getGuideVersionMark(def) }
  try {
    localStorage.setItem(DEVICE_GUIDES_STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // The caller still uses the in-memory marks for the rest of this session.
  }
  return updated
}

export const resetDeviceGuides = () => {
  try {
    localStorage.removeItem(DEVICE_GUIDES_STORAGE_KEY)
  } catch {
    // A blocked storage backend cannot be reset on disk.
  }
  return {}
}
