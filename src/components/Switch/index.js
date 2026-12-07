import styled from 'styled-components'
import { gameOnly } from 'theme/game'

// Accessible on/off switch (a <button> with aria-pressed): a pill track + sliding knob, used for
// every Firmware automation pause/resume control and Buy max. Callers pass `$on` (visual state) alongside
// `aria-pressed`; the accessible name comes from the caller's aria-label. The off track uses
// `textMuted` (not `borderStrong`) so the control clears WCAG 1.4.11's 3:1 against `surface` in both
// themes (borderStrong measured ~1.7:1); see tokens.contrast.test.js.
const Switch = styled.button.attrs({ type: 'button' })`
  background: ${props => (props.$on ? props.theme.color.good : props.theme.color.textMuted)};
  border: none;
  border-radius: 999px;
  cursor: pointer;
  flex: 0 0 auto;
  height: 1.5rem;
  margin: 0;
  padding: 0;
  position: relative;
  transition: background ${props => props.theme.motion.duration.base} ${props => props.theme.motion.easing.standard};
  width: 2.6rem;

  &::after {
    background: #fff;
    border-radius: 50%;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
    content: '';
    height: 1.1rem;
    left: ${props => (props.$on ? 'calc(100% - 1.1rem - 0.2rem)' : '0.2rem')};
    position: absolute;
    top: 0.2rem;
    transition: left ${props => props.theme.motion.duration.base} ${props => props.theme.motion.easing.standard};
    width: 1.1rem;
  }

  ${gameOnly`
    box-shadow: inset 0 2px 3px ${p => p.theme.game.bevelLow}, 0 0 0 1.5px color-mix(in srgb, ${p => p.theme.game.frame} 50%, transparent);

    &::after {
      background: linear-gradient(to bottom, #fff, #d9dce6);
      box-shadow: 0 2px 0 rgba(0, 0, 0, 0.35), 0 1px 3px rgba(0, 0, 0, 0.4);
    }
  `}

  &:focus-visible {
    outline: 2px solid ${props => props.theme.color.accent};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &::after {
      transition: none;
    }
  }
`

export default Switch
