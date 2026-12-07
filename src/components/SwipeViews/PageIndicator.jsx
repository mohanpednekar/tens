import styled from 'styled-components'

const Indicator = styled.div`
  align-items: center;
  background: ${props => props.theme.color.surfaceRaised};
  border: 1px solid ${props => props.theme.color.border};
  border-radius: 999px;
  bottom: ${props => props.$inset};
  display: flex;
  gap: 5px;
  opacity: 0;
  padding: 5px 8px;
  pointer-events: none;
  position: fixed;
  transform: translateX(-50%);
  transition: opacity 160ms ease-out;
  width: max-content;
  z-index: 39;

  &[data-visible] {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

const Dot = styled.span`
  background: ${props => props.$current ? props.theme.color.text : props.theme.color.textMuted};
  border-radius: 50%;
  height: 5px;
  opacity: ${props => props.$current ? 1 : 0.5};
  width: 5px;
`

export const PageIndicator = ({ swipe, inset }) => swipe.enabled && (
  <Indicator ref={swipe.indicator} aria-hidden="true" data-page-indicator="" $inset={inset}>
    {swipe.views.map(view => <Dot key={view.id} $current={view.id === swipe.active} data-current={view.id === swipe.active ? '' : undefined} />)}
  </Indicator>
)
