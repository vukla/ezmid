import styled, { css, type DefaultTheme} from "styled-components"

export type FontFamily = keyof DefaultTheme['fonts']
export type FontSize = keyof DefaultTheme['fontSize']
export type FontWeight = 200 | 300 | 500 | 600
export type Color = 'text' | 'textMuted' | 'accent' | 'accentHover'

export interface TextProps {
  $font?: FontFamily
  $size?: FontSize
  $weight?: FontWeight
  $color?: Color
  $lineHeight?: number
}

export const Text = styled.p<TextProps>`
  ${({ theme, $font = 'body', $size = 32, $weight = 300, $color, $lineHeight }) => css`
    font-family: ${theme.fonts[$font]};
    font-size: ${theme.fontSize[$size]};
    font-weight: ${$weight};
    ${$color && `color: ${theme.colors[$color]};`}
    ${$lineHeight && `line-height: ${$lineHeight};`}
  `}
  white-space: pre-line;
`