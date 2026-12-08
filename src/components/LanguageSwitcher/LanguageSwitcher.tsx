import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { LANG_LIST, SupportedLang } from '@/i18n/i18n'

import ChevronIcon from '@/assets/icons/chevron.svg?react'

import * as S from './LanguageSwitcher.styles'


export function LanguageSwitcher() {

  const { i18n } = useTranslation()
  const [isOpen, setOpen] = useState<boolean>(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const currentLang = LANG_LIST.find(lang => lang.code === i18n.resolvedLanguage) ?? LANG_LIST[0]

  useEffect(() => {
    if(!isOpen) return

    const handleOutsideClick = (event: MouseEvent) => { if(dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) setOpen(false) }
    const handleEscapeKey = (event: KeyboardEvent) => { if(event.key === 'Escape') setOpen(false) }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscapeKey)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscapeKey)
    }
  }, [isOpen])

  const handleLangSelect = (lang: SupportedLang) => {
    if(lang !== currentLang.code) i18n.changeLanguage(lang)
    setOpen(false)
  }


  return <S.LanguageSwitcher ref={dropdownRef}>
    <S.Trigger
      onClick={() => setOpen(prev => !prev)}
      aria-expanded={isOpen}
      aria-haspopup='listbox'
      aria-label='Select Language'
    >
      <S.Selected>{currentLang.name}</S.Selected>
      <S.Icon><ChevronIcon /></S.Icon>
    </S.Trigger>
    <S.Dropdown $isOpen={isOpen}>
      <S.List>
        {LANG_LIST.map(({ code, name }) => {
          const isActive = code === currentLang.code

          return <S.Item onClick={() => handleLangSelect(code)}>
            <S.Language>{name}</S.Language>
          </S.Item>
        })}
      </S.List>
    </S.Dropdown>
  </S.LanguageSwitcher>
}