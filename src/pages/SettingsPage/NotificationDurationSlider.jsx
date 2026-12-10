import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import {
  MIN_ACHIEVEMENT_NOTIFICATION_SECONDS,
  MAX_ACHIEVEMENT_NOTIFICATION_SECONDS,
} from 'components/AchievementToasts/preference'

const Slider = styled.input`
  accent-color: ${props => props.theme.color.accent};
  cursor: pointer;
  display: block;
  margin: 0;
  min-height: 2.75rem;
  width: 100%;

  &:focus-visible {
    border-radius: ${props => props.theme.radius.sm};
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }
`

const Labels = styled.div`
  color: ${props => props.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${props => props.theme.color.text}; }
`

export default function NotificationDurationSlider({ seconds, onCommit }) {
  const inputRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const current = preview ?? seconds

  // React's range onChange runs for every input event. Native change commits the
  // value on release or keyboard selection, so dragging past 5 s doesn't award it.
  useEffect(() => {
    const slider = inputRef.current
    const commit = () => {
      onCommit(slider.valueAsNumber)
      setPreview(null)
    }
    slider.addEventListener('change', commit)
    return () => slider.removeEventListener('change', commit)
  }, [onCommit])

  return (
    <>
      <Slider
        aria-label="Achievement notification duration"
        aria-valuetext={`${current} seconds`}
        max={MAX_ACHIEVEMENT_NOTIFICATION_SECONDS}
        min={MIN_ACHIEVEMENT_NOTIFICATION_SECONDS}
        onChange={event => setPreview(event.currentTarget.valueAsNumber)}
        ref={inputRef}
        step={1}
        type="range"
        value={current}
      />
      <Labels aria-hidden="true">
        <span>{MIN_ACHIEVEMENT_NOTIFICATION_SECONDS} s</span>
        <strong>{current} s</strong>
        <span>{MAX_ACHIEVEMENT_NOTIFICATION_SECONDS} s</span>
      </Labels>
    </>
  )
}
