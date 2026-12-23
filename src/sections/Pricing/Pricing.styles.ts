import styled, { css } from "styled-components"
import { ComponentProps } from "react"

import { Swiper, SwiperSlide } from "swiper/react"
import 'swiper/css'

import { sectionBase } from "@/styles/sharedStyles"

export const Pricing = styled.section`
  ${sectionBase};
  padding-right: 48px;
  height: 100vh;
  background: ${({ theme }) => theme.colors.background};
`
export const Content = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
`
export const CardList = styled(Swiper)`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
`
export const Decoration = styled.div`
  width: 500px;
  aspect-ratio: 1 / 1.2;
  position: absolute;
  top: 50%; transform: translateY(-50%);
  right: -10%;
  opacity: 0;
  transition: .5s;
  pointer-events: none;

  svg {
    width: 100%;
    height: 100%;
  }
`
export const CardRibbon = styled.div`
  height: 100%;
  margin: auto 48px auto 0;
  padding: 24px;
  background: ${({ theme }) => theme.colors.accent};
  text-align: center;
  writing-mode: vertical-lr;
  transform: rotateZ(180deg);
  transition: .5s;
`
export const Card = styled(SwiperSlide)`
  min-width: 0;
  position: relative;
  display: flex;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.surface};

  &:hover ${Decoration} { opacity: 1 }
  &:hover ${CardRibbon} { background: ${({ theme }) => theme.colors.accentHover} }
` as React.ComponentType<ComponentProps<typeof SwiperSlide>>

export const CardContent = styled.div`
  width: 100%;
  padding-right: 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`
export const TextWrapper = styled.div`
  max-width: 80%;
  display: flex;
  flex-direction: column;
  z-index: 2;
`
export const Features = styled.ul`
  margin: 24px 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`
export const Feature = styled.li`
  width: max-content;
  position: relative;

  ::before {
    content: '';
    width: 12px;
    height: 12px;
    background: ${({ theme }) => theme.colors.text};
    border-radius: 50px;
    position: absolute;
    left: -24px;
    top: 50%; transform: translateY(-50%);
    transition: .15s;
  }

  :hover::before {
    box-shadow: 1px 1px 5px 1px ${({ theme }) => theme.colors.text};
  }
`
export const PriceWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex-wrap: nowrap;
  justify-content: center;
  text-align: right;
  z-index: 2;
`
export const Background = styled.div`
  position: absolute;
  top: 50%; transform: translateY(-50%);
  left: -25%;
  pointer-events: none;
`

export const Navigation = styled.div`
  height: 500px;
  margin: auto 0 auto 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
`
export const NavButton = styled.button<{ $reverse?: boolean, $show?: boolean }>`
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  transform: rotate(90deg);
  z-index: 3;
  cursor: pointer;
  transition: .15s;

  ${({ $show }) => css`
    visibility: ${$show ? 'visible' : 'hidden'};
    opacity: ${$show ? .25 : 0};

    &:hover, &:focus {
      opacity: 1;
    }

    &:active { 
      svg > path {
        fill: ${({ theme }) => theme.colors.accent};
      }
    }
  `}

  ${({ $reverse }) => $reverse && css`
    transform: rotate(270deg);
  `}

  svg {
    height: 75%; width: 75%;
  }
`
export const Track = styled.div`
  width: ${({ theme }) => theme.fixedSpacing.xxs};
  height: max-content;
  margin: 16px 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
`
export const Pill = styled.div<{ $active: boolean }>`
  width: 100%;
  height: 98px;
  background: ${({ theme, $active }) => $active ? theme.colors.accent : theme.colors.surface};
  transition: background .15s ease;
`
