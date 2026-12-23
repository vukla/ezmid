import { useCallback, useEffect, useRef, useState } from 'react'

import { ConfirmStep } from './steps/ConfirmStep/ConfirmStep'
import { PaymentStep } from './steps/PaymentStep/PaymentStep'
import { ResultStep } from './steps/ResultStep/ResultStep'

import { CARDS } from '../pricing.data'

import { TextPattern } from '@/components/TextPattern/TextPattern'

import Close from '@/assets/icons/close.svg?react'

import * as S from './PurchaseModal.styles'

interface PurchaseModalProps {
  isOpen: boolean
  onClose: () => void
  selectedPlan: number
}

const STEPS = ['confirm', 'payment', 'result'] as const
type Step = (typeof STEPS)[number]

export function PurchaseModal({ isOpen, onClose, selectedPlan }: PurchaseModalProps) { 

  const [activeStep, setActiveStep] = useState<Step>('confirm')
  const [isPaid, setPaid] = useState<boolean>(false)

  const [attempts, setAttempts] = useState<number>(0)
  const MAX_ATTEMPTS = 2

  const plan = CARDS[selectedPlan]
  
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const isLocked = activeStep === 'payment'
  
  useEffect(() => {
    const dialog = dialogRef.current
    if(!dialog) return
    if(!isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveStep('confirm')
      setPaid(false)
      setAttempts(0)
    }
    if(isOpen && !dialog.open) dialog.showModal()
    if(!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => { if(event.target === event.currentTarget && !isLocked) onClose() }
  const handleCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => { if(isLocked) event.preventDefault() }
  const handleClose = () => { 
    if(isLocked) dialogRef.current?.showModal()
    else onClose()
  }
  const handleFinish = useCallback(( passed: boolean ) => {
    setPaid(passed)
    if(!passed) setAttempts(count => count + 1)
    setActiveStep('result')
  }, [])

  if(selectedPlan === undefined) return null

  return <S.PurchaseModal closedby='none' ref={dialogRef} onClose={handleClose} onMouseDown={handleBackdropClick} onCancel={handleCancel}>
    <S.Content>
      <S.Background><TextPattern rows={1} text={`0${STEPS.indexOf(activeStep) + 1}`} size='28rem' /></S.Background>
      <S.ModalHeader>
        <S.StepTracker>
          <S.Track>
            {STEPS.map((_, index) => <S.Pill $active={index <= STEPS.indexOf(activeStep)} />)}
          </S.Track>
        </S.StepTracker>
        <S.CloseButton onClick={onClose} $show={activeStep !== 'payment'}><Close /></S.CloseButton>
      </S.ModalHeader>
      <S.StepWrapper>
        {activeStep === 'confirm' && <ConfirmStep selectedPlan={selectedPlan} onNext={() => setActiveStep('payment')}/>}
        {activeStep === 'payment' && <PaymentStep planId={plan.id} forsePass={attempts >= MAX_ATTEMPTS} onFinish={handleFinish} />}
        {activeStep === 'result' &&  <ResultStep success={isPaid} selectedPrice={plan.price} attempts={attempts} onRetry={() => setActiveStep('payment')} onClose={onClose} />}
      </S.StepWrapper>
    </S.Content>
  </S.PurchaseModal>
}