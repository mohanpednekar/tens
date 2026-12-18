import { beforeEach, describe, expect, it, vi } from 'vitest'
import { PLAYER_ID_STORAGE_KEY, getOrCreatePlayerId } from 'services/errorReporting/playerId'

const memoryStorage = (initial = {}) => {
  const data = new Map(Object.entries(initial))
  return {
    getItem: vi.fn(key => (data.has(key) ? data.get(key) : null)),
    setItem: vi.fn((key, value) => data.set(key, String(value))),
  }
}

describe('anonymous error-reporting player ID', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('creates a random 128-bit hex ID once and keeps it in local storage', () => {
    const id = getOrCreatePlayerId()
    expect(id).toMatch(/^[0-9a-f]{32}$/)
    expect(localStorage.getItem(PLAYER_ID_STORAGE_KEY)).toBe(id)
    expect(getOrCreatePlayerId()).toBe(id)
  })

  it('gives different installs different IDs', () => {
    const a = getOrCreatePlayerId({ storage: memoryStorage() })
    const b = getOrCreatePlayerId({ storage: memoryStorage() })
    expect(a).not.toBe(b)
  })

  it.each(['', 'not-hex', 'A'.repeat(32), 'a'.repeat(31), '{"id":"x"}'])('replaces a malformed stored value %j', stored => {
    const storage = memoryStorage({ [PLAYER_ID_STORAGE_KEY]: stored })
    const id = getOrCreatePlayerId({ storage })
    expect(id).toMatch(/^[0-9a-f]{32}$/)
    expect(storage.setItem).toHaveBeenCalledWith(PLAYER_ID_STORAGE_KEY, id)
  })

  it('still returns an ID for this page load when storage is blocked', () => {
    const storage = { getItem: () => { throw new Error('denied') }, setItem: () => { throw new Error('denied') } }
    expect(getOrCreatePlayerId({ storage })).toMatch(/^[0-9a-f]{32}$/)
    expect(getOrCreatePlayerId({ storage: null })).toMatch(/^[0-9a-f]{32}$/)
  })

  it('returns null, storing nothing, without a secure random source', () => {
    const storage = memoryStorage()
    expect(getOrCreatePlayerId({ storage, cryptoApi: null })).toBeNull()
    expect(storage.setItem).not.toHaveBeenCalled()
  })
})
