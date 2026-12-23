import type { Swiper as SwiperClass } from 'swiper/types'

import { useRef, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'

import { PurchaseModal } from './PurchaseModal/PurchaseModal'

import { CARDS } from './pricing.data'

import { Text } from '@/components/Text/Text'
import { Button } from '@/components/Button/Button'

import { Ribbon } from '@/components/Ribbon/Ribbon'
import { TextPattern } from '@/components/TextPattern/TextPattern'

import Decoration from "@/assets/images/pricing/decoration/decoration.svg?react"
import Arrow from '@/assets/icons/chevron.svg?react'

import * as S from './Pricing.styles'


export function Pricing() {

  const [isModalOpen, setModalOpen] = useState<boolean>(false)

  const [activeSlide, setActiveSlide] = useState<number>(0)
  const swiperRef = useRef<SwiperClass | null>(null)

  const SLIDES_PER_VIEW = 2
  const LAST_INDEX = CARDS.length - SLIDES_PER_VIEW

  const [selectedPlan, setSelectedPlan] = useState<number>(0)

  const handleButtonClick = (index: number) => {
    setSelectedPlan(index)
    setModalOpen(true)
  }

  const { t } = useTranslation('main')

  return <S.Pricing id='pricing'>
    <Ribbon text={t('pricing.ribbon')} href='#pricing' />
    <S.Content>
      <S.CardList
        onSwiper={(swiper) => swiperRef.current = swiper}
        slidesPerView={SLIDES_PER_VIEW}
        direction='vertical'
        spaceBetween={48}
        onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
      >
        {CARDS.map((card, index) => {
          const features = t(card.features, { returnObjects: true })

          return <S.Card key={card.id}>
            <S.CardRibbon><Text as='h3' $font='heading' $size={48} $weight={500}>{t(card.title)}</Text></S.CardRibbon>
            <S.Background><TextPattern rows={1} text={`0${index + 1}`} size='56rem' /></S.Background>
            <S.CardContent>
              <S.TextWrapper>
                <Text as='h5' $font='heading' $size={48} $weight={200}><Trans t={t} i18nKey={card.subtitle} components={{ span: <span /> }}/></Text>
                <Text>{t(card.description)}</Text>
                <S.Features>
                  {Array.isArray(features) && features.map(feature => <S.Feature key={feature}><Text>{feature}</Text></S.Feature>)}
                </S.Features>
              </S.TextWrapper>
              <S.PriceWrapper>
                <Text $font='heading' $size={64}>{t(card.price)}</Text>
                <div><Button onClick={() => handleButtonClick(index)}>{t('pricing.button')}</Button></div>
              </S.PriceWrapper>
              <S.Decoration><Decoration /></S.Decoration>
            </S.CardContent>
          </S.Card>
          }
        )}
      </S.CardList>
      <S.Navigation>
        <S.NavButton $show={activeSlide !== 0} onClick={() => swiperRef.current?.slidePrev()}><Arrow /></S.NavButton>
        <S.Track>
          {Array.from({ length: LAST_INDEX + 1}).map((_, index) => <S.Pill key={index} $active={index === activeSlide} />)}
        </S.Track>
        <S.NavButton $reverse $show={activeSlide !== LAST_INDEX} onClick={() => swiperRef.current?.slideNext()}><Arrow /></S.NavButton>
      </S.Navigation>
    </S.Content>
    <PurchaseModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} selectedPlan={selectedPlan} />
  </S.Pricing>
}