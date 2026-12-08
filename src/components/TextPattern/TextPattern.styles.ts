import styled, { css } from "styled-components"
import { FontSize, Text } from "../Text/Text"
import { TextPatternFontSize } from "./TextPattern"

export const TextPattern = styled.div`
  width: max-content;
  height: max-content;
  position: relative;
  overflow: hidden;
  user-select: none;
`
export const Row = styled.div<{ $isStroke?: boolean, $strokeColor?: string }>`
  white-space: nowrap;
  position: relative;

  ${({ $isStroke, $strokeColor, theme }) => $isStroke && css`
    *::after {
      content: attr(data-text);
      position: absolute;
      inset: 0;
      z-index: 1;
      color: ${$strokeColor || theme.colors.background };
      -webkit-text-stroke: 0;
      will-change: transform;
      transform: translateZ(0);
      -webkit-font-smoothing: antialiased;
    }
  `}
`
export const Item = styled(Text)<{ $fontSize?: TextPatternFontSize, $isStroke?: boolean, $isColorized?: boolean, $rotate?: string }>`
  display: inline-block;
  font-size: ${({ theme, $fontSize }) => $fontSize && $fontSize in theme.fontSize ? theme.fontSize[$fontSize as FontSize] : $fontSize };
  ${({ $rotate }) => $rotate && css`transform: rotate(${$rotate})`};
  opacity: ${({ $isColorized }) => $isColorized ? 1 : .1};
  color: ${({ theme, $isStroke }) => $isStroke ? theme.colors.background : theme.colors.textMuted};

  ${({ $isStroke, theme }) => $isStroke && css`
    -webkit-text-stroke: 3px ${theme.colors.textMuted};
    will-change: transform;
    transform: translateZ(0);
    -webkit-font-smoothing: antialiased;
  `}
`