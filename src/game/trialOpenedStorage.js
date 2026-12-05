// Per-device record of the last period whose Trial details were opened, per format: `{ [formatId]: periodId }`.
// Drives the Trials tile's flashing Open button. The app's entry point installs the dev-build localStorage prefix.
const TRIALS_OPENED_STORAGE_KEY = 'tens_trials_opened'

export const readOpenedTrials = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(TRIALS_OPENED_STORAGE_KEY) ?? '{}')
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

export const markTrialOpened = (formatId, periodId) => {
  const updated = { ...readOpenedTrials(), [formatId]: periodId }
  try {
    localStorage.setItem(TRIALS_OPENED_STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // The caller keeps the returned marks in memory for this session.
  }
  return updated
}
