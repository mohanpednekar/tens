import { act, fireEvent, render, screen } from '@testing-library/react'
import WhatsNew from 'components/WhatsNew'
import WhatsNewDialog from 'components/WhatsNew/WhatsNewDialog'
import { isVersionSeen, readSeenVersion, summarizeForPopup, unseenEntries, WHATS_NEW_SEEN_KEY } from 'components/WhatsNew/seen'
import { ThemeProvider } from 'theme'

const entry = (version, texts, kind = 'Added') => ({
  version,
  date: '2026-12-01',
  sections: [{ kind, label: kind === 'Added' ? 'New' : kind, items: texts.map(text => ({ text, details: [] })) }],
})

const CHANGELOG = [
  entry('0.53.0', ['Paid styles.', 'A What’s new pop up.']),
  entry('0.52.0', ['Theme styles.']),
  entry('0.51.0', ['Thought for the day.']),
]

const loader = () => Promise.resolve(CHANGELOG)
const dialog = () => screen.queryByRole('dialog')
const settle = async () => {
  await act(async () => { vi.advanceTimersByTime(1500) })
  await act(async () => {})
}

const ui = props => (
  <ThemeProvider mode="dark">
    <WhatsNew eligible hasPlayed version="0.53.0" loader={loader} {...props} />
  </ThemeProvider>
)

beforeEach(() => {
  localStorage.clear()
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('seen helpers', () => {
  test('select the versions since the last one seen, up to the running one', () => {
    expect(unseenEntries(CHANGELOG, { seen: '0.51.0', current: '0.53.0', hasPlayed: true }).map(e => e.version)).toEqual(['0.53.0', '0.52.0'])
    expect(unseenEntries(CHANGELOG, { seen: '0.51.0', current: '0.52.0', hasPlayed: true }).map(e => e.version)).toEqual(['0.52.0'])
    expect(unseenEntries(CHANGELOG, { seen: '0.53.0', current: '0.53.0', hasPlayed: true })).toEqual([])
    expect(unseenEntries(CHANGELOG, { seen: '0.54.0', current: '0.53.0', hasPlayed: true })).toEqual([])
  })

  test('with no record, an existing player sees only this version and a new player nothing', () => {
    expect(unseenEntries(CHANGELOG, { seen: null, current: '0.53.0', hasPlayed: true }).map(e => e.version)).toEqual(['0.53.0'])
    expect(unseenEntries(CHANGELOG, { seen: null, current: '0.53.0', hasPlayed: false })).toEqual([])
  })

  test('ignore a malformed record', () => {
    localStorage.setItem(WHATS_NEW_SEEN_KEY, 'garbage')
    expect(readSeenVersion()).toBeNull()
    expect(isVersionSeen(null, '0.53.0')).toBe(false)
  })

  test('trim the pop up and count what was left out', () => {
    const { entries, more } = summarizeForPopup(CHANGELOG, { itemLimit: 2, versionLimit: 3 })
    expect(entries.map(e => e.version)).toEqual(['0.53.0'])
    expect(more).toBe(2)
    expect(summarizeForPopup(CHANGELOG, { itemLimit: 10, versionLimit: 2 }).more).toBe(1)
  })
})

describe('WhatsNew', () => {
  test('shows once after an update and records the version when closed', async () => {
    localStorage.setItem(WHATS_NEW_SEEN_KEY, '0.52.0')
    const { unmount } = render(ui())
    expect(dialog()).toBeNull()
    await settle()
    expect(dialog()).toHaveAccessibleName('Version 0.53.0')
    expect(screen.getByText('Paid styles.')).toBeInTheDocument()
    expect(screen.queryByText('Theme styles.')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Got it' }))
    expect(dialog()).toBeNull()
    expect(localStorage.getItem(WHATS_NEW_SEEN_KEY)).toBe('0.53.0')
    unmount()

    render(ui())
    await settle()
    expect(dialog()).toBeNull()
  })

  test('covers every skipped update, each under its version', async () => {
    localStorage.setItem(WHATS_NEW_SEEN_KEY, '0.51.0')
    render(ui())
    await settle()
    expect(screen.getByRole('region', { name: 'Version 0.53.0' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Version 0.52.0' })).toBeInTheDocument()
    expect(screen.queryByText('Thought for the day.')).toBeNull()
  })

  test('opens the full changelog and goes back', async () => {
    localStorage.setItem(WHATS_NEW_SEEN_KEY, '0.52.0')
    render(ui())
    await settle()
    fireEvent.click(screen.getByRole('button', { name: 'See full changelog' }))
    await act(async () => {})
    expect(dialog()).toHaveAccessibleName('Every update to Tens')
    expect(screen.getByText('Thought for the day.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    expect(dialog()).toHaveAccessibleName('Version 0.53.0')
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(dialog()).toBeNull()
    expect(localStorage.getItem(WHATS_NEW_SEEN_KEY)).toBe('0.53.0')
  })

  test('a new player is marked up to date without a pop up', async () => {
    render(ui({ hasPlayed: false }))
    await settle()
    expect(dialog()).toBeNull()
    expect(localStorage.getItem(WHATS_NEW_SEEN_KEY)).toBe('0.53.0')
  })

  test('an existing player updating from a build without the pop up sees this version', async () => {
    render(ui())
    await settle()
    expect(screen.getByText('A What’s new pop up.')).toBeInTheDocument()
  })

  test('waits while not eligible or another dialog is open', async () => {
    localStorage.setItem(WHATS_NEW_SEEN_KEY, '0.52.0')
    const { rerender } = render(ui({ eligible: false }))
    await settle()
    expect(dialog()).toBeNull()

    const blocker = document.createElement('div')
    blocker.setAttribute('aria-modal', 'true')
    document.body.append(blocker)
    rerender(ui())
    await settle()
    expect(dialog()).toBeNull()

    await act(async () => { blocker.remove() })
    await settle()
    expect(dialog()).toHaveAccessibleName('Version 0.53.0')
  })

  test('marks an update with no player-facing notes as seen silently', async () => {
    localStorage.setItem(WHATS_NEW_SEEN_KEY, '0.53.0')
    render(ui({ version: '0.53.1' }))
    await settle()
    expect(dialog()).toBeNull()
    expect(localStorage.getItem(WHATS_NEW_SEEN_KEY)).toBe('0.53.1')
  })

  test('never shows in an isolated save', async () => {
    render(ui({ isolated: true }))
    await settle()
    expect(dialog()).toBeNull()
    expect(localStorage.getItem(WHATS_NEW_SEEN_KEY)).toBeNull()
  })
})

describe('WhatsNewDialog full view', () => {
  test('pages older updates and reports a failed load', async () => {
    const many = Array.from({ length: 15 }, (_, index) => entry(`0.${60 - index}.0`, [`Change ${index}.`]))
    const { unmount } = render(
      <ThemeProvider mode="light">
        <WhatsNewDialog version="0.60.0" initialView="full" loader={() => Promise.resolve(many)} onClose={() => {}} />
      </ThemeProvider>,
    )
    await act(async () => {})
    expect(screen.queryByText('Change 14.')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Show older updates' }))
    expect(screen.getByText('Change 14.')).toBeInTheDocument()
    unmount()

    render(
      <ThemeProvider mode="light">
        <WhatsNewDialog version="0.60.0" initialView="full" loader={() => Promise.reject(new Error('offline'))} onClose={() => {}} />
      </ThemeProvider>,
    )
    await act(async () => {})
    expect(screen.getByRole('status')).toHaveTextContent('Couldn’t load the changelog')
  })
})
