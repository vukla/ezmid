import { sectionBase } from "@/styles/sharedStyles"
import styled, { css } from "styled-components"

export const Workflow = styled.section`
  ${sectionBase}
  padding: 0;
  background: ${({ theme }) => theme.colors.backgroundDark};
  z-index: 4;
`

export const Decoration = styled.div``
export const Image = styled.img`
  height: 250px;
`

export const Step = styled.div<{ $reversed: boolean, $inactive?: boolean }>`
  height: 250px;
  display: flex;
  position: relative;
  overflow: hidden;

  ${({ theme, $reversed }) => css`
    padding: 0 ${theme.fixedSpacing.xxl};
    flex-direction: ${$reversed ? 'row' : 'row-reverse'};
    text-align: ${$reversed ? 'left' : 'right'};
    background: linear-gradient(
      ${$reversed ? 'to left' : 'to right'},
      ${theme.colors.background} 0%,
      ${theme.colors.backgroundDark} 25%
    );
    ${Decoration} {
      margin: ${$reversed ? '0 0 0 auto' : '0 auto 0 0'};
      transform: translateY(-12.5%);
    } 
  `}
  
  ${({ theme, $inactive }) => $inactive && css`
    color: ${theme.colors.surface};
    filter: saturate(0);
  `}
`
export const TextWrapper = styled.div`
  margin: auto ${({ theme }) => theme.fixedSpacing.l};
`