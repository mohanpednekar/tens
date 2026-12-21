import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider } from 'theme'
import MissionCard from 'components/MissionCard'
import { formatAmount } from 'game/engine'

const baseMission = (overrides = {}) => ({
  id: 'm1',
  now: { title: 'Build a disk', hint: 'Provision your first disk', ...overrides.now },
  next: overrides.next,
  later: overrides.later,
})

const renderCard = (mission, props = {}) => render(
  <ThemeProvider mode="dark"><MissionCard mission={mission} {...props} /></ThemeProvider>,
)

describe('MissionCard', () => {
  it('renders nothing and never calls onShown without a mission', () => {
    const onShown = vi.fn()
    const { container } = renderCard(null, { onShown })
    expect(container).toBeEmptyDOMElement()
    expect(onShown).not.toHaveBeenCalled()
  })

  it('shows title, hint and tip only when present', () => {
    const { rerender } = renderCard(baseMission())
    expect(screen.getByRole('region', { name: 'Current mission' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Build a disk' })).toBeInTheDocument()
    expect(screen.getByText('Provision your first disk')).toBeInTheDocument()
    expect(screen.queryByText('Use Ping')).not.toBeInTheDocument()
    rerender(<ThemeProvider mode="dark"><MissionCard mission={baseMission({ now: { tip: 'Use Ping' } })} /></ThemeProvider>)
    expect(screen.getByText('Use Ping')).toBeInTheDocument()
  })

  it('exposes progress ARIA values and no bar without progress', () => {
    renderCard(baseMission({ now: { progress: { current: 3, target: 10, unit: 'disks' } } }))
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuemin', '0')
    expect(bar).toHaveAttribute('aria-valuemax', '10')
    expect(bar).toHaveAttribute('aria-valuenow', '3')
    expect(bar).toHaveAttribute('aria-valuetext', `${formatAmount(3)} / ${formatAmount(10)} disks`)
    expect(bar).toHaveAccessibleName('Build a disk')
  })

  it('labels the bar by progress.label when given', () => {
    renderCard(baseMission({ now: { progress: { current: 1, target: 2, unit: 'x', label: 'Disk progress' } } }))
    expect(screen.getByRole('progressbar', { name: 'Disk progress' })).toBeInTheDocument()
  })

  it('has no progressbar without progress', () => {
    renderCard(baseMission())
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('clamps current above target to the target (bar stops at 100%)', () => {
    renderCard(baseMission({ now: { progress: { current: 25, target: 10, unit: 'disks' } } }))
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuenow', '10')
    expect(bar.style.getPropertyValue('--mission-progress')).toBe('100%')
  })

  it('shows Next/Later previews only for provided steps, with value when present', () => {
    const { rerender } = renderCard(baseMission())
    expect(screen.queryByText('Next')).not.toBeInTheDocument()
    expect(screen.queryByText('Later')).not.toBeInTheDocument()
    rerender(<ThemeProvider mode="dark"><MissionCard mission={baseMission({ next: { title: 'Open Factory', value: '1 KB' } })} /></ThemeProvider>)
    expect(screen.getByText('Next')).toBeInTheDocument()
    expect(screen.getByText('Open Factory · 1 KB')).toBeInTheDocument()
    expect(screen.queryByText('Later')).not.toBeInTheDocument()
    rerender(<ThemeProvider mode="dark"><MissionCard mission={baseMission({ later: { title: 'Purge' } })} /></ThemeProvider>)
    expect(screen.getByText('Later')).toBeInTheDocument()
    expect(screen.getByText('Purge')).toBeInTheDocument()
  })

  it('Continue button uses now.action, else continueLabel, and calls onContinue', () => {
    const onContinue = vi.fn()
    const { rerender } = renderCard(baseMission(), { onContinue, continueLabel: 'Continue' })
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect(onContinue).toHaveBeenCalledTimes(1)
    rerender(<ThemeProvider mode="dark"><MissionCard mission={baseMission({ now: { action: 'Go build' } })} onContinue={onContinue} continueLabel="Continue" /></ThemeProvider>)
    expect(screen.getByRole('button', { name: 'Go build' })).toBeInTheDocument()
  })

  it('has no button without onContinue', () => {
    renderCard(baseMission())
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('fires onShown once per mission id, again on change, not on same-id re-render', () => {
    const onShown = vi.fn()
    const ui = mission => (
      <ThemeProvider mode="dark"><MissionCard mission={mission} onShown={onShown} /></ThemeProvider>
    )
    const { rerender } = render(ui(baseMission()))
    expect(onShown).toHaveBeenCalledTimes(1)
    expect(onShown).toHaveBeenLastCalledWith('m1')
    rerender(ui({ ...baseMission(), now: { title: 'Changed title' } }))
    expect(onShown).toHaveBeenCalledTimes(1)
    rerender(ui({ ...baseMission(), id: 'm2' }))
    expect(onShown).toHaveBeenCalledTimes(2)
    expect(onShown).toHaveBeenLastCalledWith('m2')
  })
})
