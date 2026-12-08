import { Button } from '@/components/Button/Button'
import { Trans, useTranslation } from 'react-i18next'

import { Text } from '@/components/Text/Text'

import sfBody from '@/assets/images/hero/body.png'
import sfShards from '@/assets/images/hero/shards.png'
import sfSmoke from '@/assets/images/hero/smoke.png'

import * as S from './Hero.styles'

export function Hero() {

  const { t } = useTranslation('main')

  return <S.Hero>
    <S.Glow aria-hidden />
    <S.BackgroundColumn aria-hidden />
    <S.TextWrapper>
      <Text $font='heading' $size={128} $lineHeight={1} $weight={500}>
        <Trans i18nKey='hero.title' components={{ span: <span /> }} />
      </Text>
      <S.Description $font='body'>{t('hero.subtitle')}</S.Description>
      <Button as="a" href="#pricing">{t('hero.button')}</Button>
    </S.TextWrapper>
    <S.Char aria-hidden>
      <S.Smoke><img src={sfSmoke} /></S.Smoke>
      <S.Shards><img src={sfShards} /></S.Shards>
      <S.Body><img src={sfBody} /></S.Body>
    </S.Char>
  </S.Hero>
}