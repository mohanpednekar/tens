import styled from 'styled-components'

const Grid = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
  gap: 0.35rem;
  margin: 0;
  min-width: 0;
`

const Tile = styled.div`
  display: grid;
  align-content: start;
  gap: 0.12rem;
  min-width: 0;
  padding: 0.37rem 0.48rem;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 0.55rem;
  background: ${({ theme }) => theme.color.surfaceSunken};
  overflow-wrap: anywhere;

  dt { color: ${({ theme }) => theme.color.textMuted}; font-size: 0.78rem; }
  dd { color: ${({ theme }) => theme.color.text}; font-size: 0.875rem; line-height: 1.25; font-weight: 700; font-variant-numeric: tabular-nums; margin: 0; }
  small { display: block; color: ${({ theme }) => theme.color.textMuted}; font-size: 0.78rem; font-weight: 400; }
`

const Note = styled.p`
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.8rem;
  line-height: 1.4;
  margin: 0.3rem 0 0;
  overflow-wrap: anywhere;
`

export default function ItemDetails({ stats, note }) {
  return (
    <>
      <Grid>
        {stats.map(([label, value, hint]) => (
          <Tile key={label}>
            <dt>{label}</dt>
            <dd>{value}{hint && <small>{hint}</small>}</dd>
          </Tile>
        ))}
      </Grid>
      {note && <Note>{note}</Note>}
    </>
  )
}
