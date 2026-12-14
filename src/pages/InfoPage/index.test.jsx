import { afterEach, vi } from 'vitest'
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { createInitialGameState } from 'game/engine'
import { MONEY_ID, PURGE_THRESHOLD } from 'game/layers'
import { buildTheme } from 'theme/tokens'
import InfoPage, { MANUAL_SECTION_REVEALS } from '.'

const renderManual = state => render(<ThemeProvider theme={buildTheme('dark')}><InfoPage game={{ state }} /></ThemeProvider>)
const topic = name => screen.getByRole('button', { name: new RegExp(`^${name} topic$`, 'i') })

// A save that has reached every layer, so every Manual topic is revealed.
const lateGame = () => {
  const initial = createInitialGameState()
  return {
    ...initial,
    intro: { ...initial.intro, mainGameUnlocked: true, computeMergePageUnlocked: true },
    purchased: { tier01: 1, tier10: 1 },
    purge: { ...initial.purge, count: 3, points: 0 },
    computeFlops: { ...initial.computeFlops, pageUnlocked: true },
    era: { count: 1 },
  }
}

describe('InfoPage (Manual) progressive reveal', () => {
  test('a fresh save lists only the start-of-game topics, collapsed, with no count of hidden ones', () => {
    renderManual(createInitialGameState())
    for (const name of ['Overview', 'Byte Foundry', 'Sleep mode']) {
      expect(topic(name)).toHaveAttribute('aria-expanded', 'false')
    }
    for (const label of ['milestones section', 'storage section', 'power section', 'compute flops section', 'prestige section', 'reboot section']) {
      expect(screen.queryByLabelText(label)).not.toBeInTheDocument()
    }
    expect(screen.queryByText(/more topics/i)).not.toBeInTheDocument()
    // Always-visible topics hold back bullets about later mechanics.
    fireEvent.click(topic('Overview'))
    expect(screen.getByLabelText('overview section')).not.toHaveTextContent(/Buy max|Overflow mode/)
    fireEvent.click(topic('Sleep mode'))
    expect(screen.getByLabelText('sleep mode section')).not.toHaveTextContent(/PP/)
    // Collapsed: no body text until the heading is clicked.
    expect(screen.getByLabelText('byte foundry section')).not.toHaveTextContent(/forced priority/i)
  })

  test('troubleshooting uses the same game and backup labels as Settings', () => {
    renderManual(createInitialGameState())
    fireEvent.click(topic('Overview'))
    const overview = screen.getByLabelText('overview section')
    fireEvent.click(within(overview).getByRole('button', { name: 'Troubleshooting subtopic' }))
    expect(overview).toHaveTextContent('Settings → Saved Progress → Game slots')
    expect(overview).toHaveTextContent('Settings → Back up progress → Download file')
    expect(overview).not.toHaveTextContent(/\bsaves?\b/i)
  })

  test('every topic is revealed once its layer is reached, and only the heading toggles it', () => {
    renderManual(lateGame())
    for (const label of Object.keys(MANUAL_SECTION_REVEALS)) {
      expect(screen.getByLabelText(label)).toBeInTheDocument()
    }
    fireEvent.click(topic('Prestige ladder'))
    expect(screen.getByLabelText('prestige ladder section')).toHaveTextContent(/Purge/)
    expect(screen.getByLabelText('prestige ladder section')).not.toHaveTextContent(/the Production speed bonus/i)
    fireEvent.click(topic('Compute'))
    expect(screen.getByLabelText('compute flops section')).toHaveTextContent(/kflops/i)
    fireEvent.click(topic('Compute'))
    expect(screen.getByLabelText('compute flops section')).not.toHaveTextContent(/kflops/i)
  })

  test('Purge Dividend is searchable after 16 lifetime Purges and does not spoil Reboot', () => {
    const start = createInitialGameState()
    const state = { ...start, resources: { ...start.resources, [MONEY_ID]: PURGE_THRESHOLD } }
    const { rerender } = renderManual(state)
    fireEvent.click(topic('Purge'))
    expect(screen.getByLabelText('prestige section')).not.toHaveTextContent(/Purge Dividend/)
    const before = { ...state, purge: { ...state.purge, count: 15 } }
    rerender(<ThemeProvider theme={buildTheme('dark')}><InfoPage game={{ state: before }} /></ThemeProvider>)
    expect(screen.getByLabelText('prestige section')).not.toHaveTextContent(/Purge Dividend/)
    const purged = { ...before, purge: { ...state.purge, count: 16 } }
    rerender(<ThemeProvider theme={buildTheme('dark')}><InfoPage game={{ state: purged }} /></ThemeProvider>)
    expect(screen.getByLabelText('prestige section')).toHaveTextContent(/starting at 10% for free/)
    expect(screen.getByLabelText('prestige section')).toHaveTextContent(/100 PP.*10¹⁸ PP/)
    expect(screen.getByLabelText('prestige section')).toHaveTextContent(/Challenges and timed events don’t/)
    expect(screen.getByLabelText('prestige section')).not.toHaveTextContent(/Reboot/)
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'dividend' } })
    expect(topic('Purge')).toBeInTheDocument()
    expect(screen.queryByText(/No unlocked topics/)).not.toBeInTheDocument()
  })

  test('long topics split into collapsed sub-topics', () => {
    renderManual(lateGame())
    fireEvent.click(topic('Storage'))
    const storage = screen.getByLabelText('storage section')
    const sub = within(storage).getByRole('button', { name: /^provisioning disks subtopic$/i })
    expect(sub).toHaveAttribute('aria-expanded', 'false')
    expect(storage).not.toHaveTextContent(/clean-slate disk/i)
    fireEvent.click(sub)
    fireEvent.click(within(storage).getByRole('button', { name: /^cache and automatic pulling subtopic$/i }))
    fireEvent.click(within(storage).getByRole('button', { name: /^data lakes subtopic$/i }))
    fireEvent.click(within(storage).getByRole('button', { name: /^flushing subtopic$/i }))
    expect(storage).toHaveTextContent(/clean-slate disk/i)
    fireEvent.click(topic('Power'))
    fireEvent.click(within(screen.getByLabelText('power section')).getByRole('button', { name: /^compute boost subtopic$/i }))
    expect(screen.getByLabelText('power section')).toHaveTextContent(/queue/i)
  })

  test('topics stay revealed after a Purge or Reformat clears the per-cycle facts', () => {
    const initial = createInitialGameState()
    renderManual({ ...initial, intro: { ...initial.intro, mainGameUnlocked: true }, purge: { ...initial.purge, count: 1 }, achievements: { earned: { tier01Bought: true, tier10Bought: true, powerUser: true }, counters: {} } })
    expect(topic('Accelerate')).toBeInTheDocument()
    expect(topic('Overclock')).toBeInTheDocument()
    expect(topic('Power')).toBeInTheDocument()
  })
})


describe('InfoPage (Manual) Achievements topic', () => {
  test('lists fine print only for revealed achievements', () => {
    const initial = createInitialGameState()
    const { unmount } = renderManual(initial)
    expect(screen.queryByLabelText('achievements section')).not.toBeInTheDocument()
    unmount()
    renderManual({ ...initial, intro: { ...initial.intro, mainGameUnlocked: true } })
    fireEvent.click(topic('Achievements'))
    const section = screen.getByLabelText('achievements section')
    expect(section).toHaveTextContent(/Click fast, buy max/)
    expect(section).toHaveTextContent(/automation does not count/i)
    // Later-layer achievements stay hidden (no spoilers).
    expect(section).not.toHaveTextContent(/Kernel panic|Remind me later/)
  })

  test('an achievement ⓘ opens the topic at that entry', () => {
    const initial = createInitialGameState()
    render(<ThemeProvider theme={buildTheme('dark')}><InfoPage focus={{ section: 'achievements section', anchor: 'manual-buyMaxRush', nonce: 1 }} game={{ state: { ...initial, intro: { ...initial.intro, mainGameUnlocked: true } } }} /></ThemeProvider>)
    expect(document.getElementById('manual-buyMaxRush')).toHaveTextContent(/Click fast, buy max/)
  })
})

describe('InfoPage (Manual) spoiler gating inside revealed topics', () => {
  test('Prestige ladder names no later layer (Reboot, Kernels, Flops, Reinstall) before it is reached', () => {
    const initial = createInitialGameState()
    renderManual({ ...initial, intro: { ...initial.intro, mainGameUnlocked: true }, resources: { ...initial.resources, base: 1e101 } })
    fireEvent.click(topic('Prestige ladder'))
    expect(screen.getByLabelText('prestige ladder section')).not.toHaveTextContent(/Reboot|Kernel|Flops|Reinstall|Overflow/)
  })
})

const manualNative = vi.hoisted(() => ({
  platform: 'web', availability: vi.fn(), select: vi.fn(), cancel: vi.fn(),
}))
vi.mock('@capacitor/core', async importOriginal => {
  const real = await importOriginal()
  return {
    ...real,
    Capacitor: {
      ...real.Capacitor,
      isNativePlatform: () => manualNative.platform !== 'web',
      getPlatform: () => manualNative.platform,
      isPluginAvailable: name => name === 'ManualAssistant' && manualNative.platform === 'ios',
    },
    registerPlugin: (name, options) => name === 'ManualAssistant' ? manualNative : real.registerPlugin(name, options),
  }
})
afterEach(() => { manualNative.platform = 'web'; vi.clearAllMocks() })
const enableNativeManual = () => {
  manualNative.platform = 'ios'
  manualNative.availability.mockResolvedValue({ available: true })
}
const chooseAI = async (question = 'Why is the Capacity upgrade slow?') => {
  fireEvent.click(await screen.findByRole('button', { name: 'Ask AI', exact: true }))
  fireEvent.change(screen.getByRole('textbox', { name: 'Ask about Tens' }), { target: { value: question } })
  fireEvent.click(screen.getByRole('button', { name: 'Submit question' }))
}

describe('Manual Search and on-device selection', () => {
  test('plain search neither indexes hidden topics nor exposes the secret action', () => {
    renderManual(createInitialGameState())
    const input = screen.getByRole('searchbox', { name: 'Search unlocked topics' })
    expect(screen.queryByRole('button', { name: 'Ask AI' })).not.toBeInTheDocument()
    fireEvent.change(input, { target: { value: 'bitrate' } })
    expect(topic('Byte Foundry')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('1 unlocked topic found.')
    expect(screen.queryByLabelText('overview section')).not.toBeInTheDocument()
    for (const value of ['cheat codes', 'Storage']) {
      fireEvent.change(input, { target: { value } })
      expect(screen.getByRole('status')).toHaveTextContent('No unlocked topics match')
    }
  })

  test('on a phone, topics a search hid stay open alongside one opened since', () => {
    renderManual(createInitialGameState())
    fireEvent.click(topic('Sleep mode'))
    const input = screen.getByRole('searchbox', { name: 'Search unlocked topics' })
    fireEvent.change(input, { target: { value: 'bitrate' } })
    fireEvent.click(topic('Byte Foundry'))
    fireEvent.change(input, { target: { value: '' } })
    expect(topic('Sleep mode')).toHaveAttribute('aria-expanded', 'true')
    expect(topic('Byte Foundry')).toHaveAttribute('aria-expanded', 'true')
  })

  test('does not show Ask AI when the native model is unavailable', async () => {
    manualNative.platform = 'ios'
    manualNative.availability.mockResolvedValue({ available: false })
    renderManual(createInitialGameState())
    await waitFor(() => expect(manualNative.availability).toHaveBeenCalled())
    expect(screen.queryByRole('button', { name: 'Ask AI' })).not.toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: 'Search unlocked topics' })).toBeInTheDocument()
  })

  test('passes only the question and public subjects to the model and opens the trusted source', async () => {
    enableNativeManual()
    manualNative.select.mockResolvedValue({ choice: 1, modelText: 'Never show this' })
    renderManual(createInitialGameState())
    await chooseAI()
    expect(await screen.findByText(/Only one Data Stream upgrade can run at a time/)).toBeInTheDocument()
    expect(manualNative.select).toHaveBeenCalledTimes(2)
    expect(manualNative.select).toHaveBeenNthCalledWith(1, {
      id: expect.any(String), phase: 'topic', question: 'Why is the Capacity upgrade slow?',
      options: [{ choice: 1, subject: 'Byte Foundry' }, { choice: 2, subject: 'Sleep mode' }, { choice: 3, subject: 'Overview' }],
    })
    expect(manualNative.select).toHaveBeenNthCalledWith(2, {
      id: expect.any(String), phase: 'passage', question: 'Why is the Capacity upgrade slow?',
      options: expect.arrayContaining([{ choice: 1, subject: expect.stringContaining('Only one Data Stream upgrade') }]),
    })
    expect(screen.queryByText('Never show this')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Source: Byte Foundry' }))
    expect(topic('Byte Foundry')).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('searchbox', { name: 'Search unlocked topics' })).toBeInTheDocument()
  })

  test('answers the iPad Foundry question and opens its source without invoking the model', async () => {
    enableNativeManual()
    renderManual(createInitialGameState())
    await chooseAI('What is Foundry')
    expect(await screen.findByText(/Byte Foundry is where you start in Tens/)).toBeInTheDocument()
    expect(manualNative.select).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Source: Byte Foundry' }))
    expect(topic('Byte Foundry')).toHaveAttribute('aria-expanded', 'true')
  })

  test('switching saves cancels native work and drops the previous answer', async () => {
    enableNativeManual()
    manualNative.cancel.mockResolvedValue({})
    let finish
    manualNative.select.mockImplementationOnce(() => new Promise(resolve => { finish = resolve }))
    const state = createInitialGameState()
    const theme = buildTheme('dark')
    const view = epoch => <ThemeProvider theme={theme}><InfoPage game={{ state, achievementBaseline: { epoch } }} /></ThemeProvider>
    const { rerender } = render(view(1))
    await chooseAI()
    await waitFor(() => expect(manualNative.select).toHaveBeenCalledOnce())
    rerender(view(2))
    await waitFor(() => expect(manualNative.cancel).toHaveBeenCalledWith({ id: expect.any(String) }))
    await act(async () => finish({ choice: 1 }))
    expect(screen.queryByText(/Only one Data Stream upgrade can run at a time/)).not.toBeInTheDocument()
  })
})

describe('InfoPage (Manual) on a wide landscape iPad', () => {
  const originalRect = HTMLElement.prototype.getBoundingClientRect
  const setViewport = (width, height) => {
    Object.defineProperty(window, 'innerWidth', { value: width, configurable: true })
    Object.defineProperty(window, 'innerHeight', { value: height, configurable: true })
  }
  beforeEach(() => {
    setViewport(1133, 744)
    HTMLElement.prototype.getBoundingClientRect = function getBoundingClientRect() {
      return this.querySelector?.(':scope > [data-side-panel]') ? { width: 1077, height: 744, top: 0, left: 0, right: 1077, bottom: 744 } : originalRect.call(this)
    }
  })
  afterEach(() => {
    HTMLElement.prototype.getBoundingClientRect = originalRect
    setViewport(1024, 768)
  })
  const renderWide = (state, props = {}) => {
    const recordTitleDescriptionOpened = vi.fn()
    const view = render(<ThemeProvider theme={buildTheme('dark')}><InfoPage game={{ state, actions: { recordTitleDescriptionOpened } }} tabletSinglePage {...props} /></ThemeProvider>)
    return { ...view, recordTitleDescriptionOpened }
  }

  test('topics list on the left and the open topic reads in the side panel', () => {
    const { recordTitleDescriptionOpened } = renderWide(createInitialGameState())
    const panel = screen.getByRole('complementary', { name: 'Overview' })
    expect(topic('Overview')).toHaveAttribute('aria-expanded', 'true')
    expect(within(panel).getByRole('button', { name: 'Troubleshooting subtopic' })).toBeInTheDocument()
    expect(recordTitleDescriptionOpened).not.toHaveBeenCalled()

    fireEvent.click(topic('Sleep mode'))
    expect(screen.getByRole('complementary', { name: 'Sleep mode' })).toBeInTheDocument()
    expect(topic('Overview')).toHaveAttribute('aria-expanded', 'false')
    expect(topic('Sleep mode')).toHaveAttribute('aria-expanded', 'true')
    expect(recordTitleDescriptionOpened).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('button', { name: 'Close Sleep mode' }))
    expect(screen.getByText('Pick a topic to read it here.')).toBeInTheDocument()
    expect(topic('Sleep mode')).toHaveAttribute('aria-expanded', 'false')
  })

  test('a topic opened from an achievement shows in the panel', () => {
    const initial = createInitialGameState()
    renderWide({ ...initial, intro: { ...initial.intro, mainGameUnlocked: true } }, { focus: { section: 'achievements section', anchor: 'manual-buyMaxRush', nonce: 1 } })
    expect(screen.getByRole('complementary', { name: 'Achievements' })).toBeInTheDocument()
    expect(topic('Achievements')).toHaveAttribute('aria-expanded', 'true')
  })

  test('an Ask AI answer\'s source opens in the panel, over a topic Ask AI had hidden', async () => {
    enableNativeManual()
    manualNative.select.mockResolvedValue({ choice: 1 })
    renderWide(createInitialGameState())
    fireEvent.click(topic('Sleep mode'))
    await chooseAI()
    expect(screen.getByText('Switch to Search to read a topic here.')).toBeInTheDocument()
    fireEvent.click(await screen.findByRole('button', { name: 'Source: Byte Foundry' }))
    expect(screen.getByRole('complementary', { name: 'Byte Foundry' })).toBeInTheDocument()
    expect(topic('Byte Foundry')).toHaveAttribute('aria-expanded', 'true')
    expect(topic('Sleep mode')).toHaveAttribute('aria-expanded', 'false')
  })

  test('going to Ask AI and back to Search keeps the open topic in the panel', async () => {
    enableNativeManual()
    renderWide(createInitialGameState())
    fireEvent.click(topic('Sleep mode'))
    fireEvent.click(await screen.findByRole('button', { name: 'Ask AI', exact: true }))
    fireEvent.click(screen.getByRole('button', { name: 'Search', exact: true }))
    expect(screen.getByRole('complementary', { name: 'Sleep mode' })).toBeInTheDocument()
    expect(topic('Sleep mode')).toHaveAttribute('aria-expanded', 'true')
  })

  test('a topic a search hid does not come back over the topic shown since', () => {
    renderWide(createInitialGameState())
    fireEvent.click(topic('Sleep mode'))
    const input = screen.getByRole('searchbox', { name: 'Search unlocked topics' })
    fireEvent.change(input, { target: { value: 'bitrate' } })
    expect(screen.getByRole('complementary', { name: 'Byte Foundry' })).toBeInTheDocument()
    fireEvent.change(input, { target: { value: '' } })
    expect(screen.getByRole('complementary', { name: 'Byte Foundry' })).toBeInTheDocument()
    expect(topic('Sleep mode')).toHaveAttribute('aria-expanded', 'false')
  })

  test('a topic a search hid does not reopen a panel the player closed', () => {
    renderWide(createInitialGameState())
    fireEvent.click(topic('Sleep mode'))
    const input = screen.getByRole('searchbox', { name: 'Search unlocked topics' })
    fireEvent.change(input, { target: { value: 'bitrate' } })
    fireEvent.click(topic('Byte Foundry'))
    expect(screen.getByText('Pick a topic to read it here.')).toBeInTheDocument()
    fireEvent.change(input, { target: { value: '' } })
    expect(screen.getByText('Pick a topic to read it here.')).toBeInTheDocument()
    expect(topic('Sleep mode')).toHaveAttribute('aria-expanded', 'false')
  })

  test('topic text keeps the Manual styling in the panel', () => {
    renderWide(createInitialGameState())
    const panel = screen.getByRole('complementary', { name: 'Overview' })
    // 1.15rem of list indent, as the topic reads in place.
    expect(getComputedStyle(panel.querySelector('ul')).paddingLeft).toBe('18.4px')
  })

  test('opening and closing a topic in portrait counts once, also after turning to landscape', async () => {
    setViewport(744, 1133)
    const { recordTitleDescriptionOpened } = renderWide(createInitialGameState())
    fireEvent.click(topic('Sleep mode'))
    fireEvent.click(topic('Sleep mode'))
    act(() => {
      setViewport(1133, 744)
      window.dispatchEvent(new Event('resize'))
    })
    await waitFor(() => expect(screen.getByRole('complementary')).toBeInTheDocument())
    expect(recordTitleDescriptionOpened).toHaveBeenCalledTimes(1)
  })

  test('turning to portrait keeps the open topic open in place', async () => {
    renderWide(createInitialGameState())
    fireEvent.click(topic('Sleep mode'))
    act(() => {
      setViewport(744, 1133)
      window.dispatchEvent(new Event('resize'))
    })
    await waitFor(() => expect(screen.queryByRole('complementary')).toBeNull())
    expect(topic('Sleep mode')).toHaveAttribute('aria-expanded', 'true')
    expect(topic('Overview')).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByLabelText('sleep mode section')).toHaveTextContent(/Time away is simulated/)
  })
})
