import Button from 'components/Button'
import styled, { css } from 'styled-components'

// Segmented choice (full width, equal-width labeled buttons) for what a booster Trial reward does when its tier has
// room: Ask each time (default), always Save the unit, or always Spend it as a boost. Lives on Firmware → Prestige.
const Row = styled.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`

const ChoiceButton = styled(Button)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${props => props.$selected && css`
    background: color-mix(in srgb, ${props.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`

const OPTIONS = [
  { id: 'ask', icon: '❓', label: 'Ask', title: 'Ask each time a booster reward arrives with room to store it.' },
  { id: 'save', icon: '💾', label: 'Store', title: 'Always store the reward as a unit.' },
  { id: 'spend', icon: '⚡', label: 'Spend', title: 'Always use the reward at once as a boost (the preset chosen on Firmware → Automation).' },
]

const TrialRewardToggle = ({ value, onChange }) => (
  <Row role="group" aria-label="sprint reward choice">
    {OPTIONS.map(option => {
      const selected = value === option.id
      return (
        <ChoiceButton
          key={option.id}
          aria-label={`sprint rewards: ${option.id}`}
          aria-pressed={selected}
          onClick={() => onChange(option.id)}
          title={`${option.title}${selected ? ' (selected)' : ''}`}
          type="button"
          variant={selected ? 'prestige' : 'neutral'}
          $selected={selected}
        >
          {`${option.icon} ${option.label}`}
        </ChoiceButton>
      )
    })}
  </Row>
)

export default TrialRewardToggle
