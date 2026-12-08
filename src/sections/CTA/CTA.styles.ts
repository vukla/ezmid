import styled, { css } from "styled-components"

export const CTA = styled.section`
  padding: 98px 144px;
  display: flex;
  position: relative;
  ${({ theme }) => css`
    background: linear-gradient(
      to right,
      ${theme.colors.background} 0%,
      ${theme.colors.backgroundDark} 100%
    );
  `}
`
export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`
export const Title = styled.div``
export const Subtitle = styled.div``
export const ButtonWrapper = styled.div`
  width: max-content;
  margin-top: 28px;
`
export const Background = styled.div`
  height: 100%;
  position: absolute;
  top: 0; right: 0;
  
  filter: saturate(25%) blur(4px);
  transition: .25s;
  pointer-events: none;

  ${CTA}:has(${ButtonWrapper}:hover) & {
    filter: unset;
  }
`