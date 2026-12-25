import type { ComponentType } from 'react'
import type { TranslationKey } from '@/types'

import { Spells } from './Spells/Spells'
import { Stats } from './Stats/Stats'


export type SubTabId = 'stats' | 'spells'

export interface SubTab {
  id: SubTabId
  label: TranslationKey
  Content: ComponentType
}

export const SUBTABS: SubTab[] = [
  { id: 'stats', label: 'about.sections.skills.stats.button', Content: Stats},
  { id: 'spells', label: 'about.sections.skills.spells.button', Content: Spells}
]