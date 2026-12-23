import type { TranslationKey } from '@/types'

import { Skills } from './tabs/Skills/Skills'
import { WhyMe } from './tabs/WhyMe/WhyMe'
import { Flexes } from './tabs/Flexes/Flexes'


export type TabId = 'skills' | 'whyme' | 'flexes'

export interface TabData {
  id: TabId
  label: TranslationKey
  Content: React.ComponentType
}

export const TABS: TabData[] = [
  { id: 'skills', label: 'about.sections.skills.title', Content: Skills },
  { id: 'whyme', label: 'about.sections.whyme.title', Content: WhyMe },
  { id: 'flexes', label: 'about.sections.flexes.title', Content: Flexes }
]