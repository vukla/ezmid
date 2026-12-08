import { useCallback, useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { REVIEW_DATA } from './reviews.data'
import { buildNextReviewGrid, getAllowedSize, type NextGridState, type ResolvedReviewItem } from './reviews.helper'

import { Ribbon } from '@/components/Ribbon/Ribbon'
import { Button } from '@/components/Button/Button'
import { TextPattern } from '@/components/TextPattern/TextPattern'

import { theme } from '@/styles/theme'
import * as S from './Reviews.styles'


export function Reviews() {

  const { t, i18n } = useTranslation('main')

  const localizedReviews: ResolvedReviewItem[] = useMemo(() => {
    return REVIEW_DATA.map(item => {
      const text = t(`reviews.items.${item.id}`)

      return {...item, text, sizes: getAllowedSize(text, item.hero)}
    })
  }, [i18n.language, t])

  const [gridState, setGridState] = useState<NextGridState>({
    gridAreas: '',
    items: [],
    bannedGrids: [],
    bannedCards: []
  })

  const RATING_SCALE = [1, 2, 3, 4, 5] as const

  const handleNextVariant = useCallback(() => setGridState(prev => buildNextReviewGrid(localizedReviews, prev.bannedGrids, prev.bannedCards)), [localizedReviews])

  useEffect(() => handleNextVariant(), [handleNextVariant])

  return <S.Reviews id='reviews'>
    <Ribbon href='#reviews' text={t('reviews.ribbon')} background={theme.colors.backgroundDark} />
    <S.Content>
      <S.Grid style={{ '--grid-areas': gridState.gridAreas } as React.CSSProperties}>
        {gridState.items.map(({ slotId, review }) => 
          <S.Card style={{ '--grid-area': slotId } as React.CSSProperties}>
            <S.CardHeader>
              <S.HeroAvatar src={review.avatar} />
              <S.HeroName>{review.hero}</S.HeroName>
              <S.ReviewStars>{RATING_SCALE.map((_, index) => <S.Star $colored={index < review.rating} />)}</S.ReviewStars>
            </S.CardHeader>
            <S.ReviewText>
              <p>{review.text}</p>
            </S.ReviewText>
          </S.Card>)}
      </S.Grid>
      <Button onClick={handleNextVariant}>{t('reviews.button')}</Button>
    </S.Content>
    <S.Background>
      <TextPattern
        rows={5}
        repeat={3}
        text={t('reviews.ribbon')}
        fontSize='20rem'
        step={-400}
        stroke
        strokeColor={theme.colors.backgroundDark}
      />
    </S.Background>
  </S.Reviews>
}