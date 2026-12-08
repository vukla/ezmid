import styled, { css } from "styled-components"
import { tabBackground } from "../../../../styles/sharedStyles"

export const Skills = styled.div`
  width: 100%;
`
export const Tabs = styled.div`
  width: 100%;
  display: flex;
  margin-bottom: 25px;
  position: relative;
  z-index: 4;
`
export const Tab = styled.button<{ $active: boolean }>`
  width: 50%;
  text-align: center;
  cursor: pointer;
  background: ${({ theme, $active }) => $active && theme.colors.accent};
`

export const Content = styled.div`
  width: 100%;
`
export const Background = styled.div`
  ${tabBackground}
`
export const BackgroundGradient = styled.div`
  width: 50%;
  height: 100%;
  ${({ theme }) => css`
    background: linear-gradient(
      to right,
      transparent 0%,
      ${theme.colors.surface} 75%
    );
  `};
  position: absolute;
  top: 0; right: 0;
  z-index: 2;
`