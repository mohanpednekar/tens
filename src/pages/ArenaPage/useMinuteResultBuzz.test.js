import { renderHook } from '@testing-library/react'
import { playGameHaptic } from 'components/ManualGameFeedback/haptics'
import { useMinuteResultBuzz } from './useMinuteResultBuzz'

vi.mock('components/ManualGameFeedback/haptics', () => ({ playGameHaptic: vi.fn() }))

const render = initialProps =>
  renderHook(({ finished, pulse, enabled }) => useMinuteResultBuzz(finished, pulse, enabled), {
    initialProps,
    reactStrictMode: true,
  })

afterEach(() => vi.clearAllMocks())

it('buzzes once when the round finishes, not again on a settings change', () => {
  const hook = render({ finished: false, pulse: null, enabled: true })
  expect(playGameHaptic).not.toHaveBeenCalled()
  hook.rerender({ finished: true, pulse: 'win', enabled: true })
  expect(playGameHaptic).toHaveBeenCalledTimes(1)
  expect(playGameHaptic).toHaveBeenCalledWith('win')
  hook.rerender({ finished: true, pulse: 'win', enabled: false })
  hook.rerender({ finished: true, pulse: 'win', enabled: true })
  expect(playGameHaptic).toHaveBeenCalledTimes(1)
})

it('stays quiet when mounted onto a finished round', () => {
  render({ finished: true, pulse: 'loss', enabled: true })
  expect(playGameHaptic).not.toHaveBeenCalled()
})

it('buzzes again for the next round', () => {
  const hook = render({ finished: false, pulse: null, enabled: true })
  hook.rerender({ finished: true, pulse: 'tie', enabled: true })
  hook.rerender({ finished: false, pulse: null, enabled: true })
  hook.rerender({ finished: true, pulse: 'loss', enabled: true })
  expect(playGameHaptic.mock.calls).toEqual([['tie'], ['loss']])
})

it('plays nothing when haptics are off, nobody won, or the page is hidden', () => {
  const off = render({ finished: false, pulse: null, enabled: false })
  off.rerender({ finished: true, pulse: 'win', enabled: false })
  const none = render({ finished: false, pulse: null, enabled: true })
  none.rerender({ finished: true, pulse: null, enabled: true })
  const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
  const away = render({ finished: false, pulse: null, enabled: true })
  away.rerender({ finished: true, pulse: 'win', enabled: true })
  hidden.mockRestore()
  expect(playGameHaptic).not.toHaveBeenCalled()
})
