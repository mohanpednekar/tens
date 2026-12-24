import { beforeEach, describe, expect, it, vi } from 'vitest'

const native = vi.hoisted(() => ({
  platform: vi.fn(),
  bridge: {
    status: vi.fn(),
    inspect: vi.fn(),
    backup: vi.fn(),
    restore: vi.fn(),
    onlineRead: vi.fn(),
    onlineCommit: vi.fn(),
    claimOnlineMigration: vi.fn(),
  },
}))
vi.mock('@capacitor/core', () => ({
  Capacitor: { getPlatform: native.platform },
  registerPlugin: () => native.bridge,
}))
vi.mock('services/config', () => ({ ICLOUD_ENABLED: true, IS_NATIVE_BUILD: true }))

import { loadICloudBackup } from 'services/iCloudBackup'

describe('iCloud native capability gate', () => {
  beforeEach(() => vi.resetAllMocks())

  it.each(['android', 'web'])('does not call iCloud native methods on %s', async platform => {
    native.platform.mockReturnValue(platform)
    expect(await loadICloudBackup()).toBeNull()
    expect(native.bridge.status).not.toHaveBeenCalled()
  })

  it('hides iCloud backup when iOS has the default-off configuration', async () => {
    native.platform.mockReturnValue('ios')
    native.bridge.status.mockResolvedValue({ configured: false })
    expect(await loadICloudBackup()).toBeNull()
    expect(native.bridge.inspect).not.toHaveBeenCalled()
  })

  it('treats a missing or older native capability as unavailable', async () => {
    native.platform.mockReturnValue('ios')
    native.bridge.status.mockRejectedValue(new Error('unimplemented'))
    expect(await loadICloudBackup()).toBeNull()
  })

  it('exposes configured Apple builds without inspecting the account or saving progress', async () => {
    native.platform.mockReturnValue('ios')
    native.bridge.status.mockResolvedValue({ configured: true })
    const backend = await loadICloudBackup()
    expect(backend).not.toBe(native.bridge)
    expect(backend.then).toBeUndefined()
    expect(backend.onlineRead).toBeUndefined()
    expect(backend.onlineCommit).toBeUndefined()
    expect(backend.claimOnlineMigration).toBeUndefined()
    expect(native.bridge.inspect).not.toHaveBeenCalled()
    expect(native.bridge.backup).not.toHaveBeenCalled()
    expect(native.bridge.restore).not.toHaveBeenCalled()
  })
  it('uses only explicitly advertised native online-save methods', async () => {
    native.platform.mockReturnValue('ios')
    native.bridge.status.mockResolvedValue({ configured: true, onlineSaves: true, onlineMigrationClaims: true })
    native.bridge.onlineRead.mockResolvedValue({ accountToken: 'a', playerToken: 'p', writer: 'w' })
    const backend = await loadICloudBackup()
    const request = { slotId: '0' }
    expect(await backend.onlineRead(request)).toMatchObject({ accountToken: 'a', playerToken: 'p' })
    expect(native.bridge.onlineRead).toHaveBeenCalledWith(request)
    await backend.onlineCommit({ ...request, payload: '{}', version: 'v' })
    expect(native.bridge.onlineCommit).toHaveBeenCalledWith({ ...request, payload: '{}', version: 'v' })
    await backend.claimOnlineMigration({ ...request, sourceId: 'local', rawPayload: '{}' })
    expect(native.bridge.claimOnlineMigration).toHaveBeenCalledWith({ ...request, sourceId: 'local', rawPayload: '{}' })
    expect(native.bridge.backup).not.toHaveBeenCalled()
  })
})
