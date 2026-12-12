import styled, { css, keyframes } from 'styled-components'
import { ATTENTION_HIGH } from 'game/navAttention'

const pulseHigh = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.86); opacity: 0.85; }
`

const dotSize = (level, weight) => (
  level === ATTENTION_HIGH ? [0, 10, 11, 12, 12] : [0, 4, 6, 8, 10]
)[weight]

export const AttentionDot = styled.span`
  background: ${props => props.$emphasis === ATTENTION_HIGH
    ? (props.$dark ? '#ff8b42' : '#bf4b00')
    : props.theme.color.good};
  border-radius: 50%;
  display: block;
  position: absolute;
  right: ${p => p.$header ? '0' : '0.22rem'};
  top: ${p => p.$header ? '0' : '0.18rem'};
  pointer-events: none;
  height: ${props => dotSize(props.$emphasis, props.$weight)}px;
  width: ${props => dotSize(props.$emphasis, props.$weight)}px;

  ${props => props.$emphasis === ATTENTION_HIGH && css`
    box-shadow: 0 0 0 2px ${props.theme.color.surfaceRaised};
    animation: ${pulseHigh} 1.4s ease-in-out infinite;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `}
`

