import styled, { keyframes } from 'styled-components'
import { RISING_TEN_HEIGHTS } from 'theme/risingTen'

// The icon and splash use the same trailer silhouette, scaled uniformly.
const baseline = 304
const heights = RISING_TEN_HEIGHTS.map(height => height / RISING_TEN_HEIGHTS.at(-1) * baseline)
const offsets = [0, 70, 141, 211, 281, 352, 422, 493, 563, 634]
// A rolling rise, overshoot and settle, like the trailer's title reveal.
const bounce = keyframes`
  0%, 100% { transform: scaleY(0.84); }
  24% { transform: scaleY(1.14); }
  46% { transform: scaleY(0.96); }
  63% { transform: scaleY(1.035); }
  80% { transform: scaleY(1); }
`

const Screen = styled.main`
  align-content: center;
  background: radial-gradient(ellipse at 50% 47%,
    color-mix(in srgb, ${p => p.theme.color.accent} 10%, ${p => p.theme.color.page}), ${p => p.theme.color.page} 68%);
  box-sizing: border-box;
  color: ${p => p.theme.color.text};
  display: grid;
  gap: 0.9rem;
  inset: 0;
  justify-items: center;
  padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
    max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
  position: fixed;
  text-align: center;

  svg {
    color: ${p => p.theme.color.accent};
    inline-size: clamp(6rem, 40vw, 11rem);
    max-inline-size: 100%;
    max-block-size: 20dvh;
    overflow: visible;
  }
  rect {
    animation: ${bounce} 1.55s ease-in-out infinite;
    animation-delay: var(--phase);
    transform-box: fill-box;
    transform-origin: center bottom;
  }
  @media (prefers-reduced-motion: reduce) {
    rect { animation: none; }
  }
  h1 {
    font: 700 clamp(2.25rem, 11vw, 4rem)/1 ${p => p.theme.font.display};
    letter-spacing: 0.12em;
    margin: 0;
    padding-inline-start: 0.12em;
  }
  p {
    color: ${p => p.theme.color.textMuted};
    font: 500 0.8rem/1.35 ${p => p.theme.font.body};
    margin: 0.2rem 0 0;
    min-block-size: 2.7em;
    max-inline-size: 27ch;
    overflow-wrap: anywhere;
  }
`

const Choices = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  justify-content: center;
  button {
    background: ${p => p.theme.color.surfaceRaised};
    border: 1px solid ${p => p.theme.color.accent};
    border-radius: 0.65rem;
    color: ${p => p.theme.color.text};
    cursor: pointer;
    font: 600 0.85rem/1.2 ${p => p.theme.font.body};
    min-height: 44px;
    padding-inline: 0.8rem;
  }
  button:focus-visible {
    outline: 2px solid ${p => p.theme.color.accent};
    outline-offset: 2px;
  }
`

const StartupSplash = ({ message, onPlayOffline, onRetry }) => <Screen>
  <svg viewBox="0 0 676 304" fill="currentColor" aria-hidden="true" focusable="false">
    {heights.map((height, index) => <rect key={offsets[index]} x={offsets[index]} y={baseline - height} width={42}
      height={height} rx={21} style={{ '--phase': `${(index - heights.length) * 70}ms` }} />)}
  </svg>
  <h1>TENS</h1>
  <p role="status">{message}</p>
  {(onPlayOffline || onRetry) && <Choices>
    {onRetry && <button type="button" onClick={onRetry}>Retry iCloud</button>}
    {onPlayOffline && <button type="button" onClick={onPlayOffline}>Play offline</button>}
  </Choices>}
</Screen>

export default StartupSplash
