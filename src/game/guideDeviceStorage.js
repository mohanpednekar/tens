// The app's entry point installs the dev-build localStorage prefix before this is read.
const DEVICE_GUIDES_STORAGE_KEY = 'tens_guides_device_seen'

export const readLegacyDeviceSeenGuides = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(DEVICE_GUIDES_STORAGE_KEY) ?? '{}')
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}
