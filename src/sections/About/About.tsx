import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { TabId } from './about.data'
import { TABS } from './about.data'

import { Ribbon } from '@/components/Ribbon/Ribbon'
import { Text } from '@/components/Text/Text'

import * as S from './About.styles'


export function About() {

  const [activeTab, setActiveTab] = useState<TabId>('skills')
  const { t } = useTranslation('main')


  return <S.About id='about' >
    <Ribbon href='#about' text={t('about.ribbon')} />
    <S.Content role='tablist'>
      {TABS.map(({ id, label, Content }) => {
        const isOpen = id === activeTab

        return <S.Tab key={id} $active={isOpen}>
          <S.TabLabel
            id={`tab-${id}`}
            onClick={() => setActiveTab(id)}
            $active={isOpen}

            aria-disabled={isOpen}
            aria-extanded={isOpen}
          >
            <Text as='span' $size={64} $font='heading' $weight={500} $color='text'>{t(label)}</Text>
          </S.TabLabel>
          {isOpen && <S.TabContent role="region" aria-labelledby={`tab-${id}`}><Content /></S.TabContent>}
        </S.Tab>
      })}
    </S.Content>
  </S.About>
}