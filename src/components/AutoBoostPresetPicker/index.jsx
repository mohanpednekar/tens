import Button from 'components/Button'
import { COMPUTE_BOOST_DISPLAY } from 'components/BoostTimerBar'
import { COMPUTE_BOOST_PRESETS } from 'game/layers'
import styled, { css } from 'styled-components'

// A segmented choice: full width, one equal-width labeled button per preset (Turbo / Balanced / Eco).
const Row = styled.div`
  display: grid;
  gap: clamp(0.2rem, 1.2vw, 0.4rem);
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`

// The selected option is identified by styling alone (tinted fill + bold + thicker border), no tick.
const PresetButton = styled(Button)`
  min-width: 0;
  min-height: 2.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.3rem 0.15rem;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  line-height: 1.2;
  white-space: normal;
  overflow-wrap: anywhere;
  width: 100%;

  ${props => props.$selected && css`
    background: color-mix(in srgb, ${props.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`

// Shared preset for automatic boost spending. Explicit manual activations are unchanged.
const AutoBoostPresetPicker = ({ value, onChange }) => (
  <Row role="group" aria-label="default boost preference">
    {Object.keys(COMPUTE_BOOST_PRESETS).map(boostType => {
      const display = COMPUTE_BOOST_DISPLAY[boostType]
      const selected = value === boostType
      return (
        <PresetButton
          key={`auto-${boostType}`}
          aria-label={`set default boost to ${display.label.toLowerCase()}`}
          aria-pressed={selected}
          onClick={() => onChange(boostType)}
          title={`Default boost: ${display.label}${selected ? ' (selected)' : ''}`}
          type="button"
          variant={selected ? 'prestige' : 'neutral'}
          $selected={selected}
        >
          <span aria-hidden="true">{display.icon}</span>
          <span>{display.label}</span>
        </PresetButton>
      )
    })}
  </Row>
)

export default AutoBoostPresetPicker
