import type { TranslationKey } from '@/types'

import { useTranslation } from 'react-i18next'

import lasthit from '@/assets/images/about/whyme/lasthit.webp'
import laneManagement from '@/assets/images/about/whyme/lane-management.webp'
import laneDomination from '@/assets/images/about/whyme/lane-domination.webp'
import gameStomp from '@/assets/images/about/whyme/game-stomp.webp'

import { TextPattern } from '@/components/TextPattern/TextPattern'

import * as S from './WhyMe.styles'
import { Text } from '@/components/Text/Text'

type CardId = 'lasthit' | 'laneManagement' | 'laneDomination' | 'gameStomp'

interface Card {
  id: CardId
  title: TranslationKey
  text: TranslationKey
  img: string
}

const CARDS: Card[] = [
  { id: 'lasthit', title: 'about.sections.whyme.cards.lasthit.title', text: 'about.sections.whyme.cards.lasthit.description', img: lasthit },
  { id: 'laneManagement', title: 'about.sections.whyme.cards.laneManagement.title', text: 'about.sections.whyme.cards.laneManagement.description', img: laneManagement },
  { id: 'laneDomination', title: 'about.sections.whyme.cards.laneDomination.title', text: 'about.sections.whyme.cards.laneDomination.description', img: laneDomination },
  { id: 'gameStomp', title: 'about.sections.whyme.cards.gameStomp.title', text: 'about.sections.whyme.cards.gameStomp.description', img: gameStomp }
]

export function WhyMe() {

  const { t } = useTranslation('main')

  return <S.WhyMe>
    <S.Background aria-hidden>
      <TextPattern 
        text={t('about.sections.whyme.title')}
        rows={15}
        repeat={6}
        step={0}
        size='6rem'
        rotate='-45deg'
        $lineHeight={1.5}
      />
    </S.Background>
    {CARDS.map((card) => {
      return <S.Card key={card.id}>
        <S.CardBackground aria-hidden />
        <S.TextWrapper>
          <S.Title as='h3' $font='heading' $size={48} $weight={500}>{t(card.title)}</S.Title>
          <S.Description>{t(card.text)
            .split('\n\n')
            .map((p, index) => 
              <Text key={index}>{p}</Text>)}
          </S.Description>
        </S.TextWrapper>
        <S.Image aria-hidden>
          <img src={card.img} alt={card.id} />
        </S.Image>
      </S.Card>
    })}
  </S.WhyMe>
}