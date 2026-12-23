import { Button } from '@/components/Button/Button'
import { Trans, useTranslation } from 'react-i18next'

import { Text } from '@/components/Text/Text'

import body from '@/assets/images/hero/Body.webp'
import smallShards from '@/assets/images/hero/smallShards.webp'
import bigShards from '@/assets/images/hero/bigShards.webp'
import backgroundColumn from '@/assets/images/hero/backgroundColumn.webp'

import * as S from './Hero.styles'


export function Hero() {

  const { t } = useTranslation('main')


  return <S.Hero>
    <S.Background src={backgroundColumn} alt='' aria-hidden />
    <S.TextWrapper>
      <Text $font='heading' $size={128} $lineHeight={1} $weight={500}>
        <Trans i18nKey='hero.title' components={{ span: <span /> }} />
      </Text>
      <S.Description $font='body'>{t('hero.subtitle')}</S.Description>
      <Button as="a" href="#pricing">{t('hero.button')}</Button>
    </S.TextWrapper>
    <S.Character aria-hidden>
      <S.Body src={body} alt='Shadow Fiend' />
      <S.SmallShards src={smallShards} alt='' aria-hidden />
      <S.BigShards src={bigShards} alt='' aria-hidden />
    </S.Character>
  </S.Hero>
}