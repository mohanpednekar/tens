import { Capacitor, registerPlugin } from '@capacitor/core'

const ageAccess = registerPlugin('TensAgeAccess')
export const ageRangeAvailable = () => Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('TensAgeAccess')

// Native code evaluates the platform's range and provenance. No age or identity
// data crosses the bridge, enters a save, or grants access on other devices.
export async function requestAdultAccess(available = ageRangeAvailable, request = () => ageAccess.requestAdultAccess()) {
  if (!available()) return false
  try { return (await request())?.confirmedAdult === true } catch { return false }
}
