import styled from 'styled-components'
import Button from 'components/Button'
import { Card, Footer, Hero, Layout, Lead, Status, Tile, Title } from './ChapterLayout'

const SceneStatus = styled(Status)`
  background: color-mix(in srgb, ${({ theme }) => theme.color.accent} 8%, ${({ theme }) => theme.color.surface});
  border-color: color-mix(in srgb, ${({ theme }) => theme.color.accent} 25%, ${({ theme }) => theme.color.border});
  color: ${({ theme }) => theme.color.accent};
`

const SceneTitle = styled(Title)`
  margin-top: 0.75rem;
  overflow-wrap: anywhere;
`

const Story = styled.div`
  display: grid;
  gap: 0.5625rem;
`

const Log = styled.p`
  background: ${({ theme }) => theme.color.surfaceSunken};
  border-inline-start: 2px solid ${({ theme }) => theme.color.accent};
  color: ${({ theme }) => theme.color.text};
  font: 0.8rem/1.5 ${({ theme }) => theme.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  white-space: pre-line;
`

const LogCard = styled(Card)`
  background: ${({ theme }) => theme.color.surfaceSunken};

  p { padding-inline-start: 0.625rem; }
`

const OpeningScene = ({ body, copyId, finishLabel, heading, icon, index, onAction, openingFinale, title, titleId, total }) => {
  const actionLabel = openingFinale ? 'Continue' : index === total - 1 ? finishLabel : 'Next'
  return (
    <Layout>
      <SceneStatus>The Last Bit</SceneStatus>
      <Hero>
        <Tile aria-hidden="true">{icon}</Tile>
        <SceneTitle id={titleId} ref={heading} tabIndex={-1}>{title}</SceneTitle>
      </Hero>
      <Story id={copyId}>
        {body.split('\n\n').map((paragraph, i) => paragraph.includes('\n')
          ? <LogCard key={i}><Log>{paragraph}</Log></LogCard>
          : <Card key={i}><Lead>{paragraph}</Lead></Card>)}
      </Story>
      <Footer>
        <Button onClick={onAction} aria-label={actionLabel} type="button" variant="primary">
          {actionLabel} <span aria-hidden="true">→</span>
        </Button>
        {(openingFinale || total > 1) && <small>{openingFinale ? 'Final scene' : `Scene ${index + 1} of ${total}`}</small>}
      </Footer>
    </Layout>
  )
}

export default OpeningScene
