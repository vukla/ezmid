import { type ComponentType, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { TranslationKey } from '@/types'

import { Spells } from './Spells/Spells'
import { Stats } from './Stats/Stats'

import { TextPattern } from '@/components/TextPattern/TextPattern'
import { Text } from '@/components/Text/Text'

import * as S from './Skills.styles'

type SubTabId = 'stats' | 'spells'

interface SubTab {
  id: SubTabId
  label: TranslationKey
  Content: ComponentType
}

const SUBTABS: SubTab[] = [
  { id: 'stats', label: 'about.sections.skills.stats.button', Content: Stats},
  { id: 'spells', label: 'about.sections.skills.spells.button', Content: Spells}
]

export function Skills() {

  const { t } = useTranslation('main')

  const [activeTab, setActiveTab] = useState<SubTabId>('stats')
  const ActiveContent = SUBTABS.find(tab => tab.id === activeTab)?.Content ?? Stats

  return <S.Skills>
    <S.Tabs role='tablist'>
      {SUBTABS.map(({ id, label }) => {
        const isActive = id === activeTab

        return <S.Tab
          key={id}
          type='button'
          role='tab'
          aria-selected={isActive}
          $active={isActive}
          onClick={() => setActiveTab(id)}
        >
          <Text as='span' $size={48} $font='heading' $weight={500} $color='text'>{t(label)}</Text>
        </S.Tab>
      })}
    </S.Tabs>
    <S.Content role='tabpanel'><ActiveContent /></S.Content>
    <S.Background aria-hidden>
      <TextPattern 
        text={t('about.sections.skills.title')}
        repeat={3}
        rows={8}
        step={-400}
        size='12rem'
      />
    </S.Background>
    <S.BackgroundGradient aria-hidden />
  </S.Skills>
}