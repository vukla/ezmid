import styled, { css } from "styled-components"

export const PurchaseModal = styled.dialog`
  color: ${({ theme }) => theme.colors.text}
`
export const Content = styled.div`
  width: 700px;
  height: 900px;
  padding-bottom: 32px;
  background: ${({ theme }) => theme.colors.surface};
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow: hidden;
`
export const Background = styled.div`
  width: max-content;
  position: relative;

::after {
  content: '';
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;

  ${({ theme }) => css`
    background: linear-gradient(
      to bottom,
      transparent 0%,
      ${theme.colors.surface} 75%
    );
  `}
  }
`
export const ModalHeader = styled.div`
  width: 100%;
  height: 64px;
  padding: 0 32px;
  margin: -64px 0 16px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 2;
`
export const StepTracker = styled.div``
export const Track = styled.div`
  width: max-content;
  height: ${({ theme }) => theme.fixedSpacing.xxs};
  margin: 0 16;
  display: flex;
  gap: 5px;
`
export const Pill = styled.div<{ $active: boolean }>`
  width: 98px;
  height: 100%;
  background: ${({ theme, $active }) => $active ? theme.colors.accent : theme.colors.backgroundDark};
  transition: background .15s ease;
`
export const CloseButton = styled.button<{ $show: boolean }>`
  height: 24px;
  aspect-ratio: 1/1;
  display: ${({ $show }) => $show ? 'block' : 'none'};
  position: absolute;
  right: 32px;
  cursor: pointer;
`
export const StepWrapper = styled.div`
  width: 100%;
  height: 100%;
  padding: 0 32px;
  z-index: 2;
`