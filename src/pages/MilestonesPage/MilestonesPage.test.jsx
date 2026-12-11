import { render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { createInitialGameState } from 'game/engine'
import { markGuideSeen, OPENING_GUIDE_ID, OPENING_PRELUDE_ID } from 'game/guides'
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

  test('the timeline is empty before the first Compile', () => {
    const initial = createInitialGameState()
    renderPage({ ...initial, intro: { ...initial.intro, mainGameUnlocked: false } })
    expect(screen.queryByLabelText(/^First Compile milestone/)).not.toBeInTheDocument()
    expect(screen.queryByLabelText(/^Go Googol milestone/)).not.toBeInTheDocument()
  })

  test('records the single-screen Prologue once Start is acknowledged', () => {
    renderPage(markGuideSeen(OPENING_PRELUDE_ID)(createInitialGameState()))
    expect(screen.getByLabelText('The Last Bit milestone reached')).toBeInTheDocument()
    expect(screen.queryByLabelText('First Compile milestone reached')).not.toBeInTheDocument()
  })

  test('the prologue is not recorded as complete after only the opening', () => {
    renderPage(markGuideSeen(OPENING_GUIDE_ID)(createInitialGameState()))
    expect(screen.queryByLabelText('The Last Bit milestone reached')).not.toBeInTheDocument()
    expect(screen.queryByLabelText(/^First Compile milestone/)).not.toBeInTheDocument()
  })

  test('the prologue is recorded once its Compile finale is acknowledged', () => {
    const openingSeen = markGuideSeen(OPENING_GUIDE_ID)(createInitialGameState())
    renderPage(markGuideSeen('byteFoundry')(openingSeen))
    expect(screen.getByLabelText('The Last Bit milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('First Compile milestone reached')).toBeInTheDocument()
  })

  test('Power and Factory use the engine unlocks, even with no guide acknowledgments', () => {
    renderPage(withState({ intro: { byteCreated: true, computeMergePageUnlocked: true } }))
    expect(screen.queryByLabelText(/^The Last Bit milestone/)).not.toBeInTheDocument()
    expect(screen.getByLabelText('First Compile milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('Byte Factory unlocked milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('Power unlocked milestone reached')).toBeInTheDocument()
    expect(screen.queryByLabelText(/^Go Googol milestone/)).not.toBeInTheDocument()
    expect(screen.queryByLabelText(/^First Purge milestone/)).not.toBeInTheDocument()
  })

  test('Googol is reached before the first Purge, independently of Power', () => {
    renderPage(withState({ resources: { base: PURGE_THRESHOLD } }))
    expect(screen.queryByLabelText(/^Power unlocked milestone/)).not.toBeInTheDocument()
    expect(screen.getByLabelText('Go Googol milestone reached')).toBeInTheDocument()
    expect(screen.queryByLabelText('First Purge milestone reached')).not.toBeInTheDocument()
  })

  test('Purge history and acknowledged Power unlock survive resets', () => {
    const initial = createInitialGameState()
    renderPage(markGuideSeen('power')(withState({
      era: { count: 1 },
      achievements: { ...initial.achievements, counters: { purges: 12 } },
    })))
    expect(screen.getByLabelText('Power unlocked milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('Go Googol milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('First Purge milestone reached')).toBeInTheDocument()
    expect(screen.queryByLabelText(/^Open Compute milestone/)).not.toBeInTheDocument()
  })

  test('acknowledging the Reboot guide does not count as Rebooting', () => {
    renderPage(markGuideSeen('reboot')(withState({})))
    expect(screen.queryByLabelText('First Reboot milestone reached')).not.toBeInTheDocument()
  })

  test('the Reboot line shows counts and the locked reason when not yet eligible', () => {
    renderPage(withState({ era: { count: 2 }, eons: { balance: 5 } }))
    expect(screen.getByLabelText('First Reboot milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('reboot status')).toBeInTheDocument()
    expect(screen.getByLabelText('2 reboots')).toBeInTheDocument()
    expect(screen.getByLabelText('5 kernels held')).toBeInTheDocument()
    expect(screen.getByLabelText(/^reboot locked/)).toBeInTheDocument()
    expect(screen.queryByLabelText('reboot eligible now')).not.toBeInTheDocument()
  })

  test('with enough unspent PP the Reboot line reads eligible', () => {
    const initial = createInitialGameState()
    renderPage(withState({ era: { count: 1 }, purge: { ...initial.purge, points: 1e100 } }))
    expect(screen.getByLabelText('reboot eligible now')).toBeInTheDocument()
    expect(screen.queryByLabelText(/^reboot locked/)).not.toBeInTheDocument()
  })
})
