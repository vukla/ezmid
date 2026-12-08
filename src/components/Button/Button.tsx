import { Text } from '../Text/Text'
import * as S from './Button.styles'

interface ButtonProps extends React.ComponentPropsWithoutRef<'button'>{
  children: React.ReactNode
}

export const Button = ({ children, ...rest }: ButtonProps) => {
  return <S.Button {...rest}><Text $font='heading' $size={32} $weight={500}>{children}</Text></S.Button>
}