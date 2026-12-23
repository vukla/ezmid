import styled, { keyframes } from "styled-components"

export const PaymentStep = styled.div`
  height: 100%;
`
export const Content = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`
export const SpinnerWrapper = styled.div``

const rotate = keyframes` 100% { transform: rotate(360deg) }`
const dash = keyframes`
  0% {
    stroke-dasharray: 1, 150;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -35;
  }
  100% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -124;
  }
`

export const Spinner = styled.svg`
  width: 128px;
  height: 128px;
  animation: ${rotate} 2s linear infinite;

  circle {
    stroke: ${({ theme }) => theme.colors.accent};
    stroke-linecap: round;
    animation: ${dash} 1.5s ease-in-out infinite;
  }
`
export const CheckWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: center;
`

export const Check = styled.div<{ $previous?: boolean }>``