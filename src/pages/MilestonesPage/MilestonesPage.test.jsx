import { render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { createInitialGameState } from 'game/engine'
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

  test('before the main game: only the next milestone is shown, as not yet reached', () => {
    const initial = createInitialGameState()
    renderPage({ ...initial, intro: { ...initial.intro, mainGameUnlocked: false } })
    expect(screen.getByLabelText('The first Kilobyte milestone not yet reached')).toBeInTheDocument()
    expect(screen.queryByLabelText(/^Go Googol milestone/)).not.toBeInTheDocument()
  })

  test('a Purge reaches Go Googol and reveals Open Compute as the next milestone', () => {
    const initial = createInitialGameState()
    renderPage(withState({ purge: { ...initial.purge, count: 1 } }))
    expect(screen.getByLabelText('The first Kilobyte milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('Go Googol milestone reached')).toBeInTheDocument()
    expect(screen.getByLabelText('Open Compute milestone not yet reached')).toBeInTheDocument()
    expect(screen.queryByLabelText(/^DeGoogoled milestone/)).not.toBeInTheDocument()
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
