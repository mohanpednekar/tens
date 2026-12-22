import { useId, useState } from 'react'
import StatCard from 'components/StatCard'
import { getResetTrends, getStatsOverview, getStatsSections } from 'game/stats'
import styled from 'styled-components'
import PageHeader from 'components/PageHeader'
import ResetTrends from './ResetTrends'

// Stats screen (page id 'stats') — a pure renderer of `game/stats` selectors. Reached directly via AppNav,
// gate-exempt like Milestones. Hero tiles on top, then one card per reached layer; only a
// section's name toggles it (expand/collapse convention).

const RootDiv = styled.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`

const Hero = styled.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`

const HeroTile = styled(StatCard)`
  align-items: center;
  background: linear-gradient(160deg, ${props => props.theme.color.surfaceRaised}, ${props => props.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`

const HeroIcon = styled.span`
  font-size: 1.4rem;
  line-height: 1;
`

const HeroValue = styled.span`
  font-family: ${props => props.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`

const Label = styled.span`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`

const Section = styled(StatCard)`
  border-left: 3px solid ${props => props.theme.color[props.$tone] ?? props.theme.color.accent};
  gap: 0.15rem;
`

const SectionHeading = styled.h2`
  margin: 0;
`

const SectionName = styled.button`
  align-items: center;
  background: none;
  border: 0;
  color: ${props => props.theme.color.textMuted};
  cursor: pointer;
  display: flex;
  font-family: ${props => props.theme.font.display};
  font-size: 0.85rem;
  font-weight: 600;
  gap: 0.45rem;
  letter-spacing: 0.04em;
  min-height: 2.75rem;
  padding: 0.25rem 0;
  width: 100%;
  text-align: left;
  text-transform: uppercase;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

const SectionBody = styled.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`

const Grid = styled.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`

const Tile = styled.div`
  background: ${props => props.theme.color.surfaceSunken};
  border-radius: ${props => props.theme.radius.sm};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  padding: 0.5rem 0.6rem;
  ${props => (props.$wide ? 'grid-column: 1 / -1; align-items: baseline; flex-direction: row; flex-wrap: wrap; justify-content: space-between;' : '')}

  dt {
    color: ${props => props.theme.color.textMuted};
    font-size: 0.75rem;
  }

  dd {
    color: ${props => props.theme.color.text};
    font-family: ${props => props.theme.font.display};
    font-size: 1rem;
    font-weight: 600;
    margin: 0;
    overflow-wrap: anywhere;
  }
`

const Track = styled.div`
  background: ${props => props.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${props => props.theme.color[props.$tone] ?? props.theme.color.accent};
    display: block;
    height: 100%;
  }
`

const StatsPage = ({ game }) => {
  const { state } = game
  const [expanded, setExpanded] = useState({})
  const overview = getStatsOverview(state)
  const trends = getResetTrends(state)
  const sections = getStatsSections(state).flatMap(section => (section.id === 'factory' && trends.length > 0
    ? [section, { id: 'resetTrends', name: 'Reset trends', icon: '📉', tone: 'accent', note: 'Average game time per run', trends }]
    : [section]))

  return (
    <RootDiv aria-label="stats page">
      <PageHeader title="Game Statistics" />
      <Hero aria-label="stats overview">
        {overview.map(tile => (
          <HeroTile $raised aria-label={`${tile.label} ${tile.value}`} key={tile.id}>
            <HeroIcon aria-hidden="true">{tile.icon}</HeroIcon>
            <HeroValue>{tile.value}</HeroValue>
            <Label>{tile.label}</Label>
          </HeroTile>
        ))}
      </Hero>
      {sections.map(section => {
        const open = expanded[section.id] ?? !section.collapsedByDefault
        return (
          <SectionCard key={section.id} open={open} section={section}
            onToggle={() => setExpanded(prev => ({ ...prev, [section.id]: !open }))} />
        )
      })}
    </RootDiv>
  )
}

const SectionCard = ({ section, open, onToggle }) => {
  const controls = useId()
  return (
    <Section $tone={section.tone} aria-label={`${section.name} stats`}>
      <SectionHeading>
        <SectionName aria-controls={controls} aria-expanded={open} aria-label={`${section.name} stats toggle`} onClick={onToggle} type="button">
          <span aria-hidden="true">{open ? '▾' : '▸'}</span>
          <span aria-hidden="true">{section.icon}</span>
          {section.name}
        </SectionName>
      </SectionHeading>
      <SectionBody id={controls} hidden={!open}>
        {open && <>
          {section.note && <Label>{section.note}</Label>}
          {section.trends && <ResetTrends trends={section.trends} />}
          {section.stats && <Grid>
            {section.stats.map(stat => (
              <Tile $wide={stat.wide} key={stat.id}>
                <dt>{stat.label}</dt>
                <dd aria-label={`${stat.label} ${stat.value}`}>{stat.value}</dd>
                {stat.progress !== undefined && (
                  <Track $tone={section.tone} aria-hidden="true">
                    <span style={{ width: `${Math.round(Math.min(1, Math.max(0, stat.progress)) * 100)}%` }} />
                  </Track>
                )}
              </Tile>
            ))}
          </Grid>}
        </>}
      </SectionBody>
    </Section>
  )
}

export default StatsPage
