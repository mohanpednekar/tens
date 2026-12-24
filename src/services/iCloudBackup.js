import { Capacitor, registerPlugin } from '@capacitor/core'
import { ICLOUD_ENABLED, IS_NATIVE_BUILD } from 'services/config'

let nativeBackup

export const isICloudBackupPlatform = ({ native = IS_NATIVE_BUILD, platform = Capacitor.getPlatform() } = {}) =>
  ICLOUD_ENABLED && native && platform === 'ios'

export const loadICloudBackup = async () => {
  if (!isICloudBackupPlatform()) return null
  try {
    const bridge = nativeBackup ??= registerPlugin('ICloudBackup')
    const status = await bridge.status()
    if (!status.configured) return null
    // Capacitor plugin proxies manufacture a method for every property, including
    // `then`. Returning the proxy from an async loader invokes a fake native
    // then() and leaves startup waiting forever. Return only the supported methods.
    return {
      ...(status.onlineSaves ? {
        onlineRead: request => bridge.onlineRead(request),
        onlineCommit: request => bridge.onlineCommit(request),
      } : {}),
      ...(status.onlineMigrationClaims ? { claimOnlineMigration: request => bridge.claimOnlineMigration(request) } : {}),
      ...(status.deviceSaves ? {
        deviceAccount: () => bridge.deviceAccount(),
        deviceRename: request => bridge.deviceRename(request),
        deviceList: request => bridge.deviceList(request),
        deviceBackup: request => bridge.deviceBackup(request),
        deviceHistory: request => bridge.deviceHistory(request),
        deviceRead: request => bridge.deviceRead(request),
      } : {}),
      inspect: request => bridge.inspect(request),
      backup: request => bridge.backup(request),
      ...(status.forceReconciliation ? { forceReconcile: request => bridge.forceReconcile(request) } : {}),
      restore: request => bridge.restore(request),
      fingerprint: request => bridge.fingerprint(request),
      recoveryList: request => bridge.recoveryList(request),
      recoveryRead: request => bridge.recoveryRead(request),
      protectConflict: request => bridge.protectConflict(request),
      foreground: request => bridge.foreground(request),
      acknowledgeSnapshot: request => bridge.acknowledgeSnapshot(request),
    }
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
  reconciliation_pending: 'The shared progress needs to be checked again. Reopen TENS before reviewing snapshots.',
  reconciliation_applied: 'iCloud was replaced, but this device could not finish switching. Reopen TENS to load the shared progress.',
  another_device_active: 'This save is being played on another device. Try again when it’s available.',
  save_changed: 'The active progress changed while you were reviewing this backup. Nothing was replaced.',
  storage_error: 'Could not save the backup on this device. Current progress was not switched. Check available storage and try again.',
  too_large: 'There isn’t enough iCloud space or this backup is too large. You can still use Back up progress.',
}[code] ?? 'Could not finish the iCloud request. Check your connection and try again.')
