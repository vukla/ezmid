import styled, { css } from "styled-components"

import { Swiper, SwiperSlide } from "swiper/react"
import 'swiper/css'

import { sectionBase } from "@/styles/sharedStyles"
import { ComponentProps } from "react"

export const Pricing = styled.section`
  ${sectionBase};
  height: 100vh;
  background: ${({ theme }) => theme.colors.background};
`
export const Content = styled.div`
  width: 100%;
  height: 100%;
`
export const CardList = styled(Swiper)`
  width: 100%;
  height: 100%;
  display: flex;
  gap: ${({ theme }) => theme.fixedSpacing.xxl};
`
export const Card = styled(SwiperSlide)`
  width: calc(100vw - 96px * 2);
  height: 100%;
  padding: 96px 0;
  display: flex;
  position: relative;
  overflow: hidden;
  ${({ theme }) => css`
    background: ${theme.colors.surface};
    border-bottom: 16px solid ${({ theme }) => theme.colors.accent};
  `}
` as React.ComponentType<ComponentProps<typeof SwiperSlide>>

export const Text = styled.div`
  margin: auto ${({ theme }) => theme.fixedSpacing.xxl};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.fixedSpacing.l};
  z-index: 2;
`
export const Title = styled.div`
  margin-bottom: ${({ theme }) => theme.fixedSpacing.l};
  line-height: 1;

  h2 {
    font-size: 6rem;
    font-family: "Unbounded", sans-serif;
  }

  h3 {
    font-weight: 100;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`
export const Description = styled.div``
export const Features = styled.div`
  ul {
    margin-left: ${({ theme }) => theme.fixedSpacing.l};
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
`
export const Button = styled.div`
  width: fit-content;
  margin-top: ${({ theme }) => theme.fixedSpacing.l};
`
export const Background = styled.div`
  position: absolute;
  top: 50%; transform: translateY(-50%);
  left: -25%;
`
export const Image = styled.img`
  height: 100%;
  aspect-ratio: 1 / 1.2;
  position: absolute;
  top: 0; right: 0;
`
export const Decoration = styled.div`
  width: 500px;
  aspect-ratio: 1 / 1.2;
  position: absolute;
  top: 50%; transform: translateY(-50%);
  right: 0;

  svg {
    width: 100%;
    height: 100%;
  }
`
export const Navigation = styled.div`
  height: 50px;
  margin-top: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
`
export const NavButton = styled.div<{ $reverse?: boolean, $show?: boolean }>`
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 3;
  cursor: pointer;
  transition: .15s;

  ${({ $show }) => css`
    visibility: ${$show ? 'visible' : 'hidden'};
    opacity: ${$show ? .25 : 0};

    &:hover {
      opacity: 1;
    }

    &:active, &:focus { 
      svg > path {
        fill: ${({ theme }) => theme.colors.accent};
      }
    }
  `}

  ${({ $reverse }) => $reverse && css`
    transform: rotate(180deg);
  `}

  svg {
    height: 75%; width: 75%;
  }
`
export const Track = styled.div`
  width: max-content;
  height: ${({ theme }) => theme.fixedSpacing.xxs};
  margin: 0 16px;
  display: flex;
  gap: 5px;
`
export const Pill = styled.div<{ $active: boolean }>`
  width: 98px;
  height: 100%;
  background: ${({ theme, $active }) => $active ? theme.colors.accent : theme.colors.surface};
  transition: background .15s ease;
`
