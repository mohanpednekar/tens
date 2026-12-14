import { useEffect, useState } from 'react'
import styled from 'styled-components'
import Button from 'components/Button'
import { formatOfflineDuration, getFoundrySpeedRemainingSeconds } from 'game/engine'

const Settings = styled.section`
  display: grid;
  gap: ${props => props.theme.space.xs};
  border-top: 1px solid ${props => props.theme.color.border};
  color: ${props => props.theme.color.textMuted};
  padding: 0.6rem 0.75rem;
  font-size: ${props => props.theme.type.scale.sm.size};

  &[hidden] { display: none; }

  label { color: ${props => props.theme.color.text}; font-weight: 600; }
  input { width: 100%; margin: 0; accent-color: ${props => props.theme.color.accent}; }
  button {
    background-color: color-mix(in srgb, ${props => props.theme.color.surfaceSunken} 45%, ${props => props.theme.color.surface});
    border-width: 1px;
    border-color: color-mix(in srgb, currentColor 45%, transparent);
  }
`

const SettingRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${props => props.theme.space.sm};
  font-variant-numeric: tabular-nums;
`

const rangeKeys = ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Home', 'End', 'PageDown', 'PageUp']

const pair = speed => `${speed}× / ${Number((1 / speed).toFixed(3))}×`

export default function FoundrySpeed({
  state, speed, maximum, id, hidden, label = 'Foundry speed', followsDataStream, onSave, onFollowDataStream,
}) {
  const [selection, setSelection] = useState(null)
  const [now, setNow] = useState(Date.now)
  const remaining = getFoundrySpeedRemainingSeconds(state, now)
  const sliderId = `${id}-slider`
  const cooldownId = `${id}-cooldown`
  const speedHintId = `${id}-speed-hint`
  const sliderValue = selection ?? Math.round(speed)
  const pending = selection != null && selection !== speed
  const locked = remaining > 0
  const previewRoundedSpeed = event => {
    if (selection == null && sliderValue !== speed) setSelection(event.currentTarget.valueAsNumber)
  }

  useEffect(() => {
    if (!locked) return undefined
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [locked])

  return (
    <Settings id={id} hidden={hidden} aria-label={label}>
      <SettingRow>
        <label htmlFor={sliderId}>{label}</label>
        <span>{followsDataStream ? 'Data Stream ·' : 'Active'} {pair(speed)}</span>
      </SettingRow>
      <input id={sliderId} type="range" min={1} max={maximum} step={1} value={sliderValue}
        aria-valuetext={pair(sliderValue)} aria-describedby={locked ? `${speedHintId} ${cooldownId}` : speedHintId}
        disabled={locked}
        onClick={previewRoundedSpeed}
        onKeyUp={event => {
          if (rangeKeys.includes(event.key)) previewRoundedSpeed(event)
        }}
        onChange={event => setSelection(Number(event.target.value))} />
      <span id={speedHintId}>{(selection ?? speed) === 1
        ? 'Fills steadily and reaches full sooner.'
        : 'Fills faster when empty, slower near full.'}</span>
      {pending && (
        <SettingRow>
          <span>Pending {pair(selection)}</span>
          <Button variant="primary" disabled={locked} onClick={() => onSave(selection)}>Apply</Button>
        </SettingRow>
      )}
      {!pending && !locked && onFollowDataStream && (
        <SettingRow>
          <Button onClick={onFollowDataStream}>Use Data Stream speed</Button>
        </SettingRow>
      )}
      {locked && <span id={cooldownId}>Cooldown {formatOfflineDuration(Math.ceil(remaining))}</span>}
    </Settings>
  )
}
