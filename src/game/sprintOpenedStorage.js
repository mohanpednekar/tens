// Per-device record of the last period whose Sprint details were opened, per format: `{ [formatId]: periodId }`.
// Drives the Sprints tile's flashing Open button. The app's entry point installs the dev-build localStorage prefix.
const SPRINTS_OPENED_STORAGE_KEY = 'tens_sprints_opened'

export const readOpenedSprints = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(SPRINTS_OPENED_STORAGE_KEY) ?? '{}')
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

export const markSprintOpened = (formatId, periodId) => {
  const updated = { ...readOpenedSprints(), [formatId]: periodId }
  try {
    localStorage.setItem(SPRINTS_OPENED_STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // The caller keeps the returned marks in memory for this session.
  }
  return updated
}
