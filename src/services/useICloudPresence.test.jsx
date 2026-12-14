import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { saveICloudSyncCheckpoint } from 'game/iCloudSyncCheckpoint'
import { ICLOUD_BEFORE_RELEASE, setICloudForeground } from './iCloudHandoff'
import { useICloudPresence } from './useICloudPresence'

const backend = vi.hoisted(() => ({ foreground: vi.fn() }))
vi.mock('services/iCloudBackup', () => ({
  isICloudBackupPlatform: () => true,
  loadICloudBackup: async () => backend,
}))

let visibility
beforeEach(() => {
  localStorage.clear()
  visibility = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
  saveICloudSyncCheckpoint('0', { accountToken: 'A', version: 'v1', localHash: 'a'.repeat(64) })
  backend.foreground.mockResolvedValue({ otherActive: false })
})
afterEach(() => {
  visibility.mockRestore()
  setICloudForeground(null)
  localStorage.clear()
  vi.resetAllMocks()
})
const visibleAs = state => {
  visibility.mockReturnValue(state)
  document.dispatchEvent(new Event('visibilitychange'))
}

it('starts a fresh startup epoch on each return, even if the previous release is still pending', async () => {
  const { result, unmount } = renderHook(() => useICloudPresence(true))
  await act(async () => {})
  expect(result.current.ready).toBe(true)
  expect(result.current.resumeEpoch).toBe(0)

  const confirmFlush = event => event.detail.waitUntil(Promise.resolve(true))
  window.addEventListener(ICLOUD_BEFORE_RELEASE, confirmFlush, { once: true })
  let release
  backend.foreground.mockImplementation(({ active }) => active
    ? Promise.resolve({ otherActive: false })
    : new Promise(resolve => { release = resolve }))
  await act(async () => { visibleAs('hidden') })
  expect(backend.foreground).toHaveBeenCalledWith({ slotId: '0', accountToken: 'A', active: false })
  await act(async () => { visibleAs('visible') })
  expect(result.current.resumeEpoch).toBe(1)
  expect(result.current.ready).toBe(false)
  await act(async () => { release({ otherActive: false }) })
  expect(result.current.ready).toBe(true)
  expect(result.current.resumeEpoch).toBe(1)
  unmount()
})

it('does not release the server lease with an older save when the final flush was not confirmed', async () => {
  const { unmount } = renderHook(() => useICloudPresence(true))
  await act(async () => {})
  const failedFlush = event => event.detail.waitUntil(Promise.resolve(false))
  window.addEventListener(ICLOUD_BEFORE_RELEASE, failedFlush, { once: true })
  await act(async () => { visibleAs('hidden') })
  expect(backend.foreground).not.toHaveBeenCalledWith({ slotId: '0', accountToken: 'A', active: false })
  unmount()
})
