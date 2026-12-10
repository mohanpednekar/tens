import styled from 'styled-components'

export const Layout = styled.div`
  display: flex;
  flex-direction: column;
  font-variant-numeric: tabular-nums;
  margin-inline: auto;
  max-width: 29rem;
  min-height: 100%;
  padding: calc(1.5rem + env(safe-area-inset-top))
    calc(1.1875rem + env(safe-area-inset-right))
    calc(1.25rem + env(safe-area-inset-bottom))
    calc(1.1875rem + env(safe-area-inset-left));
  width: 100%;
`

export const Status = styled.span`
  align-items: center;
  align-self: flex-start;
  background: color-mix(in srgb, ${({ theme }) => theme.color.good} 10%, ${({ theme }) => theme.color.surface});
  border: 1px solid color-mix(in srgb, ${({ theme }) => theme.color.good} 30%, ${({ theme }) => theme.color.border});
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme }) => theme.color.good};
  display: inline-flex;
  font-size: 0.625rem;
  font-weight: 700;
  gap: 0.4375rem;
  letter-spacing: 0.12em;
  padding: 0.3125rem 0.6875rem;
  text-transform: uppercase;

  &::before {
    background: currentColor;
    border-radius: 50%;
    content: '';
    flex: 0 0 0.375rem;
    height: 0.375rem;
  }
`

export const Hero = styled.header`
  margin-block: 1.75rem 1.375rem;
`

export const Title = styled.h2`
  font: 700 clamp(1.875rem, 9.75vw, 2.375rem)/1.04 ${({ theme }) => theme.font.display};
  letter-spacing: -0.036em;
  margin: 0 0 0.75rem;
  outline: none;
`

export const Lead = styled.p`
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
`

export const Card = styled.article`
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 0.8125rem 0.75rem;
`

export const Tile = styled.span`
  background: ${({ theme }) => theme.color.surfaceSunken};
  border-radius: ${({ theme }) => theme.radius.md};
  display: grid;
  font-size: 1.1875rem;
  height: 2.375rem;
  place-items: center;
  width: 2.375rem;
`

export const Footer = styled.footer`
  margin-top: auto;
  padding-top: 1.1875rem;

  button { min-height: 2.9375rem; width: 100%; }
  small {
    color: ${({ theme }) => theme.color.textMuted};
    display: block;
    font-size: 0.625rem;
    margin-top: 0.4375rem;
    text-align: center;
  }
`
