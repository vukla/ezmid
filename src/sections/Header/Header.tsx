import { Trans, useTranslation } from 'react-i18next'

import type { SectionsId, TranslationKey } from '@/types'
import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher'
import { Text } from '@/components/Text/Text'

import * as S from './Header.styles'

interface NavType {
  id: SectionsId,
  key: TranslationKey,
}

const NAV_ITEMS: NavType[] = [
  { id: 'about', key: 'header.navs.about' },
  { id: 'workflow', key: 'header.navs.workflow' },
  { id: 'pricing', key: 'header.navs.pricing' },
  { id: 'reviews', key: 'header.navs.reviews' }
]

export function Header() {

  const { t } = useTranslation('main')

  return <S.Header>
    <div>
      <S.Logo href='#'>
        <Trans t={t} i18nKey='header.logo' components={{ span: <span /> }} />
      </S.Logo>
      <nav>
        <S.List>
          {NAV_ITEMS.map(({ id, key }) => <S.Item key={id}><Text as="a" href={`#${id}`} $font='heading' $weight={200}>{t(key)}</Text></S.Item>)}
        </S.List>
      </nav>
    </div>
    <S.Switcher><LanguageSwitcher /></S.Switcher>
  </S.Header>
}