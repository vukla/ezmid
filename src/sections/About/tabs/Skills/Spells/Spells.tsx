import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { HERO_SPELLS } from './spells.data'

import * as S from './Spells.styles'
import { Text } from '@/components/Text/Text'


export function Spells() {

  const [activeSpell, setActiveSpell] = useState<number>(0)
  const { t } = useTranslation('main')

  const currentSpell = HERO_SPELLS[activeSpell]

  return <S.Spells>
    <S.Media>
      <S.VideoWrapper>
        <S.Video src={currentSpell.video} poster={currentSpell.poster} autoPlay loop muted playsInline />
      </S.VideoWrapper>
      <S.List>
        {HERO_SPELLS.map((spell, index) => <S.Item key={spell.id}
          onClick={() => setActiveSpell(index)}
        >
          <img src={spell.icon} />
        </S.Item>)}
      </S.List>
    </S.Media>
    <S.Description>
      <S.Icon src={currentSpell.icon} />
      <S.TextWrapper>
        <Text $font='heading' $size={48} $weight={500} $lineHeight={.95} >{t(currentSpell.name)}</Text>
        <Text>{t(currentSpell.description)}</Text>
        {currentSpell.quote && <S.Quote $color='textMuted' >{t(currentSpell.quote)}</S.Quote>}
      </S.TextWrapper>
    </S.Description>
  </S.Spells>
}