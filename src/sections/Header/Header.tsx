import { Trans, useTranslation } from 'react-i18next'

import { NAV_ITEMS } from './header.data'

import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher'

import * as S from './Header.styles'


export function Header() {

  const { t } = useTranslation('main')

  return <S.Header>
    <div>
      <S.Logo as='a' href='#' $font='logo' $size={64} >
        <Trans t={t} i18nKey='header.logo' components={{ span: <span /> }} />
      </S.Logo>
      <nav>
        <S.List>
          {NAV_ITEMS.map(({ id, text }) => <li key={id}>
            <S.Item as="a" href={`#${id}`} $font='heading' $weight={200}>{t(text)}</S.Item>
          </li>)}
        </S.List>
      </nav>
    </div>
    <LanguageSwitcher />
  </S.Header>
}