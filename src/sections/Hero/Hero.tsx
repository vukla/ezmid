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
    <S.Background src={backgroundColumn} alt='' />
    <S.TextWrapper>
      <Text as='h1' $font='heading' $size={128} $lineHeight={1} $weight={500}>
        <Trans t={t} i18nKey='hero.title' components={{ highlight: <S.BrushHighlight /> }} />
      </Text>
      <S.Description $font='body' $lineHeight={1}>
        <Trans t={t} i18nKey='hero.description' components={{ strong: <span /> }} />
      </S.Description>
      <Button onClick={() => location.assign('#pricing')}>{t('hero.button')}</Button>
    </S.TextWrapper>
    <S.Character>
      <S.Body src={body} alt='Shadow Fiend' />
      <S.SmallShards src={smallShards} alt='' />
      <S.BigShards src={bigShards} alt='' />
    </S.Character>
  </S.Hero>
}