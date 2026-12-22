import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ThemeProvider } from 'styled-components'
import AppNav from 'components/AppNav'
import { createInitialGameState } from 'game/engine'
import { recordReset } from 'game/resetTrends'
import { buildTheme } from 'theme/tokens'
import StatsPage from '.'

const renderWithTheme = ui => render(<ThemeProvider theme={buildTheme('dark')}>{ui}</ThemeProvider>)

describe('StatsPage', () => {
  it('renders the overview tiles and open sections', () => {
    const base = createInitialGameState()
    renderWithTheme(<StatsPage game={{ state: { ...base, activePlaySeconds: 3725 } }} />)
    expect(screen.getByLabelText('Play time 1h 2m')).toBeTruthy()
    expect(screen.getByLabelText('Foundry stats')).toBeTruthy()
    expect(screen.getByLabelText('Active play 1h 2m')).toBeTruthy()
    expect(screen.queryByLabelText('Factory stats')).toBeNull()
  })

  it('collapses a section from its name only', () => {
    renderWithTheme(<StatsPage game={{ state: createInitialGameState() }} />)
    const toggle = screen.getByLabelText('Time stats toggle')
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    const content = document.getElementById(toggle.getAttribute('aria-controls'))
    expect(content).toBeVisible()
    fireEvent.click(toggle)
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByLabelText('Active play 0s')).toBeNull()
    expect(content).not.toBeVisible()
  })

  it('shows Reset trends once there is history, and switches between resets', () => {
    const base = createInitialGameState()
    const intro = { ...base.intro, mainGameUnlocked: true }
    let resetTrends
    ;[10, 30].forEach((clock, scaleUps) => { resetTrends = recordReset(resetTrends, 'scaleUp', { clock, scaleUps, purge: 1 }) })
    resetTrends = recordReset(resetTrends, 'overclock', { clock: 40, scaleUps: 2, purge: 1 })
    resetTrends = recordReset(resetTrends, 'scaleUp', { clock: 45, overclocked: true, purge: 1 })
    const { rerender } = renderWithTheme(<StatsPage game={{ state: { ...base, intro } }} />)
    expect(screen.queryByLabelText('Reset trends stats')).toBeNull()

    rerender(<ThemeProvider theme={buildTheme('dark')}><StatsPage game={{ state: { ...base, intro, purge: { ...base.purge, count: 1 }, purchased: { ...base.purchased, tier10: 1 }, era: { count: 0, resetTrends } } }} /></ThemeProvider>)
    expect(screen.getByRole('button', { name: 'show Overclock trends' })).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(screen.getByRole('button', { name: 'show Scale Up trends' }))
    expect(screen.getByLabelText('Scale Up comparison')).toHaveTextContent('×2 faster')
    const rows = within(screen.getByRole('table', { name: 'Scale Up trend by Overclock' })).getAllByRole('row')
    expect(rows).toHaveLength(3)
    expect(rows[1]).toHaveTextContent('Overclock #2')

    const runs = screen.getByRole('button', { name: /Run by run/ })
    expect(screen.getAllByRole('table')).toHaveLength(1)
    fireEvent.click(runs)
    expect(runs).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getAllByRole('table')).toHaveLength(2)
  })

  it('is reachable from the bottom bar', () => {
    const calls = []
    renderWithTheme(<AppNav currentPage="foundry" onNavigate={id => calls.push(id)} />)
    fireEvent.click(screen.getByRole('button', { name: /open stats/i }))
    expect(calls).toEqual(['stats'])
  })
})
