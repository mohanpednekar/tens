// Device-local presentation preference, independent of the active game slot.
export const MIN_ACHIEVEMENT_NOTIFICATION_SECONDS = 3
export const MAX_ACHIEVEMENT_NOTIFICATION_SECONDS = 15
export const DEFAULT_ACHIEVEMENT_NOTIFICATION_SECONDS = 10
export const SELF_DESTRUCT_NOTIFICATION_SECONDS = 5
export const ACHIEVEMENT_NOTIFICATION_STORAGE_KEY = 'tens_achievement_notification_seconds'

const validDuration = seconds => Number.isInteger(seconds)
  && seconds >= MIN_ACHIEVEMENT_NOTIFICATION_SECONDS
  && seconds <= MAX_ACHIEVEMENT_NOTIFICATION_SECONDS

export const loadAchievementNotificationSeconds = () => {
  try {
    const value = Number(localStorage.getItem(ACHIEVEMENT_NOTIFICATION_STORAGE_KEY))
    if (validDuration(value)) return value
  } catch { /* Storage may be unavailable. */ }
  return DEFAULT_ACHIEVEMENT_NOTIFICATION_SECONDS
}

export const saveAchievementNotificationSeconds = value => {
  if (!validDuration(value)) return false
  try { localStorage.setItem(ACHIEVEMENT_NOTIFICATION_STORAGE_KEY, String(value)) } catch { /* Still use it this session. */ }
  return true
}
