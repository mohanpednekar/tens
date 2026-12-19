import { describe, expect, it, vi } from 'vitest'
import { requestAdultAccess } from './ageAccess'

describe('local platform age gate', () => {
  it('does not query an unsupported provider', async () => {
    const ask = vi.fn()
    expect(await requestAdultAccess(() => false, ask)).toBe(false)
    expect(ask).not.toHaveBeenCalled()
  })

  it.each([undefined, {}, { confirmedAdult: false }, { confirmedAdult: 'true' }, { lowerBound: 18, declaration: 'selfDeclared' }])(
    'denies any non-positive platform response', async response => {
      expect(await requestAdultAccess(() => true, async () => response)).toBe(false)
    },
  )

  it('allows the explicit normalized native decision and fails closed on an error', async () => {
    expect(await requestAdultAccess(() => true, async () => ({ confirmedAdult: true }))).toBe(true)
    expect(await requestAdultAccess(() => true, async () => { throw new Error('Unavailable') })).toBe(false)
  })
})
