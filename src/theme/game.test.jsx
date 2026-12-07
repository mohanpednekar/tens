import { render, screen } from '@testing-library/react'
import Button from 'components/Button'
import PageHeader, { PageTabs } from 'components/PageHeader'
import StatCard from 'components/StatCard'
import Switch from 'components/Switch'
import { GlobalStyle, ThemeProvider } from 'theme'
import { MODES, THEME_STYLE_IDS } from './tokens'

const collectCss = () => [...document.querySelectorAll('style')].map(node => node.textContent).join('\n')

const Sample = () => (
  <>
    <GlobalStyle />
    <PageHeader title="Byte Factory" icon="▦" />
    <PageTabs label="tabs" onChange={() => {}} tabs={[{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }]} value="a" />
    <StatCard aria-label="card">
      <Button type="button" variant="primary" $pulse>Buy</Button>
      <Button type="button" variant="success" $progress={40}>Upgrade</Button>
      <Button type="button" disabled variant="prestige">Prestige</Button>
      <Switch $on aria-label="toggle" aria-pressed />
    </StatCard>
  </>
)

describe('game style chrome', () => {
  test.each(THEME_STYLE_IDS.flatMap(style => MODES.map(mode => [style, mode])))('%s / %s renders valid CSS', (style, mode) => {
    const { unmount } = render(<ThemeProvider mode={mode} themeStyle={style}><Sample /></ThemeProvider>)
    expect(screen.getByRole('heading', { level: 1, name: /byte factory/i })).toBeInTheDocument()
    const cssText = collectCss()
    expect(cssText).not.toMatch(/undefined|NaN|\[object|=>/)
    if (style === 'classic') expect(cssText).not.toContain('--game-ledge')
    else expect(cssText).toContain('--game-ledge')
    unmount()
  })
})
