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
  user-select: none;
  transition: .15s;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover}
  }

  &:disabled {
    filter: grayscale(1) brightness(.85);
    cursor: not-allowed;
    &:hover { background: ${({ theme }) => theme.colors.accent} }
  }
`