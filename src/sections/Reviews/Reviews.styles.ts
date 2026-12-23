import { sectionBase } from "@/styles/sharedStyles"
import styled, { css } from "styled-components"

export const Reviews = styled.section`
  ${sectionBase}
  background: ${({ theme }) => theme.colors.backgroundDark};
`
export const Content = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
`
export const Grid = styled.div`
  width: 100%;
  height: 900px;
  margin-bottom: 48px;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  grid-template-rows: repeat(3, 1fr);
  grid-template-areas: var(--grid-areas);
  gap: 24px;
`
export const Card = styled.div`
  padding: 24px 36px;
  display: flex;
  flex-direction: column;
  ${({ theme }) => css`
    background: ${theme.colors.background};
    border-bottom: 4px solid ${theme.colors.accent};
  `};
  grid-area: var(--grid-area);
  transition: .15s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accentHover};
  }
`
export const CardHeader = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`
export const HeroAvatar = styled.img`
  width: 48px;
  height: 48px;
  filter: grayscale(1) contrast(1.25) brightness(1.25);
  transition: .15s;

  ${Card}:hover & {
    filter: grayscale(0) contrast(1) brightness(1.25);
  }
`
export const ReviewStars = styled.div`
  width: max-content;
  margin-left: auto;
  display: flex;
  gap: 8px;
`
export const Star = styled.div<{ $colored?: boolean  }>`
  width: 24px;
  aspect-ratio: 1/1;
  background: ${({ theme }) => theme.colors.accent};
  opacity: ${({ $colored }) => $colored ? 1 : .25};
  transition: .15s;

  ${Card}:hover & {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`
export const ReviewText = styled.div`
  width: 100%;
  height: 100%;
  margin-top: 16px;
  white-space: pre-line;
`
export const Pattern = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
`
export const Background = styled.div`
  position: absolute;
  top: 0; left: -200px;
`