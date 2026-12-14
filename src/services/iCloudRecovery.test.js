import { describe, expect, it } from 'vitest'
import { chooseICloudProgress, iCloudRecoveryOptions, iCloudSnapshotAgreement, summarizeICloudProgress } from './iCloudRecovery'

describe('iCloud progression decisions', () => {
  it('keeps a Reboot even with less PP, less data, and less foreground time', () => {
    expect(chooseICloudProgress(
      { era: { count: 1 }, purge: { points: 0 }, activePlaySeconds: 10 },
      { era: { count: 0 }, purge: { count: 12, points: 10_000 }, activePlaySeconds: 200 },
    )).toBe('local_ahead')
  })
  it('uses the last reached Foundry capacity and earned milestones rather than spendable balances', () => {
    expect(chooseICloudProgress(
      { intro: { capacity: 8, foundryResetCaps: { capacity: 10_000 } }, achievements: { earned: { first: true } } },
      { intro: { capacity: 256 }, resources: { base: 200_000 }, activePlaySeconds: 100 },
    )).toBe('local_ahead')
  })
  it('uses actual foreground play when each copy has distinct durable progress', () => {
    const local = { challenges: { completed: { one: true } }, activePlaySeconds: 123 }
    const cloud = { achievements: { earned: { two: true } }, activePlaySeconds: 100 }
    expect(chooseICloudProgress(local, cloud)).toBe('local_ahead')
    expect(chooseICloudProgress({ ...local, activePlaySeconds: 100 }, cloud)).toBe('cloud_ahead')
  })
  it('counts Problem results and Sprint wins, but not attempts without a score', () => {
    expect(chooseICloudProgress(
      { hackathon: { problems: { '2026-12-14': { attempts: 1, bestPoints: 100 } } } },
      { hackathon: { problems: { '2026-12-14': { attempts: 9, bestPoints: 0 } } }, activePlaySeconds: 500 },
    )).toBe('local_ahead')
    expect(chooseICloudProgress(
      { daily: { results: { week: { one: { won: false, attempts: 7 } } } } },
      { daily: { results: { week: { one: { won: true, attempts: 1 } } } } },
    )).toBe('cloud_ahead')
  })
  it('describes achieved progress without counting unsuccessful attempts or rank', () => {
    expect(summarizeICloudProgress({
      purge: { count: 3, points: 20 }, era: { count: 1 },
      challenges: { completed: { one: true, two: false } },
      hackathon: { problems: { solved: { bestPoints: 15 }, attempted: { attempts: 7 } }, rank: 1 },
    })).toMatchObject({ purges: 3, purgePoints: 20, reboots: 1, challenges: 1, problems: 1, sprints: 0 })
  })
  it('never favors a newer-looking clock or a larger spendable balance', () => {
    expect(chooseICloudProgress({ savedAt: 9000, purge: { points: 100 } }, { savedAt: 1000 })).toBe('cloud_ahead')
  })
  it('assumes devices offline for more than a week agree without treating a returning device as settled', () => {
    const now = Date.UTC(2026, 11, 14, 12)
    const day = 86400000
    const verified = { version: 'same', agreedSince: now - 8 * day, lastSeen: now - day }
    const offline = { version: 'different', agreedSince: now - 8 * day, lastSeen: now - 7 * day - 1 }
    expect(iCloudSnapshotAgreement([verified, offline], 'same', now)).toEqual({ activeCount: 1, settled: true })
    expect(iCloudSnapshotAgreement([verified, { ...offline, lastSeen: now }], 'same', now)).toEqual({
      activeCount: 2, settled: false,
    })
    expect(iCloudSnapshotAgreement([{ ...verified, lastSeen: now - 7.5 * day }], 'same', now,
      new Date(now - 8 * day).toISOString())).toEqual({ activeCount: 0, settled: true })
    expect(iCloudSnapshotAgreement(null, 'same', now).settled).toBe(false)
  })
  it('hides only the week-old regular slot after agreement, retaining protected forks', () => {
    const now = Date.UTC(2026, 11, 14, 12)
    const [fork, week] = ['previous-device', '168-0'].map(key => ({
      key, savedAt: new Date(now - 169 * 3_600_000).toISOString(), schemaVersion: 4, version: key,
    }))
    const entries = iCloudRecoveryOptions([fork, week], 4, now, { settled: true })
    expect(entries.map(row => row.id)).toEqual([1, 4, 12, 24, 'previous-device'])
    expect(entries.at(-1).copy).toEqual(fork)
  })
  it('uses only real, compatible checkpoints old enough for the requested time', () => {
    const now = Date.UTC(2026, 11, 14, 12)
    const entry = (key, hoursAgo, schemaVersion = 4) => ({
      key, savedAt: new Date(now - hoursAgo * 3_600_000).toISOString(), schemaVersion, version: key,
    })
    const rows = iCloudRecoveryOptions([
      entry('1-0', 0.5), entry('1-1', 1.2), entry('4-0', 4.1, 5), entry('24-0', 25),
      entry('previous-device', 0.2), entry('168-0', 180),
    ], 4, now)
    expect(rows.map(r => r.copy?.key ?? null)).toEqual(['1-1', null, null, '24-0', '168-0', 'previous-device'])
  })
})
