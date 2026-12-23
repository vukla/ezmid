import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { PlanId } from '@/sections/Pricing/pricing.data'
import { createSoulChecks, pickRandom, TIER_RULES, evaluate } from './soulChecks'

import { Text } from '@/components/Text/Text'

import * as S from './PaymentStep.styles'


interface PaymentStepProps {
  planId: PlanId
  forsePass: boolean
  onFinish: (passed: boolean) => void
}

const STEP_MS = 700
const FINISH_MS = 600

export const PaymentStep = ({ planId, forsePass, onFinish }: PaymentStepProps) => {

  const { t } = useTranslation('main')

  const rule = TIER_RULES[planId]
  const [picked] = useState(() => pickRandom(createSoulChecks(), rule.checks))
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const isLast = index >= picked.length
    const id = setTimeout(
      () => isLast ? onFinish(evaluate(picked, rule, forsePass).passed): setIndex(i => i + 1),
      isLast ? FINISH_MS : STEP_MS
    )
    return () => clearTimeout(id)
  }, [index, picked, rule, forsePass, onFinish])

  const previous = picked[index - 1]
  const current = picked[index]


  return <S.PaymentStep>
    <S.Content>
      <S.SpinnerWrapper>
        <S.Spinner viewBox='0 0 64 64'>
          <circle cx='32' cy='32' r='20' fill='none' strokeWidth='2' />
        </S.Spinner>
      </S.SpinnerWrapper>
      <S.CheckWrapper>
        {previous && <S.Check><Text $color='textMuted'>{t(previous.text)}</Text></S.Check>}
        {current && <S.Check><Text>{t(current.text)}</Text></S.Check>}
      </S.CheckWrapper>
    </S.Content>
  </S.PaymentStep>
}