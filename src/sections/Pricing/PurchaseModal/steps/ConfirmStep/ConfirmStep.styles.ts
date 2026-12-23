import { Text } from "@/components/Text/Text"
import styled, { css } from "styled-components"

export const ConfirmStep = styled.div`
  height: 100%;
`
export const Content = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`
export const TextWrapper = styled.div``
export const ConfirmWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
`
export const PurchareWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`
export const Price = styled(Text)`
  margin-bottom: -16px;
`
export const CheckboxWrapper = styled.label`
  display: flex;
  align-items: center;

  a {
    cursor: pointer;
    text-decoration: underline;
  }
`
export const Checkbox = styled.input<{ $checked: boolean }>`
  height: 24px;
  aspect-ratio: 1/1;
  margin-right: 16px;
  cursor: pointer;

  ${({ theme }) => css`
    accent-color: ${theme.colors.accent};
  `}
`