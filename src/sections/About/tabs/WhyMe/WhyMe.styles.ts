import styled, { css } from "styled-components"
import { tabBackground } from "@/styles/sharedStyles"
import { Text } from "@/components/Text/Text"

export const WhyMe = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.fixedSpacing.xxl};
  position: relative;
`
export const Background = styled.div`
  ${tabBackground}
  width: calc(180% + 200px);
  height: calc(180% + 100px);
  inset: -80%;
  pointer-events: none;
`
export const Card = styled.div`
  min-height: 375px;
  position: relative;
  box-shadow: 5px 5px 15px rgba(0, 0, 0, .25);
  z-index: 2;

  ${({ theme }) => css`
    padding: ${theme.fixedSpacing.l};
    background: ${theme.colors.background};
  `}
`
export const CardBackground = styled.div`
  ${tabBackground}
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to right,
    ${({ theme }) => theme.colors.background} 45%,
    transparent 100%
  );
  inset: 0;
  pointer-events: none;
  z-index: 2;
`
export const TextWrapper = styled.div`
  max-width: 78%;
  position: relative;
  z-index: 3;
`
export const Title = styled(Text)`
  margin-bottom: ${({ theme }) => theme.fixedSpacing.xs};
`
export const Description = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.fixedSpacing.xs};
`
export const Image = styled.div`
  height: 100%;
  position: absolute;
  right: -${({ theme }) => theme.fixedSpacing.xl}; bottom: 0;
  pointer-events: none;
  z-index: 1;
  ${({ theme }) => css`
    mask-image: 
      linear-gradient(to top, transparent 0%, ${theme.colors.background} 18%),
      linear-gradient(to right, transparent 0%, ${theme.colors.background} 22%);
  `}
  mask-composite: intersect;
  -webkit-mask-composite: source-in;
`