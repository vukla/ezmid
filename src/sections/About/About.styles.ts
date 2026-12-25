import styled, { css } from "styled-components"
import { sectionBase } from "../../styles/sharedStyles"

export const About = styled.section`
  ${sectionBase};
  padding: 48px 48px 144px;
  background: ${({ theme }) => theme.colors.background};
`
export const Content = styled.div`
  width: 100%;
  display: flex;
  gap: ${({ theme }) => theme.fixedSpacing.l};
  align-items: stretch;
`
export const Tab = styled.div<{$active?: boolean}>`
  min-width: 0;
  display: flex;
  background: ${({ theme }) => theme.colors.surface};
  transition: all .3s;
  position: relative;
  overflow: hidden;


  ${({ $active }) => $active && css`
    flex: 1;
  `}

  ${({ $active }) => !$active && css`
    &:hover, &:focus-visible {
      background: ${({ theme }) => theme.colors.accentHover};
      cursor: pointer;
    }  
  `}
`
export const TabContent = styled.div`
  width: 100%;
  height: max-content;
  padding: ${({ theme }) => theme.fixedSpacing.xxl};
  display: flex;
  position: relative;
`
export const TabLabel = styled.button<{ $active: boolean }>`
  padding: ${({ theme }) => theme.fixedSpacing.xxl};
  flex-shrink: 0;
  writing-mode: vertical-rl;
  text-align: start;
  user-select: none;
  cursor: pointer;
  z-index: 2;
  
  span {
    display: inline-block;
    transform: rotate(180deg);
  }

  ${({ $active, theme }) => $active && css`
    background: ${theme.colors.accent};
    cursor: default;

    span { opacity: 0 }
  `}
`