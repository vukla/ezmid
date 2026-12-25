import styled from "styled-components"

import { Text } from "@/components/Text/Text"
import { glowingText, glowingTextAccent } from "@/styles/sharedStyles"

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
    span { ${glowingTextAccent} }
  }
`
export const List = styled.ul`
  display: flex;
  gap: ${({ theme }) => theme.fixedSpacing.xl};
`
export const Item = styled(Text)`
  color: ${({ theme }) => theme.colors.textMuted};
  transition: .15s;

  &:hover, &:focus-visible { ${glowingText} }
`