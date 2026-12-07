import { render, screen } from '@testing-library/react'
import { StyleSheetManager } from 'styled-components'
import Button from 'components/Button'
import PageHeader, { PageTabs } from 'components/PageHeader'
import StatCard from 'components/StatCard'
import Switch from 'components/Switch'
import { GlobalStyle, ThemeProvider } from 'theme'
import { MODES, THEME_STYLE_IDS } from './tokens'

// Tests run styled-components in speedy (CSSOM) mode for speed (see viteConfigFactory.js); this
// suite opts back into text injection so it can check the raw CSS each style generates.
const collectCss = () => [...document.querySelectorAll('style')].map(node => node.textContent).join('\n')
// CSS rules for one element's own classes — the injected sheet keeps earlier tests' rules, so
// whole-sheet checks can't tell which style produced them.
const cssFor = (element, cssText) => [...element.classList]
  .flatMap(cls => cssText.match(new RegExp(`\\.${cls}[^{]*\\{[^}]*\\}`, 'g')) ?? [])
  .join('\n')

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
    const { unmount } = render(
      <StyleSheetManager disableCSSOMInjection>
        <ThemeProvider mode={mode} themeStyle={style}><Sample /></ThemeProvider>
      </StyleSheetManager>,
    )
    expect(screen.getByRole('heading', { level: 1, name: /byte factory/i })).toBeInTheDocument()
    const cssText = collectCss()
    expect(cssText).not.toMatch(/undefined|NaN|\[object|=>/)
    const buyCss = cssFor(screen.getByRole('button', { name: 'Buy' }), cssText)
    expect(buyCss).not.toBe('')
    if (style === 'classic') expect(buyCss).not.toContain('--game-ledge')
    else expect(buyCss).toContain('--game-ledge')
    unmount()
  })
})
