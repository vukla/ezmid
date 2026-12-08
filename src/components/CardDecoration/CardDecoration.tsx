import { FC, SVGProps } from 'react'

import styled, { css } from 'styled-components'

import GridDecoration from './decorations/grid.svg?react'
import CornerDecoration from './decorations/corner.svg?react'
import TriangleDecoration from './decorations/triangle.svg?react'
import CornerTriangleDecoration from './decorations/corner-triangle.svg?react'
import FrameDecoration from './decorations/frame.svg?react'
import TrapezeDecoration from './decorations/trapeze.svg?react'
import SquareDecoration from './decorations/square.svg?react'
import RectangleDecoration from './decorations/rectangle.svg?react'

type CardDecorationVariants = 'grid' | 'corner' | 'triangle' | 'corner-triangle' | 'trapeze' | 'frame' | 'square' | 'rectangle'

const DECORATIONS: Record<CardDecorationVariants, FC<SVGProps<SVGSVGElement>>> = {
  grid: GridDecoration,
  corner: CornerDecoration,
  triangle: TriangleDecoration,
  "corner-triangle": CornerTriangleDecoration,
  trapeze: TrapezeDecoration,
  frame: FrameDecoration,
  square: SquareDecoration,
  rectangle: RectangleDecoration,
}

const VARIANTS = {
  grid: css`
    height: 205px;
    aspect-ratio: 17 / 20.5;
  `,
  corner: css`
    height: 225px;
    aspect-ratio: 1 / 1;
  `,
  triangle: css`
    width: 50px;
    height: 100%;
  `,
  'corner-triangle': css`
    height: 85px;
    aspect-ratio: 17.5 / 8.5;
  `,
  trapeze: css`
    width: 100%;
    height: 60px;
  `,
  frame: css`
    width: 35px;
    height: 100%;
  `,
  square: css`
    width: 100%;
    height: 80px;
  `,
  rectangle: css`
    width: 100%;
    height: 35px;
  `,
}

const DecorationSlot = styled.div<{ $variant: CardDecorationVariants, $rotated?: boolean, $reversed?: boolean }>`
  ${({ $variant }) => VARIANTS[$variant]}
  position: absolute;
  pointer-events: none;
  inset: ${({ $reversed }) => $reversed ? 'auto auto 0 0' : 'auto 0 0 auto'};

  svg {
    width: 100%;
    height: 100%;
    display: block;
  }

  ${({ $rotated, $reversed }) => $rotated && css`
    transform: rotate(180deg);
    inset: ${$reversed ? '0 0 auto auto' : '0 auto auto 0'};
  `}
`

export const CardDecoration = ({ variant, reversed, onlyBottom }: { variant: CardDecorationVariants, reversed?: boolean, onlyBottom?: boolean }) => {
  const Decoration = DECORATIONS[variant]

  if(!Decoration) return null

  return <>
    <DecorationSlot $variant={variant} $reversed={reversed} aria-hidden><Decoration /></DecorationSlot>
    {!onlyBottom && <DecorationSlot $variant={variant} $reversed={reversed} $rotated aria-hidden><Decoration /></DecorationSlot>}
  </>
}