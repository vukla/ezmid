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
export const Char = styled.div`
  width: min-content;
  height: 100%;
  display: grid;
  position: absolute;
  right: 0;
  z-index: -1;
  pointer-events: none;
`
const sfStyles = css`
  height: 100%;
  grid-area: 1 / 1;
`
export const Body = styled.div`
  ${sfStyles}
  position: relative;
  right: -16px;
`
export const Shards = styled.div`
  ${sfStyles}
  position: relative;
  right: 24px;
`
export const Smoke = styled.div`
  ${sfStyles}
`
export const BackgroundColumn = styled.div`
  width: 600px;
  height: 3000px;
  ${({ theme }) => css`
    background: linear-gradient(
      180deg,
      ${theme.colors.backgroundDark} 0%,
      ${theme.colors.background} 100%
    );
  `}
  position: absolute;
  top: -750px; right: 250px;
  transform: rotate(45deg);
  z-index: -2;
  pointer-events: none;
`
export const Glow = styled.div`
  width: 600px;
  height: 600px;
  position: absolute;
  bottom: 100px; right: 50px;
  ${({ theme }) => css`
    background: radial-gradient(
      circle,
      ${theme.colors.accent}66 0%,
      transparent 70%
    );
  `}
  z-index: -1;
  pointer-events: none;
`