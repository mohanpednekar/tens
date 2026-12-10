// This is device-side UI state, intentionally separate from slots, exports and cloud saves.
export const DAILY_THOUGHT_KEY = 'tens_daily_thought'

export const DAILY_THOUGHTS = [
  'I tried to tell a joke about compression. Long story short.',
  'The cloud leaked. Now it’s called rain.',
  'Binary jokes have two outcomes: you get them, or you don’t.',
  'I asked the server for a joke. It said it was all out of requests.',
  'I told the disk a secret. It promised to keep it under wraps and over writes.',
  'A bit walked into a bar. It ordered a byte to eat.',
  'I told my computer it needed a break. It opened another tab.',
  'I bought a used keyboard. The previous owner left no space.',
  'The calculator broke up with its partner. Things just didn’t add up.',
  'I would make a DNS joke, but it might take a while to resolve.',
  'The programmer went camping to get away from all the bugs.',
  'My clock has been putting in extra hours. It’s about time.',
  'The router tried stand-up. It lost the room when the connection dropped.',
  'My backup has my back. It’s the only file I trust behind me.',
  'My monitor and I see things differently. It has a better resolution.',
  'The easiest way to talk to a computer is bit by bit.',
]

// A local calendar date, not a rolling 24-hour or UTC window. Use UTC only to turn local date
// parts into consecutive day numbers regardless of daylight-saving transitions.
export const localThoughtDay = now => Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000

const loadThoughtRecord = storage => {
  try { return JSON.parse(storage.getItem(DAILY_THOUGHT_KEY)) }
  catch { return null }
}

export const readDailyThought = (day, storage = null) => {
  try {
    const record = loadThoughtRecord(storage ?? window.localStorage)
    // Keep the exact words already shown even if a later release changes the rotation.
    return record?.day === day && typeof record.thought === 'string' ? record.thought : null
  } catch {
    return null
  }
}

export const claimDailyThought = (day, storage = null) => {
  try {
    storage ??= window.localStorage
    const prior = loadThoughtRecord(storage)
    // Also suppress a second message when the system clock is moved backwards.
    if (Number.isInteger(prior?.day) && prior.day >= day) return null
    const last = Number.isInteger(prior?.index) && prior.index >= 0 ? prior.index : -1
    const index = (last + 1) % DAILY_THOUGHTS.length
    const thought = DAILY_THOUGHTS[index]
    storage.setItem(DAILY_THOUGHT_KEY, JSON.stringify({ day, index, thought }))
    return thought
  } catch {
    // A nicety should disappear rather than repeat on every launch when storage is unavailable.
    return null
  }
}
