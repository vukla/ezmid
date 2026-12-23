import { useTranslation } from 'react-i18next'

import sfImg from '@/assets/images/cta/sf.png'

import { Button } from '@/components/Button/Button'
import { Text } from '@/components/Text/Text'

import * as S from './CTA.styles'

export function CTA() {

  const { t } = useTranslation('main')

  return <S.CTA>
    <S.Content>
      <Text as='h2' $font='heading' $size={128} $weight={500}>{t('CTA.title')}</Text>
      <Text>{t('CTA.subtitle')}</Text>
      <S.ButtonWrapper>
        <Button as='a' href='#pricing'>{t('CTA.button')}</Button>
      </S.ButtonWrapper>
    </S.Content>
    <S.Background aria-hidden>
      <img src={sfImg} />
    </S.Background>
  </S.CTA>
}