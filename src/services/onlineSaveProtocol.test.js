import { describe, expect, it } from 'vitest'
import { acquireOnlineWriter, initializeOnlineEnvelope, onlineCursor, onlineCheckpointWindow, prepareOnlineCheckpoint,
  prepareOnlineOfflineClaim, prepareOnlineReset, reconcileOnlineOperation, releaseOnlineWriter, validateOnlineEnvelope } from './onlineSaveProtocol'

const snapshot = (envelope, savedAtMs) => ({ envelope, savedAtMs })
const initial = snapshot(initializeOnlineEnvelope({ progress: 'initial', operationId: 'init' }), 1000)
const owned = (value = initial, writer = 'phone', savedAtMs = 11000, allowTakeover = false) =>
  snapshot(acquireOnlineWriter(value, { writer, operationId: `acquire-${writer}-${savedAtMs}`, allowTakeover }), savedAtMs)
const simulate = (progress, { elapsedSeconds, percent }) => `${progress}+${elapsedSeconds}*${percent}`
const claim = (value, options = {}) => prepareOnlineOfflineClaim(value, {
  writer: value.envelope.writer, epoch: value.envelope.epoch, operationId: 'claim', percent: 50, simulate, ...options,
})

describe('canonical online save protocol', () => {
  it('preserves the immutable legacy provenance and requires it to match a recovered receipt', () => {
    const proof = { sourceId: 'legacy', fingerprint: 'a'.repeat(64) }
    const migrated = snapshot(initializeOnlineEnvelope({ progress: 'legacy', operationId: 'migrated', migrationProof: proof }), 1000)
    const phone = owned(migrated)
    const operation = claim(phone)
    expect(operation.migrationProof).toEqual(proof)
    const remote = snapshot(operation, 13000)
    expect(reconcileOnlineOperation(remote, operation)).toBe('committed')
    expect(reconcileOnlineOperation(snapshot({ ...operation, migrationProof: null }, 13000), operation)).toBe('superseded')
    expect(() => initializeOnlineEnvelope({ progress: 'bad', operationId: 'invalid', migrationProof: { sourceId: 'dev', fingerprint: 'a' } })).toThrow('invalid_online_save')
  })

  it('never uses a local timestamp and preserves the canonical cursor across handoff', () => {
    const phone = owned()
    expect(onlineCursor(phone)).toBe(1000)
    const released = snapshot(releaseOnlineWriter(phone, { writer: 'phone', epoch: 1, operationId: 'release' }), 12000)
    const pad = owned(released, 'pad', 21000)
    expect(onlineCursor(pad)).toBe(1000)
    expect(claim(pad).progress).toBe('initial+20*50')
  })

  it('requires the offline decision before any checkpoint', () => {
    const phone = owned()
    expect(() => prepareOnlineCheckpoint(phone, { writer: 'phone', epoch: 1, operationId: 'skip', progress: 'edited' }))
      .toThrow('offline_claim_required')
    const settled = snapshot(claim(phone), 13000)
    expect(onlineCursor(settled)).toBe(13000)
    const next = prepareOnlineCheckpoint(settled, { writer: 'phone', epoch: 1, operationId: 'tick', progress: 'new' })
    expect(next.revision).toBe(3)
    expect(next.cursorMs).toBe(13000)
  })

  it('never drops write latency or double-counts an unsettled live interval', () => {
    const phone = owned()
    const settled = snapshot(claim(phone), 13000)
    const heartbeat = snapshot(prepareOnlineCheckpoint(settled, {
      writer: 'phone', epoch: 1, operationId: 'heartbeat', progress: settled.envelope.progress,
    }), 13850)
    expect(onlineCursor(heartbeat)).toBe(13000)
    expect(onlineCheckpointWindow(heartbeat).elapsedMs).toBe(800)
    const ticked = snapshot(prepareOnlineCheckpoint(heartbeat, {
      writer: 'phone', epoch: 1, operationId: 'live', progress: 'advanced-800ms', elapsedMs: 800,
    }), 14620)
    // Fractional and in-flight time stay available for the next checkpoint.
    expect(onlineCursor(ticked)).toBe(13800)
    expect(onlineCheckpointWindow(ticked).elapsedMs).toBe(800)
    for (const invalid of [-100, 1, 900, 5001, Number.NaN]) {
      expect(() => prepareOnlineCheckpoint(ticked, {
        writer: 'phone', epoch: 1, operationId: 'invalid', progress: 'bad', elapsedMs: invalid,
      })).toThrow('invalid_live_interval')
    }
    const cleared = snapshot(releaseOnlineWriter(ticked, { writer: 'phone', epoch: 1, operationId: 'release' }), 15000)
    const next = owned(cleared, 'pad', 16000)
    expect(onlineCursor(next)).toBe(13800)
    expect(claim(next).claim).toEqual({ fromMs: 13800, toMs: 16000, percent: 50 })
  })

  it('resets only the exact active writer, fences old epoch and begins the new cursor at acknowledgement', () => {
    const proof = { sourceId: 'legacy', fingerprint: 'b'.repeat(64) }
    const migrated = snapshot(initializeOnlineEnvelope({ progress: 'old', operationId: 'init-reset', migrationProof: proof }), 1000)
    const phone = owned(migrated)
    const args = { writer: 'phone', epoch: 1, operationId: 'reset', progress: 'fresh' }
    expect(() => prepareOnlineReset(phone, args)).toThrow('offline_claim_required')
    const settled = snapshot(claim(phone), 13000)
    const reset = prepareOnlineReset(settled, args)
    expect(reset).toMatchObject({ progress: 'fresh', epoch: 2, revision: 3, cursorMs: null, operationKind: 'reset', migrationProof: proof })
    const committed = snapshot(reset, 15000)
    expect(onlineCursor(committed)).toBe(15000)
    expect(reconcileOnlineOperation(committed, reset)).toBe('committed')
    expect(() => prepareOnlineCheckpoint(committed, { writer: 'phone', epoch: 1, operationId: 'old-ad', progress: 'old' })).toThrow('stale_writer')
    expect(() => validateOnlineEnvelope({ ...reset, cursorMs: 13000 })).toThrow('invalid_online_save')
    const next = owned(committed, 'pad', 25000, true)
    expect(claim(next).claim).toEqual({ fromMs: 15000, toMs: 25000, percent: 50 })
  })

  it('requires full reward eligibility and never calculates a second payout from the committed claim', () => {
    const phone = owned()
    expect(() => claim(phone, { percent: 100 })).toThrow('reward_not_authorized')
    expect(claim(phone, { percent: 100, allowFull: true }).progress).toBe('initial+10*100')
    const settled = snapshot(claim(phone), 15000)
    expect(() => claim(settled)).toThrow('offline_claim_required')
    const released = snapshot(releaseOnlineWriter(settled, { writer: 'phone', epoch: 1, operationId: 'done' }), 16000)
    expect(claim(owned(released, 'pad', 25000)).progress).toBe('initial+10*50+10*50')
  })

  it('fences stale writers and requires a deliberate takeover on actual contention', () => {
    const phone = owned()
    expect(() => owned(phone, 'pad', 12000)).toThrow('another_device_active')
    const pad = owned(phone, 'pad', 12000, true)
    expect(pad.envelope.epoch).toBe(2)
    expect(() => claim(pad, { writer: 'phone', epoch: 1 })).toThrow('stale_writer')
    expect(claim(pad).progress).toBe('initial+11*50')
  })

  it('distinguishes lost acknowledgements, safe unchanged-state retry and superseded commands', () => {
    const phone = owned()
    const pending = claim(phone)
    expect(reconcileOnlineOperation(phone, pending)).toBe('retry_same_operation')
    const settled = snapshot(pending, 13000)
    expect(reconcileOnlineOperation(settled, pending)).toBe('committed')
    const later = snapshot(prepareOnlineCheckpoint(settled, {
      writer: 'phone', epoch: 1, operationId: 'tick', progress: 'new',
    }), 15000)
    expect(reconcileOnlineOperation(later, pending)).toBe('superseded')
    expect(reconcileOnlineOperation(snapshot({ ...pending, progress: 'altered' }, 13000), pending)).toBe('superseded')
  })

  it('rejects unsupported schema, invalid server time and unauthorized claims', () => {
    expect(() => validateOnlineEnvelope({ ...initial.envelope, format: 2 })).toThrow('invalid_online_save')
    expect(() => claim(snapshot({ ...owned().envelope, cursorMs: 21000 }, 11000))).toThrow('invalid_server_time')
    expect(() => claim(owned(), { percent: 75, allowFull: true })).toThrow('reward_not_authorized')
  })
})
