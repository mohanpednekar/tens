import Button from 'components/Button'
import StatCard from 'components/StatCard'
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import styled from 'styled-components'

// The changelog is its own chunk: only this dialog needs it, and only after an update or from Settings.
export const loadChangelog = () => import('virtual:tens-changelog').then(module => module.default)

const FULL_PAGE_SIZE = 12

const Overlay = styled.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.72);
  inset: 0;
  display: flex;
  justify-content: center;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  z-index: 950;
`

const Card = styled(StatCard)`
  gap: ${p => p.theme.space.lg};
  max-block-size: 100%;
  max-inline-size: 28rem;
  min-block-size: 0;
  width: 100%;
`

const Header = styled.header`
  display: grid;
  gap: ${p => p.theme.space.xs};
  text-align: center;
`

const Eyebrow = styled.p`
  color: ${p => p.theme.color.accent};
  font-size: ${p => p.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.06em;
  margin: 0;
  text-transform: uppercase;
`

const Title = styled.h2`
  color: ${p => p.theme.color.text};
  font-family: ${p => p.theme.font.display};
  font-size: ${p => p.theme.type.scale.lg.size};
  margin: 0;
`

const Body = styled.div`
  display: grid;
  gap: ${p => p.theme.space.lg};
  min-block-size: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
`

const Release = styled.section`
  display: grid;
  gap: ${p => p.theme.space.sm};

  & + & {
    border-top: 1px solid ${p => p.theme.color.border};
    padding-top: ${p => p.theme.space.lg};
  }
`

const ReleaseHeading = styled.h3`
  align-items: baseline;
  display: flex;
  font-size: ${p => p.theme.type.scale.md.size};
  gap: ${p => p.theme.space.sm};
  justify-content: space-between;
  margin: 0;

  small {
    color: ${p => p.theme.color.textMuted};
    font-size: ${p => p.theme.type.scale.sm.size};
    font-weight: 400;
  }
`

const Group = styled.div`
  display: grid;
  gap: ${p => p.theme.space.xs};
`

const GroupLabel = styled.h4`
  color: ${p => p.theme.color[p.$tone] ?? p.theme.color.textMuted};
  font-size: ${p => p.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.05em;
  margin: 0;
  text-transform: uppercase;
`

const List = styled.ul`
  color: ${p => p.theme.color.text};
  display: grid;
  font-size: ${p => p.theme.type.scale.md.size};
  gap: ${p => p.theme.space.sm};
  line-height: ${p => p.theme.type.scale.md.lineHeight};
  margin: 0;
  padding-inline-start: 1.1rem;

  ul {
    color: ${p => p.theme.color.textMuted};
    font-size: ${p => p.theme.type.scale.sm.size};
    gap: ${p => p.theme.space.xs};
    line-height: ${p => p.theme.type.scale.sm.lineHeight};
    margin-top: ${p => p.theme.space.xs};
  }
`

const Note = styled.p`
  color: ${p => p.theme.color.textMuted};
  font-size: ${p => p.theme.type.scale.sm.size};
  margin: 0;
  text-align: center;
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${p => p.theme.space.sm};

  > button {
    flex: 1 1 8rem;
    min-width: 0;
  }
`

const GROUP_TONE = { Added: 'accent', Changed: 'info', Fixed: 'good', Removed: 'warn' }

export const formatReleaseDate = date => {
  if (!date) return null
  const parsed = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return null
  return parsed.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}

export const ReleaseNotes = ({ entry, showHeading = true }) => (
  <Release aria-label={`Version ${entry.version}`}>
    {showHeading && (
      <ReleaseHeading>
        <span>Version {entry.version}</span>
        {entry.date && <small>{formatReleaseDate(entry.date)}</small>}
      </ReleaseHeading>
    )}
    {entry.sections.map(section => (
      <Group key={section.kind}>
        <GroupLabel $tone={GROUP_TONE[section.kind]}>{section.label}</GroupLabel>
        <List>
          {section.items.map(item => (
            <li key={item.text}>
              {item.text}
              {item.details?.length > 0 && (
                <List as="ul">{item.details.map(detail => <li key={detail}>{detail}</li>)}</List>
              )}
            </li>
          ))}
        </List>
      </Group>
    ))}
  </Release>
)

const FullChangelog = ({ loader }) => {
  const [changelog, setChangelog] = useState(null)
  const [failed, setFailed] = useState(false)
  const [shown, setShown] = useState(FULL_PAGE_SIZE)

  useEffect(() => {
    let live = true
    loader().then(
      entries => { if (live) setChangelog(entries) },
      () => { if (live) setFailed(true) },
    )
    return () => { live = false }
  }, [loader])

  if (failed) return <Note role="status">Couldn’t load the changelog. Try again later.</Note>
  if (!changelog) return <Note role="status">Loading…</Note>
  return (
    <>
      {changelog.slice(0, shown).map(entry => <ReleaseNotes entry={entry} key={entry.version} />)}
      {shown < changelog.length && (
        <Button type="button" variant="neutral" onClick={() => setShown(count => count + FULL_PAGE_SIZE)}>
          Show older updates
        </Button>
      )}
    </>
  )
}

/**
 * The What's new pop up (`view="recent"`, with the unseen `entries` summarized and `more` items
 * left out) and the full player-facing changelog (`view="full"`). `version` is the running app's.
 */
const WhatsNewDialog = ({ version, entries = [], more = 0, initialView = 'recent', onClose, loader = loadChangelog }) => {
  const [view, setView] = useState(initialView)
  const titleId = useId()
  const primaryRef = useRef(null)
  const bodyRef = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    primaryRef.current?.focus()
    bodyRef.current?.scrollTo?.(0, 0)
  }, [view])

  useEffect(() => {
    const onKeyDown = event => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      onCloseRef.current?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const full = view === 'full'
  const single = entries.length === 1

  return createPortal(
    <Overlay
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-whats-new
      onClick={event => { if (event.target === event.currentTarget) onClose?.() }}
    >
      <Card $raised>
        <Header>
          <Eyebrow>{full ? 'Changelog' : 'What’s new'}</Eyebrow>
          <Title id={titleId}>{full ? 'Every update to Tens' : `Version ${version}`}</Title>
        </Header>
        <Body ref={bodyRef} tabIndex={-1}>
          {full
            ? <FullChangelog loader={loader} />
            : entries.map(entry => <ReleaseNotes entry={entry} key={entry.version} showHeading={!single || entry.version !== version} />)}
          {!full && more > 0 && <Note>And {more} more {more === 1 ? 'change' : 'changes'} in the full changelog.</Note>}
        </Body>
        <Actions>
          {full ? (
            <>
              {initialView !== 'full' && (
                <Button type="button" variant="neutral" onClick={() => setView('recent')}>Back</Button>
              )}
              <Button ref={primaryRef} type="button" variant="primary" onClick={() => onClose?.()}>Close</Button>
            </>
          ) : (
            <>
              <Button type="button" variant="neutral" onClick={() => setView('full')}>See full changelog</Button>
              <Button ref={primaryRef} type="button" variant="primary" onClick={() => onClose?.()}>Got it</Button>
            </>
          )}
        </Actions>
      </Card>
    </Overlay>,
    document.body,
  )
}

export default WhatsNewDialog
