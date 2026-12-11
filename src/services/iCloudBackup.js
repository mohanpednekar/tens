import { Capacitor, registerPlugin } from '@capacitor/core'
import { IS_NATIVE_BUILD } from 'services/config'

let nativeBackup

export const isICloudBackupPlatform = ({ native = IS_NATIVE_BUILD, platform = Capacitor.getPlatform() } = {}) =>
  native && platform === 'ios'

export const loadICloudBackup = async () => {
  if (!isICloudBackupPlatform()) return null
  try {
    const bridge = nativeBackup ??= registerPlugin('ICloudBackup')
    const status = await bridge.status()
    return status.configured ? bridge : null
  } catch {
    return null
  }
}

export const describeICloudBackupError = code => ({
  not_configured: 'iCloud backup is not configured in this build.',
  no_account: 'Sign in to iCloud in your device settings, then try again.',
  account_changed: 'The iCloud account changed. Refresh the backup and review it again.',
  backup_changed: 'The iCloud backup changed. Refresh and review the latest version before trying again.',
  invalid_backup: 'This iCloud backup could not be read.',
  incompatible_backup: 'This backup needs a newer version of TENS. Update the app before replacing or restoring it.',
  save_changed: 'The active progress changed while you were reviewing this backup. Nothing was replaced.',
  storage_error: 'Could not save the backup on this device. Current progress was not switched. Check available storage and try again.',
  too_large: 'There isn’t enough iCloud space or this backup is too large. You can still use Back up progress.',
}[code] ?? 'Could not finish the iCloud request. Check your connection and try again.')
