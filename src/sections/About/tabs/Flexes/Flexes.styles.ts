import styled, { css } from "styled-components"
import { tabBackground } from "@/styles/sharedStyles"

export const Flexes = styled.div`
  width: 100%;
`
export const Background = styled.div`
  ${tabBackground};
`

export const Content = styled.div`
  max-width: calc(350px * 2 + 48px * 2 + 385px);
  width: 100%;
  height: 625px;
  margin: 0 auto;
  overflow: hidden;
  position: relative;
  z-index: 2;

  .swiper-wrapper {
    width: 100%;
    padding: ${({ theme }) => theme.fixedSpacing.xxl} 0;
  }

  .swiper-slide {
    width: 350px;
    transition: transform .15s ease;
  }

  .swiper-slide-active {
    transform: scale(1.1);
  }
`

export const Track = styled.div`
  width: max-content;
  height: ${({ theme }) => theme.fixedSpacing.xxs};
  display: flex;
  gap: 4px;
  position: absolute;
  left: 50%; transform: translateX(-50%);
  bottom: 0;
`
export const Pill = styled.div<{ $active: boolean }>`
  width: ${({ theme }) => theme.fixedSpacing.xxl};
  height: 100%;
  background: ${({ theme, $active }) => $active ? theme.colors.accent : theme.colors.backgroundDark};
  transition: background .15s ease;
`

export const Card = styled.div`
  width: 350px;
  height: 500px;
  background: ${({ theme }) => theme.colors.background};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  position: relative;
  cursor: pointer;
`
export const TextWrapper = styled.div`
  max-width: 85%;
  line-height: 1.1;
  text-align: center;
  position: relative;
  z-index: 3;
  
  span {
    font-weight: 600;
    font-size: 6rem;
    color: ${({ theme }) => theme.colors.text};
  }
`
export const CardBackground = styled.div`
  width: 100%;
  height: 110%;
  display: flex;
  justify-content: center;
  overflow: hidden;
  position: absolute;
  left: 0; top: -10%;
  user-select: none;
  pointer-events: none;
  z-index: 1;

  &::before {
    content: '';
    ${({ theme }) => css`
      background: linear-gradient(
        to top,
        ${theme.colors.background} 0%,
        transparent 25%,
        transparent 75%,
        ${theme.colors.background} 100%
      );
    `}
    position: absolute;
    inset: 0;
    z-index: 2;
  }
`
export const CardDecoration = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  z-index: 3;
  overflow: hidden;
`