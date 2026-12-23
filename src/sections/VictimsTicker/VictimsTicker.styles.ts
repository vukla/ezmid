import styled, { keyframes } from "styled-components"

const ticker = keyframes`
  from { transform: translate3d(0, 0, 0) }
  to { transform: translate3d(-50%, 0, 0) }
`

export const VictimsTicker = styled.section`
  width: 100%;
  padding: 48px 0;
  margin-bottom: 48px;
  background: ${({ theme }) => theme.colors.accent};
  overflow: hidden;
  position: relative;
  transform: rotate(2deg);
  z-index: 5;
`
export const Content = styled.div``
export const Track = styled.div<{ $duration: number, $delay: number }>`
  width: max-content;
  display: inline-flex;
  position: relative;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  animation: ${ticker} ${({ $duration }) => $duration}s linear infinite;
  animation-delay: -${({ $delay }) => $delay}s;
`
export const Item = styled.div`
  display: flex;
  gap: 24px;
  margin-right: 24px;
`
export const Victim = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`
export const Icon = styled.img`
  width: 32px;
  height: 32px;
  filter: grayscale(1) contrast(1.25) brightness(1.25);
  transition: .15s;

  ${Victim}:hover & {
    filter: grayscale(0) contrast(1) brightness(1.25);
  }
`
export const Background = styled.div`
  position: absolute; 
  top: 50%; left: -12.5%;
  transform: translateY(-50%);
  z-index: 1;
`