import type { TranslationKey } from '@/types'
import { useTranslation } from 'react-i18next'

import sfVideo from  '@/assets/videos/about/stats/nevermore.webm'

import agilityIcon from '@/assets/images/about/skills/stats/agility.png'
import damageIcon from '@/assets/images/about/skills/stats/damage.png'
import armorIcon from '@/assets/images/about/skills/stats/armor.png'
import movespeedIcon from '@/assets/images/about/skills/stats/movespeed.png'
import turnRateIcon from '@/assets/images/about/skills/stats/turn-rate.png'
import visionIcon from '@/assets/images/about/skills/stats/vision.png'

import * as S from './Stats.styles'
import { Text } from '@/components/Text/Text'

type HeroStatId = 'attribute' | 'damage' | 'armor' | 'movespeed' | 'turnRate' | 'vision'

interface HeroStat {
  id: HeroStatId
  name: TranslationKey
  icon: string
  value?: string | number
  valueKey?: TranslationKey
}

const HERO_STATS: HeroStat[] = [
  { id: 'attribute', name: 'about.sections.skills.stats.attribute.name', valueKey: 'about.sections.skills.stats.attribute.value', icon: agilityIcon },
  { id: 'damage', name: 'about.sections.skills.stats.damage.name', value: '41-47', icon: damageIcon },
  { id: 'armor', name: 'about.sections.skills.stats.armor.name', value: 4.2, icon: armorIcon },
  { id: 'movespeed', name: 'about.sections.skills.stats.movespeed.name', value: 305, icon: movespeedIcon },
  { id: 'turnRate', name: 'about.sections.skills.stats.turnRate.name', value: 0.9, icon: turnRateIcon },
  { id: 'vision', name: 'about.sections.skills.stats.vision.name', value: '1800 / 800', icon: visionIcon },
]

export function Stats() {

  const { t } = useTranslation('main')


  return <S.Stats>
    <S.Wrapper>
      <S.Video src={sfVideo} loop autoPlay muted playsInline />
    </S.Wrapper>
    <S.TextWrapper>
      <S.Title $font='heading' $size={64} $weight={500}>{t('about.sections.skills.stats.title')}</S.Title>
      <S.List>
        {HERO_STATS.map(({ id, name, icon, value, valueKey }) => <S.Item key={id}>
          <Text $size={32} $weight={500}>{t(name)}</Text>
          <S.Value>
            <S.Icon src={icon} />
            <Text $font='heading' $size={48} $weight={600}>{valueKey ? t(valueKey) : value}</Text>
          </S.Value>
        </S.Item>)}
      </S.List>
    </S.TextWrapper>
  </S.Stats>
}