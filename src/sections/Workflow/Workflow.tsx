import type { TranslationKey } from '@/types'

import { Trans, useTranslation } from 'react-i18next'

import { Ribbon } from '@/components/Ribbon/Ribbon'
import { TextPattern } from '@/components/TextPattern/TextPattern'

import problemImg from '@/assets/images/workflow/problem.png'
import planImg from '@/assets/images/workflow/plan.png'
import payImg from '@/assets/images/workflow/pay.png'
import winImg from '@/assets/images/workflow/win.png'

import * as S from './Workflow.styles'
import { Text } from '@/components/Text/Text'

type StepId = 'problem' | 'plan' | 'pay' | 'win'

interface Step {
  id: StepId
  img: string
  title: TranslationKey
  description: TranslationKey
}

const STEPS: Step[] = [
  { id: 'problem', img: problemImg, title: 'workflow.steps.problem.title', description: 'workflow.steps.problem.description' },
  { id: 'plan', img: planImg, title: 'workflow.steps.plan.title', description: 'workflow.steps.plan.description' },
  { id: 'pay', img: payImg, title: 'workflow.steps.pay.title', description: 'workflow.steps.pay.description' },
  { id: 'win', img: winImg, title: 'workflow.steps.win.title', description: 'workflow.steps.win.description' }
]

export function Workflow() {
  
  const { t } = useTranslation('main')

  return <S.Workflow id='workflow'>
    <Ribbon text={t('workflow.ribbon')} darkBackground href='#workflow' />
    {STEPS.map((step, index) => <S.Step key={step.id} $reversed={index % 2 === 0} >
      <S.Image src={step.img} alt={step.id} />
      <S.TextWrapper>
        <Text $font='heading' $size={48} $weight={500} >{t(step.title)}</Text>
        <Text>{t(step.description)}</Text>
      </S.TextWrapper>
      <S.Decoration aria-hidden>
        <TextPattern rows={4} text={`0${index+1}`} size='5rem' $color='accent'/>
      </S.Decoration>
    </S.Step>)}
  </S.Workflow>
}