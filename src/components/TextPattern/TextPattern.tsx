import { useMemo } from 'react'
import * as S from './TextPattern.styles'
import { type FontSize, TextProps } from '../Text/Text'

export type TextPatternFontSize = FontSize | (string & {})

interface TextPatternProps extends Omit<TextProps, '$size'> {
  text: string | number
  rows: number
  repeat?: number
  step?: number
  rotate?: string
  size?: TextPatternFontSize
  stroke?: boolean
  strokeColor?: string
  sequenceMode?: boolean
  sequenceOffset?: number
  isColorized?: boolean
}

export const TextPattern = ({
  text,
  repeat = 1,
  rows,
  step = 0,
  size,
  $lineHeight = 1,
  rotate,
  stroke,
  strokeColor,
  sequenceMode,
  sequenceOffset,
  isColorized,
  $color
}: TextPatternProps) => {

  const baseNumber = useMemo(() => {
    if (!sequenceMode) return 0
    const parsed = parseInt(String(text).replace(/\D/g, ''), 10)
    return isNaN(parsed) ? 0 : parsed
  }, [text, sequenceMode])

  const itemRows = useMemo(() => {
    const offset = sequenceOffset ?? -Math.floor(rows / 2)
    
    return Array.from({ length: rows }, (_, i) => {
      const value = sequenceMode ? (baseNumber + offset + i) : text
      return Array(repeat).fill(value).join(' ')
    })
  }, [text, rows, repeat, baseNumber, sequenceMode, sequenceOffset])

  console.log(123)

  return <S.TextPattern aria-hidden>
    {itemRows.map((content, i) => {
      return <S.Row key={i} style={{ marginLeft: `${step * i}px` }} $isStroke={stroke} $strokeColor={strokeColor}>
        <S.Item
          as="span"
          data-text={content}
          $rotate={rotate}
          $font='heading'
          $fontSize={size}
          $weight={600}
          $lineHeight={$lineHeight}
          $isStroke={stroke}
          $isColorized={isColorized}
          $color={isColorized ? $color : undefined}
        >
          {content}
        </S.Item>
      </S.Row>
    })}
  </S.TextPattern>
}