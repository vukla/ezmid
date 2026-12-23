import styled, { css, type DefaultTheme} from "styled-components"

export type FontFamily = keyof DefaultTheme['fonts']
export type FontSize = keyof DefaultTheme['fontSize']
export type FontWeight = 200 | 300 | 500 | 600
export type Color = keyof DefaultTheme['colors']

export interface TextProps {
  $font?: FontFamily
  $size?: FontSize
  $weight?: FontWeight
  $color?: Color
  $lineHeight?: number
  $normalSpace?: boolean
}

export const Text = styled.p<TextProps>`
  ${({ theme, $font = 'body', $size = 32, $weight = 300, $color, $lineHeight, $normalSpace }) => css`
    font-family: ${theme.fonts[$font]};
    font-size: ${theme.fontSize[$size]};
    font-weight: ${$weight};
    ${$color && `color: ${theme.colors[$color]};`}
    ${$lineHeight && `line-height: ${$lineHeight};`}
    white-space: ${$normalSpace ? 'normal' : 'pre-line'};
  `}
`