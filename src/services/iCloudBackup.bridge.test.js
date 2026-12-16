import { afterEach, expect, it, vi } from 'vitest'

vi.mock('services/config', () => ({ ICLOUD_ENABLED: true, IS_NATIVE_BUILD: true }))
afterEach(() => { vi.unstubAllGlobals(); vi.resetModules() })

it('resolves an enabled iOS backend without probing the real Capacitor proxy’s fake then method', async () => {
  vi.resetModules()
  vi.stubGlobal('CapacitorCustomPlatform', { name: 'ios' })
  const nativePromise = vi.fn(async (_plugin, method) => (
    method === 'status' ? { configured: true } : { version: 'v1' }
  ))
  vi.stubGlobal('Capacitor', {
    PluginHeaders: [{
      name: 'ICloudBackup',
      methods: ['status', 'inspect', 'backup', 'restore', 'fingerprint'].map(name => ({ name, rtype: 'promise' })),
    }],
    nativePromise,
  })
  const { Capacitor } = await import('@capacitor/core')
  const { loadICloudBackup } = await import('./iCloudBackup')
  const backend = await loadICloudBackup()
  expect(typeof Capacitor.Plugins.ICloudBackup.then).toBe('function')
  expect(backend.then).toBeUndefined()
  expect(nativePromise).toHaveBeenCalledTimes(1)
  expect(nativePromise).toHaveBeenLastCalledWith('ICloudBackup', 'status', undefined)

  for (const method of ['inspect', 'backup', 'restore', 'fingerprint']) {
    const request = { slotId: '0', payload: '{}' }
    expect(await backend[method](request)).toEqual({ version: 'v1' })
    expect(nativePromise).toHaveBeenLastCalledWith('ICloudBackup', method, request)
  }
  expect(nativePromise.mock.calls.some(([, method]) => method === 'then')).toBe(false)

  nativePromise.mockResolvedValueOnce({ configured: false })
  await expect(loadICloudBackup()).resolves.toBeNull()
})
