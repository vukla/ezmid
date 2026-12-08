import styled, { css } from "styled-components"

export const Button = styled.button`
  ${({ theme }) => css`
    padding: ${theme.fixedSpacing.xs} ${theme.fixedSpacing.m};
    background-color: ${theme.colors.accent};
    color: ${theme.colors.text};
  `}
  outline: none;
  border: none;
  box-shadow: none;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover}
  }
`