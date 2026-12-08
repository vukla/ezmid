import { useTheme } from 'styled-components'
import * as S from './Ribbon.styles'
import { Text } from '../Text/Text'

interface RibbonProps {
  text: string
  darkBackground?: boolean
  href: string
}

export const Ribbon = ({ text, darkBackground, href }: RibbonProps) => {

  const theme = useTheme()

  return <S.Ribbon style={{ background: darkBackground ? theme.colors.backgroundDark : theme.colors.background }} as='a' href={href}>
    <Text $font='heading' $size={64} $weight={500}>{text}</Text>
  </S.Ribbon>
}