import type { TranslationKey } from '@/types'

import { useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'

import { Text } from '@/components/Text/Text'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

import { TextPattern } from '@/components/TextPattern/TextPattern'
import killsBG from '@/assets/images/about/flexes/kills.png'
import tiltBG from '@/assets/images/about/flexes/tilt.png'
import { CardDecoration } from '@/components/CardDecoration/CardDecoration'

import * as S from './Flexes.styles'

interface Card {
  id: string
  text: TranslationKey
  value: string
  background: React.ReactNode
  decoration: React.ReactNode
}

const CARDS: Card[] = [
  { id: 'kills', text: 'about.sections.flexes.cards.kills', value: '30', background: <img src={killsBG} alt='sf' />, decoration: <CardDecoration variant='grid' /> },
  { id: 'orders', text: 'about.sections.flexes.cards.orders', value: '800', background: <TextPattern text='800' size='6rem' rows={10} rotate='10deg' stroke />, decoration: <CardDecoration variant='corner' reversed /> },
  { id: 'winrate', text: 'about.sections.flexes.cards.winrate', value: '97', background: <TextPattern text='97' size='12rem' rows={5} $lineHeight={.85} />, decoration: <CardDecoration variant='triangle' reversed /> },
  { id: 'rating', text: 'about.sections.flexes.cards.rating', value: '11', background: <TextPattern text='11/10' size='2rem' rows={25} $lineHeight={.85} />, decoration: <CardDecoration variant='corner-triangle' /> },
  { id: 'souls', text: 'about.sections.flexes.cards.souls', value: '65', background: <TextPattern text='65' size='12rem' rows={4} $lineHeight={.85} sequenceMode sequenceOffset={-3} />, decoration: <CardDecoration variant='trapeze' /> },
  { id: 'tilt', text: 'about.sections.flexes.cards.tilt', value: '', background: <img src={tiltBG} alt="tilt" />, decoration: <CardDecoration variant='frame' /> },
  { id: 'exp', text: 'about.sections.flexes.cards.exp', value: '2013', background: <TextPattern text='2013' size='6rem' rows={10} $lineHeight={.85} sequenceMode sequenceOffset={-3} />, decoration: <CardDecoration variant='square' /> },
  { id: 'items', text: 'about.sections.flexes.cards.items', value: '32', background: <TextPattern text='32' size='3rem' rows={15} $lineHeight={.85} />, decoration: <CardDecoration variant='rectangle' /> }
]

export function Flexes() {

  const { t } = useTranslation('main')
  const [activeSlide, setActiveSlide] = useState<number>(1)

  return <S.Flexes>
    <S.Background aria-hidden>
      <TextPattern 
        text={t('about.sections.flexes.title')}
        rows={5}
        repeat={1}
        step={400}
        size='24rem'
        $lineHeight={.8}
      />  
    </S.Background>
    <S.Content>
      <Swiper
        modules={[Autoplay]}
        initialSlide={1}
        slidesPerView="auto"
        centeredSlides
        loop
        spaceBetween={48}
        slideToClickedSlide
        observer
        updateOnWindowResize
        onSlideChange={(swiper)=> setActiveSlide(swiper.realIndex)}
        autoplay={{
          delay: 2500,
          pauseOnMouseEnter: true,
          disableOnInteraction: false
        }}
      >
        {CARDS.map(card => (
          <SwiperSlide key={card.id}>
            <S.Card>
              <S.TextWrapper>
                <Text $font='heading' $weight={500}>
                  <Trans
                    t={t}
                    i18nKey={card.text}
                    values={{ value: card.value }}
                    components={{ value: <span /> }}
                  />
                </Text>
              </S.TextWrapper>
              <S.CardBackground aria-hidden>{card.background}</S.CardBackground>
              <S.CardDecoration aria-hidden>{card.decoration}</S.CardDecoration>
            </S.Card>
          </SwiperSlide>
        ))}
      </Swiper>
      <S.Track>
        {CARDS.map((card, index) =>
          <S.Pill
            key={card.id}
            $active={index === activeSlide}
          />
        )}
      </S.Track>
    </S.Content>
  </S.Flexes>
}