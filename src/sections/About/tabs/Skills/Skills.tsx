import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { type SubTabId, SUBTABS } from './skills.data'

import { TextPattern } from '@/components/TextPattern/TextPattern'
import { Text } from '@/components/Text/Text'

import * as S from './Skills.styles'


export function Skills() {

  const { t } = useTranslation('main')

  const [activeTab, setActiveTab] = useState<SubTabId>('stats')
  const ActiveContent = SUBTABS.find(tab => tab.id === activeTab)?.Content ?? SUBTABS[0].Content

  return <S.Skills>
    <S.Tabs role='tablist'>
      {SUBTABS.map(({ id, label }) => {
        const isActive = id === activeTab

        return <S.Tab
          key={id}
          onClick={() => setActiveTab(id)}
          $active={isActive}
          
          role='tab'
          aria-selected={isActive}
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