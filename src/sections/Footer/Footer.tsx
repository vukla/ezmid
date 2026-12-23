import { useTranslation } from 'react-i18next'

import { Text } from '@/components/Text/Text'

import * as S from './Footer.styles'

export function Footer() {

  const { t } = useTranslation('main')

  return <S.Footer>
    <S.Content>
      <Text>{t('footer.terms', { year: new Date().getFullYear()})}</Text>
      <Text>{t('footer.author')}</Text>
    </S.Content>
  </S.Footer>
}