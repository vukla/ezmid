import { Text } from "@/components/Text/Text"
import styled, { css } from "styled-components"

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
export const Description = styled(Text)`
  margin-bottom: ${({ theme }) => theme.fixedSpacing.m};
`
export const Character = styled.div`
  display: grid;
  position: absolute;
  right: -64px;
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