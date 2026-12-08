import { useTranslation } from 'react-i18next'
import * as S from './Footer.styles'

export function Footer() {

  const { t } = useTranslation('main')

  return <S.Footer>
    <S.Content>
      <p>{t('footer.terms', { year: new Date().getFullYear()})}</p>
      <p>{t('footer.author')}</p>
    </S.Content>
  </S.Footer>
}