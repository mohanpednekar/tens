import { act, cleanup, render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { createInitialGameState, getPurgeGoalBits } from 'game/engine'
import { MONEY_ID } from 'game/layers'
import { buildTheme } from 'theme/tokens'

const scrollPast = vi.hoisted(() => ({ spy: null }))
vi.mock('pages/MainPage/balancesLayout', async importOriginal => {
  const original = await importOriginal()
  scrollPast.spy = vi.fn(original.scrollPastBalances)
  return { ...original, scrollPastBalances: (...args) => scrollPast.spy(...args) }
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

const renderPage = (state, props = {}) => render(
  <ThemeProvider theme={buildTheme('dark')}>
    <MainPage game={{ state, actions: {} }} showOfflineProgress={false} showMission={false} {...props} />
  </ThemeProvider>,
)

const balanceIntersection = (bottom, intersectionRatio) => {
  const sentinelObservers = observers.filter(observer => observer.targets.some(target => !target.dataset.tierId))
  act(() => {
    sentinelObservers.forEach(observer => observer.callback([{
      target: observer.targets[0],
      rootBounds: { top: 0 },
      boundingClientRect: { bottom },
      intersectionRatio,
    }]))
  })
}

const pin = () => balanceIntersection(-1, 0)

const balancesBar = () => screen.getByLabelText(/^money display:/i).closest('[data-layout]')

describe('default scroll position', () => {
  test.each([
    [9, false],
    [10, true],
  ])('%i Purges → opens scrolled: %s', (count, scrolled) => {
    renderPage(stateWith(count))
    expect(scrollTo).toHaveBeenCalledTimes(scrolled ? 1 : 0)
  })

  test('opens with compact cards below the reserved safe area', () => {
    renderPage(stateWith(10))
    expect(balancesBar()).toHaveAttribute('data-layout', 'cards')
    expect(scrollPast.spy.mock.calls[0][2]).toBe(0)
  })

  test('pins below the purge reminder bar when production is frozen', () => {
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

describe('pinned Factory cards', () => {
  test('ignores a partly visible marker until it fully crosses, in either direction', () => {
    renderPage(stateWith(3))
    balanceIntersection(200, 0) // A marker below the window is not pinned.
    expect(balancesBar()).toHaveAttribute('data-layout', 'full')
    balanceIntersection(8, 0.5)
    expect(balancesBar()).toHaveAttribute('data-layout', 'full')
    pin()
    expect(balancesBar()).toHaveAttribute('data-layout', 'cards')
    balanceIntersection(8, 0.5)
    expect(balancesBar()).toHaveAttribute('data-layout', 'cards')
    balanceIntersection(17, 1)
    expect(balancesBar()).toHaveAttribute('data-layout', 'full')
  })

  test('pinned balances retain the speed bonus text', () => {
    const state = { ...stateWith(3), prestigeSpeedBonusUnlocked: true }
    renderPage(state)
    expect(balancesBar()).toHaveAttribute('data-layout', 'full')
    expect(screen.getByLabelText('purge points display')).toHaveTextContent(/production speed/)
    pin()
    expect(balancesBar()).toHaveAttribute('data-layout', 'cards')
    expect(screen.getByLabelText('purge points display')).toHaveTextContent(/production speed/)
  })

  test('PP still works as the Purge button in the compact cards', () => {
    const initial = stateWith(3)
    renderPage(withMoneyAtGoal({ ...initial, purge: { ...initial.purge, unboundedUnlocked: true } }))
    pin()
    expect(balancesBar()).toHaveAttribute('data-layout', 'cards')
    expect(screen.getByRole('button', { name: 'purge points display' })).toBeInTheDocument()
  })

  test('the first run, with no PP balance yet, keeps the card', () => {
    renderPage(stateWith(0))
    pin()
    expect(balancesBar()).toHaveAttribute('data-layout', 'cards')
  })
})

describe('Factory with notch balances', () => {
  test('keeps full balance details in flow without jumping to the compact strip', () => {
    renderPage(stateWith(10), { hasNotchBalances: true })
    expect(scrollTo).not.toHaveBeenCalled()
    pin()
    expect(balancesBar()).toHaveAttribute('data-layout', 'full')
    expect(balancesBar()).not.toHaveStyle({ position: 'sticky' })
    const money = screen.getByRole('button', { name: /^money display:/i })
    act(() => money.click())
    expect(screen.getByRole('list', { name: 'global production multipliers' })).toBeVisible()
  })

  test('restores the sticky fallback when the notch strip is no longer visible', () => {
    const state = stateWith(3)
    const { rerender } = renderPage(state, { hasNotchBalances: true })
    rerender(
      <ThemeProvider theme={buildTheme('dark')}>
        <MainPage game={{ state, actions: {} }} showOfflineProgress={false} showMission={false} />
      </ThemeProvider>,
    )
    pin()
    expect(balancesBar()).toHaveAttribute('data-layout', 'cards')
    expect(balancesBar()).toHaveStyle({ position: 'sticky' })
  })
})
