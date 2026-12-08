import type { TranslationKey } from '@/types'
import type { Swiper as SwiperType } from 'swiper/react'

import { useRef, useState } from 'react'
import { ParseKeys, TOptions } from 'i18next'
import { Trans, useTranslation } from 'react-i18next'
import { Keyboard, Navigation } from 'swiper/modules'

import { Ribbon } from '@/components/Ribbon/Ribbon'
import { Button } from '@/components/Button/Button'
import { TextPattern } from '@/components/TextPattern/TextPattern'

import Decoration from "@/assets/images/pricing/decoration/decoration.svg?react"
import SF_TEST from '@/assets/images/pricing/Frame 43.png'
import Arrow from '@/assets/icons/chevron.svg?react'

import { theme } from '@/styles/theme'
import * as S from './Pricing.styles'

interface Cards {
  id: string
  title: TranslationKey
  subtitle: TranslationKey
  description: TranslationKey
  features: ParseKeys<'main', TOptions, undefined> 
  img: string
} 

const CARDS: Cards[] = [
  { id: 'soulseeker', title: 'pricing.cards.soulseeker.title', subtitle: 'pricing.cards.soulseeker.subtitle', description: 'pricing.cards.soulseeker.description', features: 'pricing.cards.soulseeker.features', img: SF_TEST },
  { id: 'soulseer', title: 'pricing.cards.soulseer.title', subtitle: 'pricing.cards.soulseer.subtitle', description: 'pricing.cards.soulseer.description', features: 'pricing.cards.soulseer.features', img: SF_TEST },
  { id: 'soulreaper', title: 'pricing.cards.soulreaper.title', subtitle: 'pricing.cards.soulreaper.subtitle', description: 'pricing.cards.soulreaper.description', features: 'pricing.cards.soulreaper.features', img: SF_TEST},
  { id: 'souleater', title: 'pricing.cards.souleater.title', subtitle: 'pricing.cards.souleater.subtitle', description: 'pricing.cards.souleater.description', features: 'pricing.cards.souleater.features', img: SF_TEST }
]

export function Pricing() {

  const [activeCard, setActiveCard] = useState<number>(Number(localStorage.getItem('activeCard')) || 0)
  const swiperRef = useRef<typeof SwiperType | null>(null)

  const { t } = useTranslation('main')

  return <S.Pricing id='pricing'>
    <Ribbon text={t('pricing.ribbon')} href='#pricing' background={theme.colors.background} />
    <S.Content>
      <S.CardList
        initialSlide={activeCard}
        onSwiper={(swiper) => swiperRef.current = swiper}
        slidesPerView={1}
        centeredSlides
        spaceBetween={24}
        onSlideChange={(swiper) => {
          setActiveCard(swiper.realIndex)
          localStorage.setItem('activeCard', swiper.realIndex.toString())
        }}
        modules={[Keyboard, Navigation]}
        keyboard={{
          enabled: true,
          onlyInViewport: true,
          pageUpDown: false
        }}
      >
        {CARDS.map((card, index) => {
          const features = t(card.features, { returnObjects: true })

          return <S.Card key={card.id} >
            <S.Text>
              <S.Title>
                <h2>{t(card.title)}</h2>
                <h3>{t(card.subtitle)}</h3>
              </S.Title>
              <S.Description>
                <Trans i18nKey={card.description} components={{ p: <p /> }} />
              </S.Description>
              <S.Features>
                <p>{t('pricing.includes')}</p>
                <ul>
                  {Array.isArray(features) && features.map((feature, index) => <li key={index}><p>• {feature}</p></li>)}
                </ul>
              </S.Features>
              <S.Button>
                <Button>{t('pricing.button')}</Button>
              </S.Button>
            </S.Text>
            <S.Image src={card.img} />
            <S.Background>
              <TextPattern rows={1} text={`0${index + 1}`} fontSize='56rem' />
            </S.Background>
            <S.Decoration>
              <Decoration />
            </S.Decoration>
          </S.Card>
          }
        )}
      </S.CardList>
      <S.Navigation>
        <S.NavButton $show={activeCard !== 0} onClick={() => swiperRef.current?.slidePrev()}><Arrow /></S.NavButton>
        <S.Track>
          {CARDS.map((card, index) => 
            <S.Pill 
              key={card.id}
              $active={index === activeCard}
            />
          )}
        </S.Track>
        <S.NavButton $reverse $show={activeCard !== 3} onClick={() => swiperRef.current?.slideNext()}><Arrow /></S.NavButton>
      </S.Navigation>
    </S.Content>
  </S.Pricing>
}