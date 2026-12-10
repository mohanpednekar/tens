import { act, renderHook } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import { createInitialGameState } from './engine'
import { loadGameState, saveGameState, serializeSaveForExport } from './storage'
import { loadSandbox } from './sandboxStorage'
import { useIncrementalGame } from './useIncrementalGame'

const { getEntitlements, pluginWrite, pluginRead } = vi.hoisted(() => ({
  getEntitlements: vi.fn(),
  pluginWrite: vi.fn(() => Promise.resolve()),
  pluginRead: vi.fn(() => Promise.resolve()),
}))

vi.mock('services/config', async importOriginal => ({
  ...await importOriginal(),
  IAP_ENABLED: true,
  IS_NATIVE_BUILD: true,
}))

vi.mock('services/monetization', () => ({
  getMonetizationService: () => ({ getEntitlements }),
}))

vi.mock('@capacitor/core', () => ({
  registerPlugin: () => ({ read: pluginRead, write: pluginWrite }),
}))

beforeEach(() => {
  localStorage.clear()
  vi.clearAllMocks()
})

it('requires entitlement for fork and resume, and persists only through the native bridge', async () => {
  getEntitlements.mockResolvedValue({ sandbox: false })
  const { result, unmount } = renderHook(useIncrementalGame)
  for (const action of ['fork', 'resume']) {
    await act(async () => {
      expect(await result.current.changeSandbox(action)).toEqual({ ok: false, reason: 'purchase_required' })
    })
  }
  expect(pluginRead).toHaveBeenCalledTimes(1) // Initial check for an existing inactive fork.
  expect(pluginWrite).not.toHaveBeenCalled()
  await expect(loadSandbox('0')).resolves.toBeNull()

  getEntitlements.mockResolvedValue({ sandbox: true })
  await act(async () => {
    expect(await result.current.changeSandbox('fork')).toEqual({ ok: true })
  })
  expect(result.current.sandboxActive).toBe(true)
  expect(pluginWrite).toHaveBeenCalledWith({ slotId: '0', data: expect.any(String) })
  expect(localStorage.getItem('tens_player_sandbox_0')).toBeNull()
  unmount()
})

it('rechecks Lab Access and writes a restored backup only through the Sandbox bridge', async () => {
  const initial = createInitialGameState()
  saveGameState({ ...initial, resources: { ...initial.resources, base: 1200 } })
  let stored
  pluginRead.mockImplementation(async () => ({ data: stored }))
  pluginWrite.mockImplementation(async ({ data }) => { stored = data })
  getEntitlements.mockResolvedValue({ sandbox: true })
  const { result, unmount } = renderHook(useIncrementalGame)
  await act(async () => expect(await result.current.changeSandbox('fork')).toEqual({ ok: true }))

  const backup = serializeSaveForExport({ ...initial, resources: { ...initial.resources, base: 9000 } })
  getEntitlements.mockResolvedValue({ sandbox: false })
  expect(await result.current.restoreSandboxBackup(backup)).toEqual({ ok: false, reason: 'purchase_required' })
  expect((await loadSandbox('0')).state.resources.base).toBe(1200)

  getEntitlements.mockResolvedValue({ sandbox: true })
  await act(async () => expect(await result.current.restoreSandboxBackup(backup)).toEqual({ ok: true }))
  expect((await loadSandbox('0')).state.resources.base).toBe(9000)
  expect(result.current.state.resources.base).toBe(9000)
  expect(loadGameState().resources.base).toBe(1200)
  expect(localStorage.getItem('tens_player_sandbox_0')).toBeNull()
  unmount()
})
