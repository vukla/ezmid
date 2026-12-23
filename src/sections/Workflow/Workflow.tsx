import { useTranslation } from 'react-i18next'
import { useActiveStep } from './useActiveStep'

import { STEPS } from './workflow.data'

import { Ribbon } from '@/components/Ribbon/Ribbon'
import { TextPattern } from '@/components/TextPattern/TextPattern'
import { Text } from '@/components/Text/Text'

import * as S from './Workflow.styles'


export function Workflow() {
  
  const { activeStep, register } = useActiveStep(STEPS.length)
  const { t } = useTranslation('main')

  return <S.Workflow id='workflow'>
    <Ribbon text={t('workflow.ribbon')} darkBackground href='#workflow' />
    {STEPS.map((step, index) => <S.Step 
      key={step.id}
      ref={register(index)}
      $leftSided={index % 2 === 0 }
      $inactive={index > activeStep}
    >
      <S.Image src={step.img} alt='' />
      <S.TextWrapper>
        <Text as='h3' $font='heading' $size={48} $weight={500} >{t(step.title)}</Text>
        <Text>{t(step.description)}</Text>
      </S.TextWrapper>
      <S.Decoration aria-hidden>
        <TextPattern rows={4} text={`0${index+1}`} size='5rem' isColorized $color='accent'/>
      </S.Decoration>
    </S.Step>)}
  </S.Workflow>
}