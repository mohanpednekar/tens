import { useCallback, useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import Button from 'components/Button'
import { availableAppIconBridge } from 'services/appIcon'
import { Section, StatusText } from './styles'
import powerOfTen from './app-icons/power-of-ten.png'
import trailerBars from './app-icons/trailer-bars.png'

const iconChoices = [
  { id: 'default', name: 'Trailer bars', image: trailerBars },
  { id: 'powerOfTen', name: '10ⁿ', detail: '10 to the power of n', image: powerOfTen },
]
const iconLabel = selected => iconChoices.find(choice => choice.id === selected)?.name ?? 'Custom'

const Choices = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`

const IconChoice = styled(Button)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.55rem 0.25rem;
  min-width: 0;

  img {
    width: min(3rem, 100%);
    aspect-ratio: 1;
    border-radius: 22%;
  }

  small { color: inherit; }
`

export function useAppIcon() {
  const [bridge] = useState(availableAppIconBridge)
  const [status, setStatus] = useState(null)
  const [changing, setChanging] = useState(false)
  const [error, setError] = useState('')
  const current = useRef(0)
  const pending = useRef(false)

  const refresh = useCallback(async () => {
    if (!bridge || pending.current) return
    const ticket = ++current.current
    try {
      const next = await bridge.read()
      if (ticket === current.current) setStatus(next)
    } catch { /* Unsupported or unavailable UI stays hidden; a transient refresh keeps last confirmed state. */ }
  }, [bridge])

  useEffect(() => {
    if (!bridge) return
    void refresh()
    const onVisible = () => { if (document.visibilityState === 'visible') void refresh() }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      current.current += 1
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [bridge, refresh])

  const select = async icon => {
    if (!bridge || !status?.supported || pending.current || status.selected === icon) return
    const ticket = ++current.current
    pending.current = true
    setChanging(true)
    setError('')
    try {
      const actual = await bridge.select(icon)
      if (ticket !== current.current) return
      setStatus(actual)
      if (actual.selected !== icon) setError('The device did not switch icons. Try again.')
    } catch {
      if (ticket !== current.current) return
      setError('Could not change the app icon. Try again.')
      try {
        const actual = await bridge.read()
        if (ticket === current.current) setStatus(actual)
      } catch { /* Keep the last system-confirmed icon. */ }
    } finally {
      pending.current = false
      if (ticket === current.current) setChanging(false)
    }
  }

  if (!status?.supported) return null
  return { selected: status.selected, label: iconLabel(status.selected), changing, error, select, refresh }
}

export default function AppIconSettings({ setting }) {
  return (
    <Section aria-label="App icon choices">
      <h2>App Icon</h2>
      <Choices role="group" aria-label="Home Screen icon">
        {iconChoices.map(({ id, name, detail, image }) => (
          <IconChoice
            aria-label={detail ?? name}
            aria-pressed={setting.selected === id}
            disabled={setting.changing}
            key={id}
            onClick={() => void setting.select(id)}
            type="button"
            variant={setting.selected === id ? 'primary' : 'neutral'}
          >
            <img alt="" src={image} />
            <span>{name}</span>
            {id === 'default' && <small>Default</small>}
          </IconChoice>
        ))}
      </Choices>
      {setting.changing && <StatusText role="status">Waiting for your device…</StatusText>}
      {setting.error && <StatusText role="alert">{setting.error}</StatusText>}
    </Section>
  )
}
