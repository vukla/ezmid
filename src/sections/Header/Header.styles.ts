import styled, { css } from "styled-components"
import { Text } from "@/components/Text/Text"

export const Header = styled.header`
  width: 100%;
  padding: 48px 96px;
  display: flex;
  justify-content: space-between;
  position: absolute;
  top: 0; left: 0;
  z-index: 5;
`
export const Logo = styled(Text)`
  display: inline-block;
  text-box: trim-start cap alphabetic;
  
  &:hover, &:focus-visible {
    span { 
      ${({ theme }) => css`
        color: ${theme.colors.accentHover};
        text-shadow: 0 0 16px ${theme.colors.accentHover}80;
      `}
    }
  }
`
export const List = styled.ul`
  display: flex;
  gap: ${({ theme }) => theme.fixedSpacing.xl};
`
export const Item = styled(Text)`
  color: ${({ theme }) => theme.colors.textMuted};
  transition: .15s;

  &:hover, &:focus-visible { 
    ${({ theme }) => css`
      color: ${theme.colors.text};
      text-shadow: 0 0 8px ${theme.colors.text}80;
    `}
  }
`