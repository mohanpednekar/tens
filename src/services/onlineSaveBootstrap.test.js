import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { inspectOnlineMigration } from './onlineSaveBootstrap'
import { createInitialGameState } from 'game/engine'
import { parseImportedGame, readOnlineLegacyMeta, readOnlineLegacyProgress, serializeSaveForExport } from 'game/storage'

const scope = { accountToken: 'apple-account', playerToken: 'game-center-player', writer: 'phone' }
const cloud = entries => ({
  deviceList: vi.fn(async () => ({ accountToken: scope.accountToken, entries })),
  deviceRead: vi.fn(),
})
const regular = serializeSaveForExport({ ...createInitialGameState(), intro: { ...createInitialGameState().intro, bits: 3 } })

beforeEach(() => localStorage.clear())
afterEach(() => { localStorage.clear(); vi.restoreAllMocks() })

describe('canonical migration isolates the real numbered game', () => {
  it('ignores the old Dev flag and never reads or changes the experimental save or metadata', async () => {
    localStorage.setItem('tens_game_state', regular)
    localStorage.setItem('tens_dev_mode_active', '1')
    const dev = JSON.stringify({ intro: { bits: 999 } })
    localStorage.setItem('tens_dev_state', dev)
    expect(readOnlineLegacyMeta().activeSlotId).toBe('0')
    expect(readOnlineLegacyProgress('0')).toBe(regular)
    expect(() => readOnlineLegacyProgress('dev')).toThrow('save_changed')
    expect(localStorage.getItem('tens_saves_meta')).toBeNull()
    const result = await inspectOnlineMigration({ backend: cloud([]), scope, slotId: '0' })
    expect(result.fresh).toBeNull()
    expect(result.candidates).toHaveLength(1)
    const chosen = await result.candidates[0].load()
    expect(parseImportedGame(chosen.progress, { devBuild: false }).state.intro.bits).toBe(3)
    expect(localStorage.getItem('tens_dev_state')).toBe(dev)
    expect(localStorage.getItem('tens_dev_mode_active')).toBe('1')
    expect(localStorage.getItem('tens_game_state')).toBe(regular)
    // A selected legacy save cannot be offered to a second Game Center
    // account on the same installation, including after a lost claim ack.
    await expect(inspectOnlineMigration({ backend: cloud([]),
      scope: { ...scope, playerToken: 'another-game-center-player' }, slotId: '0' }))
      .rejects.toMatchObject({ code: 'account_changed' })
  })

  it('never replaces a malformed regular slot selection with a fresh save', async () => {
    localStorage.setItem('tens_saves_meta', '{bad json')
    await expect(inspectOnlineMigration({ backend: cloud([]), scope, slotId: '0' }))
      .rejects.toMatchObject({ code: 'migration_unavailable' })
    expect(localStorage.getItem('tens_saves_meta')).toBe('{bad json')
  })

  it('always uses strict parsing for legacy import, even when the old Dev flag is on', async () => {
    localStorage.setItem('tens_dev_mode_active', '1')
    localStorage.setItem('tens_game_state', JSON.stringify({ arbitrary: true }))
    const result = await inspectOnlineMigration({ backend: cloud([]), scope, slotId: '0' })
    await expect(result.candidates[0].load()).rejects.toMatchObject({ code: expect.stringMatching(/invalid|incompatible/) })
    expect(localStorage.getItem('tens_legacy_online_binding_v1:0')).toBeNull()
  })

  it('rechecks the exact selected local source before binding it', async () => {
    localStorage.setItem('tens_game_state', regular)
    const result = await inspectOnlineMigration({ backend: cloud([]), scope, slotId: '0' })
    localStorage.setItem('tens_game_state', JSON.stringify({ intro: { bits: 2 } }))
    await expect(result.candidates[0].load()).rejects.toMatchObject({ code: 'save_changed' })
    expect(localStorage.getItem('tens_legacy_online_binding_v1:0')).toBeNull()
  })
})
