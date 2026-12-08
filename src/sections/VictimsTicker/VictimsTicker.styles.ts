import styled, { keyframes } from "styled-components"

const ticker = keyframes`
  from { transform: translate3d(0, 0, 0) }
  to { transform: translate3d(-50%, 0, 0) }
`

export const VictimsTicker = styled.section`
  width: 100%;
  padding: 50px 0 150px;
  background: ${({ theme }) => theme.colors.accent};
  overflow: hidden;
  position: relative;
`
export const Track = styled.div<{ $duration: number, $delay: number }>`
  width: max-content;
  display: inline-flex;
  position: relative;
  z-index: 2;
  animation: ${ticker} ${({ $duration }) => $duration}s linear infinite;
  animation-delay: -${({ $delay }) => $delay}s;
`
export const Item = styled.div`

  p {
    font-family: 'Unbounded', sans-serif;
    font-weight: 500;
  }
`
export const Background = styled.div`
  width: max-content;
  color: ${({ theme }) => theme.colors.backgroundDark};
  position: absolute; top: 0px;
  transform: translateX(-12.5%) translateY(25%);
  z-index: 1;

  h1 { 
    font-family: "Tektur", sans-serif;
    font-size: 15rem;
  }
`