import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { TranslationKey } from '@/types'

import { Ribbon } from '@/components/Ribbon/Ribbon'

import { Skills } from './tabs/Skills/Skills'
import { WhyMe } from './tabs/WhyMe/WhyMe'
import { Flexes } from './tabs/Flexes/Flexes'

import * as S from './About.styles'
import { Text } from '@/components/Text/Text'

type TabId = 'skills' | 'whyme' | 'flexes'

interface TabData {
  id: TabId
  label: TranslationKey
  Content: React.ComponentType
}

const TABS: TabData[] = [
  { id: 'skills', label: 'about.sections.skills.title', Content: Skills },
  { id: 'whyme', label: 'about.sections.whyme.title', Content: WhyMe },
  { id: 'flexes', label: 'about.sections.flexes.title', Content: Flexes }
]

export function About() {
  const [activeTab, setActiveTab] = useState<string | null>('skills')

  const { t } = useTranslation('main')

  return <S.About id='about' >
    <Ribbon href='#about' text={t('about.ribbon')} />
    <S.Content role='tablist'>
      {TABS.map(({ id, label, Content }) => {
        const isOpen = id === activeTab

        return <S.Tab key={id} $active={isOpen}>
          <S.TabLabel
            type='button'
            role='tab'
            aria-selected={isOpen}
            $active={isOpen}
            disabled={isOpen}
            onClick={() => setActiveTab(id)}
          >
            <Text as='span' $size={48} $font='heading' $weight={500} $color='text'>{t(label)}</Text>
          </S.TabLabel>
          {isOpen && <S.TabContent role="tabpanel"><Content /></S.TabContent>}
        </S.Tab>
      })}
    </S.Content>
  </S.About>
}