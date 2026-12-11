import { act, cleanup, render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { createInitialGameState, getPurgeGoalBits } from 'game/engine'
import { MONEY_ID } from 'game/layers'
import { buildTheme } from 'theme/tokens'

const shoulders = vi.hoisted(() => ({ value: null }))
const scrollPast = vi.hoisted(() => ({ spy: null }))
vi.mock('pages/MainPage/balancesLayout', async importOriginal => {
  const original = await importOriginal()
  scrollPast.spy = vi.fn(original.scrollPastBalances)
  return { ...original, scrollPastBalances: (...args) => scrollPast.spy(...args), useNotchShoulders: () => shoulders.value }
})

const { default: MainPage } = await import('pages/MainPage')

let observers
let scrollTo

beforeEach(() => {
  localStorage.clear()
  observers = []
  globalThis.IntersectionObserver = class {
    constructor(callback) { this.callback = callback; this.targets = []; observers.push(this) }
    observe(target) { this.targets.push(target) }
    unobserve() {}
    disconnect() {}
  }
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => { callback(0); return 1 })
  scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  shoulders.value = null
  scrollPast.spy.mockClear()
})

afterEach(() => {
  cleanup() // unmount before restoring real timers (CLAUDE.md Testing)
  delete globalThis.IntersectionObserver
  vi.restoreAllMocks()
  vi.useRealTimers()
})

const stateWith = purgeCount => {
  const initial = createInitialGameState()
  return {
    ...initial,
    intro: { ...initial.intro, mainGameUnlocked: true },
    purge: { ...initial.purge, count: purgeCount, points: 5 },
  }
}

const withMoneyAtGoal = state => ({ ...state, resources: { ...state.resources, [MONEY_ID]: getPurgeGoalBits(state) } })

const renderPage = state => render(
  <ThemeProvider theme={buildTheme('dark')}>
    <MainPage game={{ state, actions: {} }} showOfflineProgress={false} showMission={false} />
  </ThemeProvider>,
)

const pin = () => {
  vi.useFakeTimers()
  const sentinelObservers = observers.filter(observer => observer.targets.some(target => !target.dataset.tierId))
  act(() => { sentinelObservers.forEach(observer => observer.callback([{ isIntersecting: false, target: observer.targets[0] }])) })
  act(() => { vi.advanceTimersByTime(60) })
}

const balancesBar = () => screen.getByLabelText('money display').closest('[data-layout]')

describe('default scroll position', () => {
  test.each([
    [9, false],
    [10, true],
  ])('%i Purges → opens scrolled: %s', (count, scrolled) => {
    renderPage(stateWith(count))
    expect(scrollTo).toHaveBeenCalledTimes(scrolled ? 1 : 0)
  })

  test('opens already compact, flush at the top of the notch shoulders', () => {
    shoulders.value = { height: 59, gap: 140 }
    renderPage(stateWith(10))
    expect(balancesBar()).toHaveAttribute('data-layout', 'shoulders')
    expect(scrollPast.spy.mock.calls[0][2]).toBe(0)
  })

  test('pins below the purge reminder bar when production is frozen', () => {
    shoulders.value = { height: 59, gap: 140 }
    renderPage(withMoneyAtGoal(stateWith(10)))
    expect(balancesBar()).toHaveAttribute('data-layout', 'cards')
    expect(scrollPast.spy.mock.calls[0][2]).toBe(60)
  })

  test('only once on mount, not again after a later Purge', () => {
    const { rerender } = renderPage(stateWith(10))
    rerender(
      <ThemeProvider theme={buildTheme('dark')}>
        <MainPage game={{ state: stateWith(11), actions: {} }} showOfflineProgress={false} showMission={false} />
      </ThemeProvider>,
    )
    expect(scrollTo).toHaveBeenCalledTimes(1)
  })
})

describe('notch shoulders', () => {
  test('pinned balances use the shoulders and drop the speed text', () => {
    shoulders.value = { height: 59, gap: 140 }
    const state = { ...stateWith(3), prestigeSpeedBonusUnlocked: true }
    renderPage(state)
    expect(balancesBar()).toHaveAttribute('data-layout', 'full')
    expect(screen.getByLabelText('purge points display')).toHaveTextContent(/production speed/)
    pin()
    expect(balancesBar()).toHaveAttribute('data-layout', 'shoulders')
    expect(screen.getByLabelText('purge points display')).not.toHaveTextContent(/production speed/)
  })

  test('PP still works as the Purge button in the shoulders', () => {
    shoulders.value = { height: 59, gap: 140 }
    const initial = stateWith(3)
    renderPage(withMoneyAtGoal({ ...initial, purge: { ...initial.purge, unboundedUnlocked: true } }))
    pin()
    expect(balancesBar()).toHaveAttribute('data-layout', 'shoulders')
    expect(screen.getByRole('button', { name: 'purge points display' })).toBeInTheDocument()
  })

  test('plain screens keep the two cards', () => {
    renderPage(stateWith(3))
    pin()
    expect(balancesBar()).toHaveAttribute('data-layout', 'cards')
  })

  test('the first run, with no PP balance yet, keeps the card', () => {
    shoulders.value = { height: 59, gap: 140 }
    renderPage(stateWith(0))
    pin()
    expect(balancesBar()).toHaveAttribute('data-layout', 'cards')
  })
})
