import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useOutsideClick } from '@/hooks/useOutsideClick'

import { LANG_LIST, SupportedLang } from '@/i18n/i18n'

import { Text } from '../Text/Text'

import ChevronIcon from '@/assets/icons/chevron.svg?react'

import * as S from './LanguageSwitcher.styles'


export function LanguageSwitcher() {

  const { t, i18n } = useTranslation('main')

  const [isOpen, setOpen] = useState<boolean>(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  useOutsideClick(dropdownRef, () => setOpen(false))

  const currentLang = LANG_LIST.find(lang => lang.code === i18n.resolvedLanguage) ?? LANG_LIST[0]

  const handleLangSelect = (lang: SupportedLang) => {
    if(lang !== currentLang.code) i18n.changeLanguage(lang)
    setOpen(false)
  }


  return <S.LanguageSwitcher ref={dropdownRef}>
    <S.Trigger
      onClick={() => setOpen(prev => !prev)}
      $active={isOpen}

      aria-expanded={isOpen}
      aria-label={t('header.switcher', { lang: currentLang.name })}
    >
      <Text as='span' $color='text' lang={currentLang.code}>{currentLang.name}</Text>
      <S.Icon aria-hidden><ChevronIcon /></S.Icon>
    </S.Trigger>
    <S.Dropdown $active={isOpen}>
      <S.List>
        {LANG_LIST.map(({ code, name }) => <li key={code}>
          <S.Item
            onClick={() => handleLangSelect(code)} 
            $active={code === currentLang.code}
            
            lang={code}
            aria-current={code === currentLang.code}
          >
            <Text as='span' $color='text' $size={24}>{name}</Text>
          </S.Item>
        </li>)}
      </S.List>
    </S.Dropdown>
  </S.LanguageSwitcher>
}