import type { TranslationKey } from '@/types'

import agilityIcon from '@/assets/images/about/skills/stats/agility.png'
import damageIcon from '@/assets/images/about/skills/stats/damage.png'
import armorIcon from '@/assets/images/about/skills/stats/armor.png'
import movespeedIcon from '@/assets/images/about/skills/stats/movespeed.png'
import turnRateIcon from '@/assets/images/about/skills/stats/turn-rate.png'
import visionIcon from '@/assets/images/about/skills/stats/vision.png'

type HeroStatId = 'attribute' | 'damage' | 'armor' | 'movespeed' | 'turnRate' | 'vision'

interface HeroStat {
  id: HeroStatId
  name: TranslationKey
  icon: string
  value?: string | number
  valueKey?: TranslationKey
}

export const HERO_STATS: HeroStat[] = [
  { id: 'attribute', name: 'about.sections.skills.stats.attribute.name', valueKey: 'about.sections.skills.stats.attribute.value', icon: agilityIcon },
  { id: 'damage', name: 'about.sections.skills.stats.damage.name', value: '41-47', icon: damageIcon },
  { id: 'armor', name: 'about.sections.skills.stats.armor.name', value: 4.2, icon: armorIcon },
  { id: 'movespeed', name: 'about.sections.skills.stats.movespeed.name', value: 305, icon: movespeedIcon },
  { id: 'turnRate', name: 'about.sections.skills.stats.turnRate.name', value: 0.9, icon: turnRateIcon },
  { id: 'vision', name: 'about.sections.skills.stats.vision.name', value: '1800 / 800', icon: visionIcon },
]