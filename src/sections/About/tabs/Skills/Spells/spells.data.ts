import type { TranslationKey } from '@/types'

import shadowrazeVideo from '@/assets/videos/about/spells/shadowraze.webm'
import feastOfSoulsVideo from '@/assets/videos/about/spells/feast-of-souls.webm'
import darkLordVideo from '@/assets/videos/about/spells/dark-lord.webm'
import requiemVideo from '@/assets/videos/about/spells/requiem.webm'

import shadowrazePoster from '@/assets/images/about/skills/spells/shadowraze.webp'
import requiemPoster from '@/assets/images/about/skills/spells/requiem.webp'
import feastOfSoulsPoster from '@/assets/images/about/skills/spells/feast-of-souls.webp'
import darkLordPoster from '@/assets/images/about/skills/spells/dark-lord.webp'

import shadowrazeIcon from '@/assets/icons/about/skills/spells/shadowraze.webp'
import feastOfSoulsIcon from '@/assets/icons/about/skills/spells/feast-of-souls.webp'
import darkLordIcon from '@/assets/icons/about/skills/spells/dark-lord.webp'
import requiemIcon from '@/assets/icons/about/skills/spells/requiem.webp'

export interface HeroSpell {
  id: string
  name: TranslationKey
  description: TranslationKey
  quote?: TranslationKey
  icon: string
  video: string
  poster: string
}

export const HERO_SPELLS: HeroSpell[] = [
  { id: 'shadowraze', name: 'about.sections.skills.spells.shadowraze.name', description: 'about.sections.skills.spells.shadowraze.description', quote: 'about.sections.skills.spells.shadowraze.quote', icon: shadowrazeIcon, poster: shadowrazePoster, video: shadowrazeVideo },
  { id: 'feastOfSouls', name: 'about.sections.skills.spells.feastOfSouls.name', description: 'about.sections.skills.spells.feastOfSouls.description', icon: feastOfSoulsIcon, poster: feastOfSoulsPoster, video: feastOfSoulsVideo },
  { id: 'darkLord', name: 'about.sections.skills.spells.darkLord.name', description: 'about.sections.skills.spells.darkLord.description', quote: 'about.sections.skills.spells.darkLord.quote', icon: darkLordIcon, poster: darkLordPoster, video: darkLordVideo },
  { id: 'requiem', name: 'about.sections.skills.spells.requiem.name', description: 'about.sections.skills.spells.requiem.description', quote: 'about.sections.skills.spells.requiem.quote', icon: requiemIcon, poster: requiemPoster, video: requiemVideo }
]