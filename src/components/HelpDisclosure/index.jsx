import { useId, useState } from 'react'
import styled from 'styled-components'
import Button from 'components/Button'

// "How it works": the screen's nouns, verbs and how they feed each other, one line each. Collapsed by
// default, so it stays available after the one-time guides without adding text to the screen.
const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  width: 100%;

  > button { min-height: 2rem; padding: 0.25rem 0.8rem; font-size: 0.8rem; }
`

const List = styled.dl`
  width: 100%;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.4rem 0.7rem;
  margin: 0;
  padding: 0.7rem 0.8rem;
  border: 1px solid ${props => props.theme.color.borderStrong};
  border-radius: ${props => props.theme.radius.lg};
  background: ${props => props.theme.color.surface};
  color: ${props => props.theme.color.text};
  font-size: 0.82rem;
  line-height: 1.35;
  text-align: left;

  dt { font-weight: 700; }
  dd { margin: 0; color: ${props => props.theme.color.textMuted}; }
`

/** @param {{ items: [string, string][] }} props term / explanation pairs */
const HelpDisclosure = ({ items }) => {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <Wrap>
      <Button type="button" variant="neutral" aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)}>
        ❓ How it works
      </Button>
      {open && (
        <List id={id}>
          {items.map(([term, text]) => [<dt key={`${term}-term`}>{term}</dt>, <dd key={`${term}-text`}>{text}</dd>])}
        </List>
      )}
    </Wrap>
  )
}

export default HelpDisclosure
