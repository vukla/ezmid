import styled from "styled-components"

export const ResultStep = styled.div`
  width: 100%;
  height: 100%;
`
export const Content = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
`
export const ImageWrapper = styled.div`
  width: 75px;
  aspect-ratio: 1/1;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    rect { stroke: ${({ theme }) => theme.colors.accent} }
    path { fill: ${({ theme }) => theme.colors.accent} }
  }
`
export const TextWrapper = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 16px;
`
export const ButtonWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
`
export const Counter = styled.div`
  margin: 0 auto;
`