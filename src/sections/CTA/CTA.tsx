import { useTranslation } from 'react-i18next'

import { Button } from '@/components/Button/Button'
import sfImg from '@/assets/images/cta/sf.png'

import * as S from './CTA.styles'

export function CTA() {

  const { t } = useTranslation('main')

  return <S.CTA>
    <S.Content>
      <S.Title><h1>{t('CTA.title')}</h1></S.Title>
      <S.Subtitle><p>{t('CTA.subtitle')}</p></S.Subtitle>
      <S.ButtonWrapper>
        <Button>{t('CTA.button')}</Button>
      </S.ButtonWrapper>
    </S.Content>
    <S.Background>
      <img src={sfImg} />
    </S.Background>
  </S.CTA>
}