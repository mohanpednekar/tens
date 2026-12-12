import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import { createInitialGameState, getPoolCapacityUnlockThresholdBits, getTierCost } from 'game/engine'
import { BITS_PER_BYTE, DISK_ARRAY_LADDER_CAP, INTRO_DISK_UNLOCK_CAPACITY, TIER_DEFINITIONS } from 'game/layers'
import ByteFoundryPage, { getProvisioningPoolIndex } from '.'

// iPad single screen, Phase 3: on a wide landscape iPad the open pool reads in a side panel.
// One pool is always open there, and by default it is the pool whose disk is being provisioned.
const setViewport = (width, height) => {
  Object.defineProperty(window, 'innerWidth', { value: width, configurable: true })
  Object.defineProperty(window, 'innerHeight', { value: height, configurable: true })
}

const originalRect = HTMLElement.prototype.getBoundingClientRect
beforeEach(() => {
  setViewport(1133, 744)
  HTMLElement.prototype.getBoundingClientRect = function getBoundingClientRect() {
    return this.querySelector?.(':scope > [data-side-panel]') ? { width: 1077, height: 744, top: 0, left: 0, right: 1077, bottom: 744 } : originalRect.call(this)
  }
})

afterEach(() => {
  cleanup()
  HTMLElement.prototype.getBoundingClientRect = originalRect
})

const bank = getTierCost(TIER_DEFINITIONS[0], 1) * BITS_PER_BYTE
const twoPools = intro => {
  const base = createInitialGameState()
  return {
    state: {
      ...base,
      intro: {
        ...base.intro,
        mainGameUnlocked: true,
        bits: 0,
        capacity: 1024 * 1024 * BITS_PER_BYTE,
        byteCreated: true,
        unlockedDiskSteps: 30,
        disksBuiltTotal: { [bank]: DISK_ARRAY_LADDER_CAP, [bank * 10]: DISK_ARRAY_LADDER_CAP, [bank * 100]: DISK_ARRAY_LADDER_CAP },
        ...intro,
      },
    },
    actions: new Proxy({}, { get: () => () => {} }),
    dismissOfflineProgress: () => {},
    claimOfflineAdReward: () => {},
    offlineProgress: null,
  }
}
const ui = (game, tabletSinglePage = true) => <ThemeProvider><ByteFoundryPage game={game} tabletSinglePage={tabletSinglePage} /></ThemeProvider>

test('the largest pool is open in the panel when no disk is being provisioned, and it cannot be closed', () => {
  const game = twoPools({ unlockedDiskSteps: 3 })
  expect(getProvisioningPoolIndex(game.state)).toBeNull()
  render(ui(game))
  const panel = screen.getByRole('complementary', { name: `${TIER_DEFINITIONS[1].symbol} Pool` })
  expect(screen.getByRole('button', { name: 'pool 2 details' })).toHaveAttribute('aria-expanded', 'true')
  expect(within(panel).queryByRole('button', { name: /close/i })).toBeNull()
  fireEvent.keyDown(panel, { key: 'Escape' })
  expect(screen.getByRole('complementary', { name: `${TIER_DEFINITIONS[1].symbol} Pool` })).toBeInTheDocument()

  fireEvent.click(screen.getByRole('button', { name: 'pool 1 details' }))
  expect(screen.getByRole('complementary', { name: `${TIER_DEFINITIONS[0].symbol} Pool` })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'pool 2 details' })).toHaveAttribute('aria-expanded', 'false')
  // Tapping the open pool again keeps it open: one pool stays open at all times.
  fireEvent.click(screen.getByRole('button', { name: 'pool 1 details' }))
  expect(screen.getByRole('complementary', { name: `${TIER_DEFINITIONS[0].symbol} Pool` })).toBeInTheDocument()
})

test('the pool whose disk waits to be provisioned opens by default', () => {
  const game = twoPools()
  expect(getProvisioningPoolIndex(game.state)).toBe(2)
  render(ui(game))
  expect(screen.getByRole('button', { name: 'pool 2 details' })).toHaveAttribute('aria-expanded', 'true')
})

test('the pool with a disk being provisioned opens by default, even when it is not the largest', () => {
  const game = twoPools({ diskBuild: { size: bank * 10, remainingSeconds: 5, totalSeconds: 10 } })
  expect(getProvisioningPoolIndex(game.state)).toBe(1)
  render(ui(game))
  expect(screen.getByRole('complementary', { name: `${TIER_DEFINITIONS[0].symbol} Pool` })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'pool 1 details' })).toHaveAttribute('aria-expanded', 'true')
})

test('portrait keeps pools expanding in place, with the panel pool still open', async () => {
  render(ui(twoPools()))
  fireEvent.click(screen.getByRole('button', { name: 'pool 1 details' }))
  act(() => {
    setViewport(744, 1133)
    window.dispatchEvent(new Event('resize'))
  })
  await act(() => new Promise(resolve => setTimeout(resolve, 30)))
  expect(screen.queryByRole('complementary')).toBeNull()
  expect(screen.getByRole('button', { name: 'collapse pool 1' })).toHaveAttribute('aria-expanded', 'true')
  expect(screen.getByRole('button', { name: 'expand pool 2' })).toHaveAttribute('aria-expanded', 'false')
})

test('off iPad single screen, pools expand in place with no panel', () => {
  render(ui(twoPools(), false))
  expect(screen.queryByRole('complementary')).toBeNull()
  expect(screen.getByRole('button', { name: 'collapse pool 2' })).toBeInTheDocument()
})

test('a pool the panel opened by itself is not kept as a pick, so the panel follows provisioning', async () => {
  const rotate = async (width, height) => {
    act(() => {
      setViewport(width, height)
      window.dispatchEvent(new Event('resize'))
    })
    await act(() => new Promise(resolve => setTimeout(resolve, 30)))
  }
  const { rerender } = render(ui(twoPools({ diskBuild: { size: bank * 10, remainingSeconds: 5, totalSeconds: 10 } })))
  expect(screen.getByRole('complementary', { name: `${TIER_DEFINITIONS[0].symbol} Pool` })).toBeInTheDocument()
  await rotate(744, 1133)
  rerender(ui(twoPools()))
  await rotate(1133, 744)
  expect(screen.getByRole('complementary', { name: `${TIER_DEFINITIONS[1].symbol} Pool` })).toBeInTheDocument()

  // A pool the player picks stays picked.
  fireEvent.click(screen.getByRole('button', { name: 'pool 1 details' }))
  await rotate(744, 1133)
  await rotate(1133, 744)
  expect(screen.getByRole('complementary', { name: `${TIER_DEFINITIONS[0].symbol} Pool` })).toBeInTheDocument()
})

const poolName = index => `${TIER_DEFINITIONS[index - 1].symbol} Pool`
const threePools = intro => twoPools({ capacity: getPoolCapacityUnlockThresholdBits(3), ...intro })
const building = { diskBuild: { size: bank * 10, remainingSeconds: 5, totalSeconds: 10 } }

test('the wide panel moves with provisioning while it is open, without a rotation', () => {
  const first = twoPools(building)
  const { rerender } = render(ui(first))
  expect(screen.getByRole('complementary', { name: poolName(1) })).toBeInTheDocument()
  const next = twoPools()
  expect(getProvisioningPoolIndex(next.state)).toBe(2)
  rerender(ui(next))
  expect(screen.getByRole('complementary', { name: poolName(2) })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'pool 1 details' })).toHaveAttribute('aria-expanded', 'false')
})

test('a pool appearing keeps the player\'s pick in the panel', () => {
  const { rerender } = render(ui(twoPools({ unlockedDiskSteps: 3 })))
  fireEvent.click(screen.getByRole('button', { name: 'pool 1 details' }))
  const more = threePools({ unlockedDiskSteps: 3 })
  expect(getProvisioningPoolIndex(more.state)).toBeNull()
  rerender(ui(more))
  expect(screen.getByRole('button', { name: 'pool 3 details' })).toBeInTheDocument()
  expect(screen.getByRole('complementary', { name: poolName(1) })).toBeInTheDocument()
})

test('a pool appearing keeps the provisioning pool in the panel', () => {
  const { rerender } = render(ui(twoPools(building)))
  const more = threePools(building)
  expect(getProvisioningPoolIndex(more.state)).toBe(1)
  rerender(ui(more))
  expect(screen.getByRole('button', { name: 'pool 3 details' })).toBeInTheDocument()
  expect(screen.getByRole('complementary', { name: poolName(1) })).toBeInTheDocument()
})

test('a pool going away keeps the provisioning pool in the panel', () => {
  const { rerender } = render(ui(threePools(building)))
  expect(screen.getByRole('complementary', { name: poolName(1) })).toBeInTheDocument()
  rerender(ui(twoPools(building)))
  expect(screen.queryByRole('button', { name: 'pool 3 details' })).toBeNull()
  expect(screen.getByRole('complementary', { name: poolName(1) })).toBeInTheDocument()
})

test('when the picked pool goes away, the panel falls back to provisioning, then the largest pool', () => {
  const { rerender } = render(ui(threePools({ unlockedDiskSteps: 3 })))
  fireEvent.click(screen.getByRole('button', { name: 'pool 3 details' }))
  rerender(ui(twoPools({ unlockedDiskSteps: 3 })))
  expect(screen.getByRole('complementary', { name: poolName(2) })).toBeInTheDocument()
  // The old pick doesn't come back with the pool.
  rerender(ui(threePools(building)))
  expect(screen.getByRole('complementary', { name: poolName(1) })).toBeInTheDocument()
})

test('before the Factory unlock or before storage, pools have no panel', () => {
  const { rerender } = render(ui(twoPools({ mainGameUnlocked: false })))
  expect(screen.queryByRole('complementary')).toBeNull()
  rerender(ui(twoPools({ capacity: INTRO_DISK_UNLOCK_CAPACITY - 1 })))
  expect(screen.queryByRole('complementary')).toBeNull()
})

test('tapping the pool the panel chose keeps it there when provisioning moves on', () => {
  const { rerender } = render(ui(twoPools(building)))
  fireEvent.click(screen.getByRole('button', { name: 'pool 1 details' }))
  rerender(ui(twoPools(building)))
  rerender(ui(twoPools()))
  expect(screen.getByRole('complementary', { name: poolName(1) })).toBeInTheDocument()
})

test('while a disk is provisioning, the Data Stream and Provision Disk sit side by side in a row above the pools', () => {
  const { container, rerender } = render(ui(twoPools(building)))
  const top = container.querySelector('[data-side-panel-top]')
  const stream = screen.getByRole('region', { name: 'Data Stream' })
  const provision = screen.getByRole('region', { name: 'Provision Disk' })
  expect(top).toContainElement(stream)
  expect(top).toContainElement(provision)
  expect(top).toContainElement(screen.getByRole('heading', { name: 'Byte Foundry' }))
  expect(stream).toHaveAttribute('data-side-panel-top-pair')
  expect(provision).toHaveAttribute('data-side-panel-top-pair')
  expect(top).not.toContainElement(screen.getByRole('button', { name: 'pool 1 details' }))

  // With nothing provisioning they go back to the page's column, the same nodes.
  rerender(ui(twoPools({ unlockedDiskSteps: 3 })))
  expect(getProvisioningPoolIndex(twoPools({ unlockedDiskSteps: 3 }).state)).toBeNull()
  expect(top).toBeEmptyDOMElement()
  const main = container.querySelector('[data-side-panel-main]')
  expect(main).toContainElement(stream)
  expect(screen.getByRole('region', { name: 'Data Stream' })).toBe(stream)
})

test('the offline notice stays first in reading order when the top row is lifted', () => {
  const game = { ...twoPools(building), offlineProgress: { elapsedRealSeconds: 600, effectiveSeconds: 600 } }
  const { container } = render(ui(game))
  const top = container.querySelector('[data-side-panel-top]')
  const notice = screen.getByLabelText('offline progress notice')
  const stream = screen.getByRole('region', { name: 'Data Stream' })
  expect(top).toContainElement(notice)
  expect(notice.compareDocumentPosition(stream) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  expect(notice.compareDocumentPosition(screen.getByRole('heading', { name: 'Byte Foundry' })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})

test('in portrait and off iPad the Data Stream and Provision Disk stay in the column while provisioning', async () => {
  const { container, unmount } = render(ui(twoPools(building), false))
  expect(container.querySelector('[data-side-panel-top]')).toBeNull()
  expect(container.querySelector('[data-side-panel-main]')).toContainElement(screen.getByRole('region', { name: 'Provision Disk' }))
  unmount()
  render(ui(twoPools(building)))
  const stream = screen.getByRole('region', { name: 'Data Stream' })
  act(() => {
    setViewport(744, 1133)
    window.dispatchEvent(new Event('resize'))
  })
  await act(() => new Promise(resolve => setTimeout(resolve, 30)))
  expect(document.querySelector('[data-side-panel-top]')).toBeNull()
  expect(screen.getByRole('region', { name: 'Data Stream' })).toBe(stream)
  expect(stream.isConnected).toBe(true)
})

test('a focused Provision Disk keeps focus when provisioning starts and stops', () => {
  const idle = { diskBuildQueued: false, disksBuiltTotal: {}, unlockedDiskSteps: 1 }
  const armed = { ...idle, diskBuildQueued: true }
  expect(getProvisioningPoolIndex(twoPools(idle).state)).toBeNull()
  const { container, rerender } = render(ui(twoPools(idle)))
  const provision = screen.getByRole('region', { name: 'Provision Disk' })
  const button = within(provision).getAllByRole('button')[0]
  button.focus()
  expect(document.activeElement).toBe(button)
  // Armed: a disk waits to be provisioned and the button stays enabled.
  expect(getProvisioningPoolIndex(twoPools(armed).state)).toBe(1)
  rerender(ui(twoPools(armed)))
  expect(container.querySelector('[data-side-panel-top]')).toContainElement(button)
  expect(document.activeElement).toBe(button)
  rerender(ui(twoPools(idle)))
  expect(container.querySelector('[data-side-panel-main]')).toContainElement(button)
  expect(document.activeElement).toBe(button)
})
