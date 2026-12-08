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
  align-items: stretch;
  gap: ${({ theme }) => theme.fixedSpacing.l};
`
export const Tab = styled.div<{$active?: boolean}>`
  min-width: 0;
  background: ${({ theme }) => theme.colors.surface};
  transition: all .3s;
  position: relative;
  overflow: hidden;

  ${({ $active }) => $active && css`
    display: flex;
    flex: 1;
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
  flex-shrink: 0;
  padding: ${({ theme }) => theme.fixedSpacing.xxl};
  writing-mode: vertical-rl;
  text-align: end;
  user-select: none;
  cursor: pointer;
  z-index: 2;
  
  span {
    font-size: 4rem;
    display: inline-block;
    transform: rotate(180deg);
  }

  ${({ $active, theme }) => $active && css`
    background: ${theme.colors.accent};
    cursor: default;

    span { visibility: hidden }
  `}
`