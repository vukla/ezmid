import type { TranslationKey } from '@/types'

import problemImg from '@/assets/images/workflow/problem.png'
import planImg from '@/assets/images/workflow/plan.png'
import payImg from '@/assets/images/workflow/pay.png'
import winImg from '@/assets/images/workflow/win.png'

export type StepId = 'problem' | 'plan' | 'pay' | 'win'

export interface Step {
  id: StepId
  img: string
  title: TranslationKey
  description: TranslationKey
}

export const STEPS: Step[] = [
  { id: 'problem', img: problemImg, title: 'workflow.steps.problem.title', description: 'workflow.steps.problem.description' },
  { id: 'plan', img: planImg, title: 'workflow.steps.plan.title', description: 'workflow.steps.plan.description' },
  { id: 'pay', img: payImg, title: 'workflow.steps.pay.title', description: 'workflow.steps.pay.description' },
  { id: 'win', img: winImg, title: 'workflow.steps.win.title', description: 'workflow.steps.win.description' }
]