import styled, { css } from "styled-components"
import { Text } from "@/components/Text/Text"
import brushStroke from '@/assets/images/hero/BrushStroke.svg'
import { glowingText } from "@/styles/sharedStyles"

export const Hero = styled.section`
  min-height: 100vh;
  padding: 0 96px;
  display: flex;
  position: relative;
  overflow: hidden;
`
export const TextWrapper = styled.div`
  max-width: 750px;
  margin: auto 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.fixedSpacing.m};
`
export const BrushHighlight = styled.span`
  color: ${({ theme }) => theme.colors.text};
  position: relative;
  z-index: 1;
  padding: 4px 8px;

  &::before {
    content: '';
    position: absolute;
    inset: -16px -64px;
    z-index: -1;
    -webkit-mask: url(${brushStroke}) no-repeat center / 100% 100%;
    mask: url(${brushStroke}) no-repeat center / 100% 100%;
    background-color: ${({ theme }) => theme.colors.accent};
  }
`
export const Description = styled(Text)`
  margin-bottom: ${({ theme }) => theme.fixedSpacing.m};
  padding-left: 16px;
  border-left: 5px solid ${({ theme }) => theme.colors.accent};

  span {
    color: ${({ theme }) => theme.colors.text};
    font-weight: 600;
    ${glowingText}
  }
`
export const Character = styled.div`
  display: grid;
  position: absolute;
  right: 0;
  z-index: 2;
  pointer-events: none;
  isolation: isolate;

  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    inset: 0;

    ${({ theme }) => css`
      background: radial-gradient(
        circle at 95% 95%,
        ${theme.colors.accent}40 0%,
        transparent 75%
    );
  `}
  }
`
const sfStyles = css`
  height: 100%;
  grid-area: 1 / 1;
  position: relative;
  top: 0; bottom: 0;
`
export const Body = styled.img`
  ${sfStyles}
  z-index: 2;
`
export const SmallShards = styled.img`${sfStyles}`
export const BigShards = styled.img`${sfStyles}`
export const Background = styled.img`
  position: absolute;
  z-index: 1;
  pointer-events: none;
`