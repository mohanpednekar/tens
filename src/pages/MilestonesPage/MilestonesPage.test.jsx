import { render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { createInitialGameState } from 'game/engine'
import { markGuideSeen, OPENING_PRELUDE_ID } from 'game/guides'
import { PURGE_THRESHOLD } from 'game/layers'
import { buildTheme } from 'theme/tokens'
import MilestonesPage from 'pages/MilestonesPage'

const renderPage = state => render(<ThemeProvider theme={buildTheme('dark')}><MilestonesPage game={{ state, actions: {} }} /></ThemeProvider>)

const withState = patch => {
  const initial = createInitialGameState()
  return { ...initial, ...patch, intro: { ...initial.intro, mainGameUnlocked: true, ...patch.intro } }
}

describe('MilestonesPage', () => {
  test('renders the heading and the timeline', () => {
    renderPage(withState({}))
    expect(screen.getByRole('heading', { name: 'Milestones' })).toBeInTheDocument()
    expect(screen.getByLabelText('milestones category')).toBeInTheDocument()
  })

  test('only an unnamed continuation appears before Compile, even after the prologue', () => {
    renderPage(markGuideSeen(OPENING_PRELUDE_ID)(createInitialGameState()))
    const timeline = screen.getByRole('list', { name: 'milestones category' })
    expect(timeline.textContent).toBe('')
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    expect(screen.getByLabelText('More milestones to discover')).toBeInTheDocument()
  })

  test('Storage Pools appears before Factory and Data Lake when its guide is acknowledged', () => {
    renderPage(markGuideSeen('storage')(markGuideSeen('byteFoundry')(createInitialGameState())))
    expect(screen.getByRole('list', { name: 'milestones category' })).toHaveTextContent('CompileStorage Pools')
    expect(screen.queryByText('Factory', { exact: true })).not.toBeInTheDocument()
    expect(screen.queryByText('Data Lake', { exact: true })).not.toBeInTheDocument()
  })

  test('Power and Factory use the engine unlocks, even with no guide acknowledgments', () => {
    renderPage(withState({ intro: { byteCreated: true, computeMergePageUnlocked: true } }))
    expect(screen.queryByLabelText(/^The Last Bit milestone/)).not.toBeInTheDocument()
    expect(screen.getByLabelText('Compile milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('Factory milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('Storage Pools milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('Data Lake milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('Power milestone reached')).toBeInTheDocument()
    expect(screen.queryByLabelText('Purge milestone not yet reached')).not.toBeInTheDocument()
    expect(screen.queryByLabelText(/^Purge milestone/)).not.toBeInTheDocument()
  })

  test('Googol is reached before the first Purge, independently of Power', () => {
    renderPage(withState({ resources: { base: PURGE_THRESHOLD } }))
    expect(screen.queryByLabelText(/^Power milestone/)).not.toBeInTheDocument()
    expect(screen.getByLabelText('Purge milestone not yet reached')).toBeInTheDocument()
    expect(screen.queryByLabelText('Purge milestone reached')).not.toBeInTheDocument()
  })

  test('Purge history and acknowledged Power unlock survive resets', () => {
    const initial = createInitialGameState()
    renderPage(markGuideSeen('power')(withState({
      era: { count: 1 },
      achievements: { ...initial.achievements, counters: { purges: 12 } },
    })))
    expect(screen.getByLabelText('Power milestone reached')).toBeInTheDocument()
    expect(screen.queryByLabelText('Purge milestone not yet reached')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Purge milestone reached')).toBeInTheDocument()
    expect(screen.queryByLabelText(/^Compute milestone/)).not.toBeInTheDocument()
  })

  test('acknowledging the Reboot guide does not count as Rebooting', () => {
    renderPage(markGuideSeen('reboot')(withState({})))
    expect(screen.queryByLabelText('Reboot milestone reached')).not.toBeInTheDocument()
  })

  test('shows completed Reboot history without an ineligible Reboot prompt', () => {
    renderPage(withState({ era: { count: 2 }, eons: { balance: 5 } }))
    expect(screen.getByLabelText('Reboot milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('reboot status')).toBeInTheDocument()
    expect(screen.getByLabelText('2 reboots')).toBeInTheDocument()
    expect(screen.getByLabelText('5 kernels held')).toBeInTheDocument()
    expect(screen.queryByLabelText(/^reboot locked/)).not.toBeInTheDocument()
    expect(screen.queryByLabelText('reboot eligible now')).not.toBeInTheDocument()
  })

  test('with enough unspent PP the Reboot line reads eligible', () => {
    const initial = createInitialGameState()
    renderPage(withState({ era: { count: 1 }, purge: { ...initial.purge, points: 1e100 } }))
    expect(screen.getByLabelText('reboot eligible now')).toBeInTheDocument()
    expect(screen.queryByLabelText(/^reboot locked/)).not.toBeInTheDocument()
  })
})
