import { useState } from 'react'
import { useTranslation, Trans } from 'react-i18next'

import { CARDS } from '@/sections/Pricing/pricing.data'

import { Text } from '@/components/Text/Text'
import { Button } from '@/components/Button/Button'

import * as S from './ConfirmStep.styles'

interface ConfirmStepProps {
  selectedPlan: number
  onNext: () => void
}

export const ConfirmStep = ({ selectedPlan, onNext }: ConfirmStepProps) => {

  const [isChecked, setChecked] = useState<boolean>(false)

  const { t } = useTranslation('main')

  
  return <S.ConfirmStep>
    <S.Content>
      <S.TextWrapper>
        <Text as='h3' $font='heading' $size={64} $weight={600}>{t(CARDS[selectedPlan].title)}</Text>
        <Text as='h5' $font='heading' $size={32} $weight={500}><Trans t={t} i18nKey={CARDS[selectedPlan].subtitle} components={{ span: <span /> }}/></Text>
      </S.TextWrapper>
      <S.PurchareWrapper>
        <div>
          <S.Price $color='textMuted' $size={32}>{t('pricing.modal.confirm.price')}</S.Price>
          <Text $font='heading' $size={48} $weight={500} $normalSpace>{t(CARDS[selectedPlan].price)}</Text>
        </div>
        <Text $font='heading' $size={48} $weight={500}>x1</Text>
      </S.PurchareWrapper>
      <S.ConfirmWrapper>
        <S.CheckboxWrapper>
          <S.Checkbox type='checkbox' checked={isChecked} $checked={isChecked} onChange={e => setChecked(e.target.checked)} />
          <Text $color='textMuted' $size={24}><Trans t={t} i18nKey='pricing.modal.confirm.terms' components={{ a: <a /> }} /></Text>
        </S.CheckboxWrapper>
        <Button onClick={() => onNext()} disabled={!isChecked}>{t('pricing.modal.confirm.button')}</Button>
      </S.ConfirmWrapper>
    </S.Content>
  </S.ConfirmStep>
}