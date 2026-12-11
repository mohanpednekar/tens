import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useFactoryInversion } from 'components/FactoryInversion/useFactoryInversion'

const bridge = vi.hoisted(() => ({ read: vi.fn(), stop: vi.fn() }))
vi.mock('@capacitor/core', () => ({
  Capacitor: { getPlatform: () => 'ios' },
  registerPlugin: () => bridge,
}))

const until = milliseconds => act(async () => vi.advanceTimersByTimeAsync(milliseconds))

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['performance', 'setInterval', 'clearInterval', 'setTimeout', 'clearTimeout'] })
  bridge.read.mockReset()
  bridge.stop.mockResolvedValue({})
})
afterEach(() => { vi.useRealTimers() })

describe('native Factory inversion', () => {
  it('requires the actual iPad display to stay inverted and disallows a simulated bypass', async () => {
    const pose = { strictDisplay: true, motionAvailable: true, deviceUpsideDown: true, displayUpsideDown: false }
    bridge.read.mockImplementation(async () => ({ ...pose }))
    const onEarn = vi.fn()
    const { result, unmount } = renderHook(() => useFactoryInversion({ visible: true, epoch: 1, earned: false, onEarn }))
    await until(11_000)
    expect(result.current.control).toBeNull()
    expect(onEarn).not.toHaveBeenCalled()
    pose.displayUpsideDown = true
    await until(8000)
    pose.displayUpsideDown = false
    await until(400)
    pose.displayUpsideDown = true
    await until(9800)
    expect(onEarn).not.toHaveBeenCalled()
    await until(600)
    expect(onEarn).toHaveBeenCalledTimes(1)
    await until(12_000)
    expect(onEarn).toHaveBeenCalledTimes(1)
    unmount()
    expect(bridge.stop).toHaveBeenCalled()
  })

  it('accepts the physical pose with rotation locked on a phone, but never combines visits or progress slots', async () => {
    bridge.read.mockResolvedValue({
      strictDisplay: false, motionAvailable: true, deviceUpsideDown: true, displayUpsideDown: false,
    })
    const onEarn = vi.fn()
    const { rerender } = renderHook(
      props => useFactoryInversion({ ...props, earned: false, onEarn }),
      { initialProps: { visible: true, epoch: 1 } },
    )
    await until(7000)
    rerender({ visible: false, epoch: 1 })
    await until(8000)
    expect(onEarn).not.toHaveBeenCalled()
    rerender({ visible: true, epoch: 1 })
    await until(7000)
    rerender({ visible: true, epoch: 2 })
    await until(8000)
    expect(onEarn).not.toHaveBeenCalled()
    await until(2500)
    expect(onEarn).toHaveBeenCalledTimes(1)
  })
})
