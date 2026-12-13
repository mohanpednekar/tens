import { Capacitor, registerPlugin } from '@capacitor/core'
import { IS_NATIVE_BUILD } from 'services/config'

const PLUGIN = 'TensAppIcon'

export const availableAppIconBridge = () => {
  if (!IS_NATIVE_BUILD || Capacitor.getPlatform() !== 'ios' || !Capacitor.isPluginAvailable(PLUGIN)) return null
  const bridge = registerPlugin(PLUGIN)
  // Capacitor bridges are proxies. Keep the promised status separate from the bridge itself.
  return {
    read: () => bridge.read(),
    select: icon => bridge.select({ icon }),
  }
}
