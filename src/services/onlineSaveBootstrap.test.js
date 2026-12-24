import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Capacitor } from '@capacitor/core'
import { authenticateOnlinePlayer } from 'services/gameServices'
import { loadICloudBackup } from 'services/iCloudBackup'
import { initializeOnlineEnvelope } from './onlineSaveProtocol'
import { connectNativeOnlineSave, inspectOnlineMigration } from './onlineSaveBootstrap'
import { createInitialGameState } from 'game/engine'
import { parseImportedGame, readOnlineLegacyMeta, readOnlineLegacyProgress, serializeSaveForExport } from 'game/storage'

vi.mock('services/gameServices', () => ({ authenticateOnlinePlayer: vi.fn() }))
vi.mock('services/iCloudBackup', () => ({ loadICloudBackup: vi.fn() }))

const scope = { accountToken: 'apple-account', playerToken: 'game-center-player', writer: '00000000-0000-4000-8000-000000000000' }
const proof = { sourceId: '00000000-0000-4000-8000-000000000000', fingerprint: 'a'.repeat(64) }
const cloud = entries => ({
  deviceList: vi.fn(async () => ({ accountToken: scope.accountToken, entries })),
  deviceRead: vi.fn(),
  claimOnlineMigration: vi.fn(async () => proof),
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
    expect(chosen.migrationProof).toEqual(proof)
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
  it('claims a selected backup lineage at its exact inspected version; a second player cannot import it', async () => {
    const entry = { id: 'legacy', name: 'Previous shared progress', version: 'old-tag' }
    const backend = cloud([entry])
    backend.deviceRead.mockResolvedValue({ payload: regular })
    let owner
    backend.claimOnlineMigration.mockImplementation(async request => {
      if (owner && owner !== request.playerToken) throw { code: 'migration_claimed' }
      owner = request.playerToken
      return { ...proof, sourceId: 'legacy' }
    })
    const result = await inspectOnlineMigration({ backend, scope, slotId: '0' })
    const selected = await result.candidates[0].load()
    expect(selected.migrationProof.sourceId).toBe('legacy')
    expect(localStorage.getItem('tens_legacy_online_labels_v1:0')).toBeNull()
    expect(backend.claimOnlineMigration).toHaveBeenCalledWith({
      slotId: '0', accountToken: scope.accountToken, playerToken: scope.playerToken,
      sourceId: 'legacy', sourceVersion: 'old-tag', rawPayload: regular,
    })
    // Another installation does not have the first device's local binding.
    localStorage.clear()
    const other = await inspectOnlineMigration({ backend, scope: { ...scope, writer: 'pad', playerToken: 'other' }, slotId: '0' })
    await expect(other.candidates[0].load()).rejects.toMatchObject({ code: 'migration_claimed' })
    expect(localStorage.getItem('tens_legacy_online_binding_v1:0')).toBeNull()
    const original = await inspectOnlineMigration({ backend, scope, slotId: '0' })
    await expect(original.candidates[0].load()).resolves.toMatchObject({ migrationProof: { sourceId: 'legacy' } })
  })

  it('does not require a migration reservation for a truly empty player slot', async () => {
    const backend = cloud([])
    const result = await inspectOnlineMigration({ backend, scope, slotId: '0' })
    expect(result.fresh.progress).toBeTruthy()
    expect(result.fresh.migrationProof).toBeUndefined()
    expect(backend.claimOnlineMigration).not.toHaveBeenCalled()
  })

  it('cannot use old Supporter metadata as native slot authority, and preserves the other active game', async () => {
    const meta = JSON.stringify({ activeSlotId: '1', supporterUnlocked: true, supporterSource: 'code',
      slots: [{ id: '0', name: 'First' }, { id: '1', name: 'Second' }] })
    localStorage.setItem('tens_saves_meta', meta)
    localStorage.setItem('tens_game_state', regular)
    const other = JSON.stringify({ intro: { bits: 99 } })
    localStorage.setItem('tens_slot_1_state', other)
    const backend = cloud([])
    await expect(inspectOnlineMigration({ backend, scope, slotId: '1' })).rejects.toMatchObject({ code: 'online_slot_locked' })
    expect(backend.deviceList).not.toHaveBeenCalled()
    expect(() => readOnlineLegacyProgress('0')).toThrow('save_changed')
    const result = await inspectOnlineMigration({ backend, scope, slotId: '0' })
    expect(result.candidates[0].label).toContain('Game 1')
    const selected = await result.candidates[0].load()
    expect(parseImportedGame(selected.progress).state.intro.bits).toBe(3)
    expect(backend.claimOnlineMigration.mock.calls[0][0].slotId).toBe('0')
    expect(localStorage.getItem('tens_slot_1_state')).toBe(other)
    expect(localStorage.getItem('tens_saves_meta')).toBe(meta)
    const labels = JSON.parse(localStorage.getItem('tens_legacy_online_labels_v1:0'))
    expect(labels.identity).toBe(JSON.stringify([scope.accountToken, scope.playerToken]))
    expect(labels.slots).toEqual([expect.objectContaining({ id: '0', name: 'First' })])
    expect(labels.slots.some(slot => slot.id === '1')).toBe(false)
  })

  it('requires an explicit new Game 1 selection if an old extra game was active, and rechecks its absence', async () => {
    const meta = JSON.stringify({ activeSlotId: '2', supporterUnlocked: true, supporterSource: 'code' })
    localStorage.setItem('tens_saves_meta', meta)
    localStorage.setItem('tens_slot_2_state', regular)
    const backend = cloud([])
    const result = await inspectOnlineMigration({ backend, scope, slotId: '0' })
    expect(result.fresh).toBeNull()
    expect(result.candidates[0].label).toBe('Start Game 1')
    expect(await result.candidates[0].load()).toMatchObject({ buyUnitMode: false })
    expect(localStorage.getItem('tens_slot_2_state')).toBe(regular)
    expect(localStorage.getItem('tens_saves_meta')).toBe(meta)
    localStorage.setItem('tens_game_state', regular)
    await expect(result.candidates[0].load()).rejects.toMatchObject({ code: 'save_changed' })
    expect(backend.claimOnlineMigration).not.toHaveBeenCalled()
  })

  it('reads an existing canonical Game 1 even when legacy metadata is malformed', async () => {
    localStorage.setItem('tens_saves_meta', '{bad json')
    vi.spyOn(Capacitor, 'isNativePlatform').mockReturnValue(true)
    vi.spyOn(Capacitor, 'getPlatform').mockReturnValue('ios')
    authenticateOnlinePlayer.mockResolvedValue(true)
    let record = { ...scope, version: '1', savedAtMs: 1000,
      payload: JSON.stringify(initializeOnlineEnvelope({ progress: regular, operationId: 'existing' })) }
    const backend = {
      onlineRead: vi.fn(async () => record),
      onlineCommit: vi.fn(async request => {
        record = { ...record, version: String(Number(record.version) + 1), savedAtMs: record.savedAtMs + 100,
          payload: request.payload }
        return record
      }),
      deviceList: vi.fn(),
    }
    loadICloudBackup.mockResolvedValue(backend)
    const connection = await connectNativeOnlineSave({ namespace: 'native-test' })
    const opened = await connection.session.open()
    expect(opened.status).toBe('offline_choice')
    expect(opened.offer.progress).toBe(regular)
    expect(backend.onlineRead).toHaveBeenCalledWith({ slotId: '0' })
    expect(backend.deviceList).not.toHaveBeenCalled()
    expect(localStorage.getItem('tens_saves_meta')).toBe('{bad json')
  })

  it.each([
    ['other scope', ['old-apple', 'old-player'], 'Game 1'],
    ['same selected scope', [scope.accountToken, scope.playerToken], 'Private old label'],
  ])('only carries a selected local label into its bound account (%s)', async (_, oldScope, expectedName) => {
    localStorage.setItem('tens_saves_meta', JSON.stringify({ activeSlotId: '1', slots: [{ id: '0', name: 'Private old label' }, { id: '1', name: 'Another private label' }] }))
    const oldIdentity = JSON.stringify(oldScope)
    localStorage.setItem('tens_legacy_online_binding_v1:0', oldIdentity)
    localStorage.setItem('tens_legacy_online_labels_v1:0', JSON.stringify({
      identity: oldIdentity, slots: [{ id: '0', name: 'Private old label' }, { id: '1', name: 'Another private label' }],
    }))
    vi.spyOn(Capacitor, 'isNativePlatform').mockReturnValue(true)
    vi.spyOn(Capacitor, 'getPlatform').mockReturnValue('ios')
    authenticateOnlinePlayer.mockResolvedValue(true)
    const records = { 0: { version: '1', savedAtMs: 1000,
      payload: JSON.stringify(initializeOnlineEnvelope({ progress: regular, operationId: 'existing' })) } }
    const backend = {
      onlineRead: vi.fn(async ({ slotId }) => ({ ...scope, ...records[slotId] })),
      onlineCommit: vi.fn(async request => {
        const previous = records[request.slotId]
        const record = { version: String(Number(previous?.version ?? '0') + 1),
          savedAtMs: (previous?.savedAtMs ?? 1000) + 100, payload: request.payload }
        records[request.slotId] = record
        return { ...scope, ...record }
      }),
      deviceList: vi.fn(),
    }
    loadICloudBackup.mockResolvedValue(backend)
    const connection = await connectNativeOnlineSave({ namespace: 'native-test' })
    const opened = await connection.session.open()
    await connection.session.chooseOffline({ percent: 50, expectedRevision: opened.offer.revision })
    const result = await connection.account.refresh()
    expect(result).toMatchObject({ ok: true, status: { names: { 0: expectedName, 1: 'Game 2', 2: 'Game 3' } } })
    expect(backend.deviceList).not.toHaveBeenCalled()
    expect(localStorage.getItem('tens_legacy_online_binding_v1:0')).toBe(oldIdentity)
    expect(localStorage.getItem('tens_saves_meta')).toContain('Private old label')
    expect(localStorage.getItem('tens_saves_meta')).toContain('Another private label')
  })

})
