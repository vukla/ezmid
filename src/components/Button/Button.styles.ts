import styled, { css } from "styled-components"

export const Button = styled.button`
  ${({ theme }) => css`
    padding: ${theme.fixedSpacing.xs} ${theme.fixedSpacing.m};
    background: ${theme.colors.accent};
    color: ${theme.colors.text};
  `}
  outline: none;
  border: none;
  box-shadow: none;
  position: relative;
  user-select: none;
  transition: .15s;
  cursor: pointer;
  isolation: isolate;

  &:not(:disabled)::before {
    content: '';
    background: ${({ theme }) => theme.colors.accent}80;
    position: absolute;
    inset: -4px -4px -8px;
    z-index: -1;
    filter: blur(16px);
    transition: .15s;
  }

  &:hover:not(:disabled) {
    ${({ theme }) => css`
      background: ${theme.colors.accentHover};

      &::before { 
        background: ${theme.colors.accentHover}80;
        inset: -8px -8px -16px;
      }
    `}
  }

  &:disabled {
    filter: grayscale(1) brightness(.85);
    cursor: not-allowed;
  }
`