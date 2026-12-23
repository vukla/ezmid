import { Trans, useTranslation } from 'react-i18next'
import { TranslationKey } from '@/types'

import { OUTCOMES, getOutcome } from './resultStep.data'

import { Text } from '@/components/Text/Text'
import { Button } from '@/components/Button/Button'

import Cross from '@/assets/icons/pricing/cross.svg?react'
import Done from '@/assets/icons/pricing/done.svg?react'

import * as S from './ResultStep.styles'


interface ResultStepProps {
  success: boolean
  selectedPrice: TranslationKey
  attempts: number
  onRetry: () => void
  onClose: () => void
}

export const ResultStep = ({ success, selectedPrice, attempts, onClose, onRetry }: ResultStepProps) => {

  const { t } = useTranslation('main')
  const price = t(selectedPrice).split('\n').shift()

  const { ok, title, description, button } = OUTCOMES[getOutcome(success, attempts)]

  
  return <S.ResultStep>
    <S.Content>
      <div>
        <S.ImageWrapper >
          {ok ? <Done /> : <Cross  />}
        </S.ImageWrapper>
        <S.TextWrapper>
          <Text as='h3' $font={'heading'} $size={64} $weight={600}>
            <Trans t={t} i18nKey={title} components={{ span: <span />}}/>
          </Text>
          <Text>{t(description, { price: price })}</Text>
        </S.TextWrapper>
      </div>
      <S.ButtonWrapper>
        {!ok && <S.Counter><Text $color='textMuted' $size={24}>{t('pricing.modal.result.fail.counter', ({ count: 3 - attempts }))}</Text></S.Counter>}
        <Button onClick={ok ? onClose : onRetry}>{t(button)}</Button>
      </S.ButtonWrapper>
    </S.Content>
  </S.ResultStep>
}