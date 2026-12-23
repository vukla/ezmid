import { TranslationKey } from "@/types"

export type Outcome = 'accepted' | 'rejected' | 'rejectedAgain' | 'forsePassed'

export const getOutcome = (passed: boolean, attempts: number): Outcome => {
  if(passed) return attempts >= 2 ? 'forsePassed' : 'accepted'
  return attempts >= 2 ? 'rejectedAgain' : 'rejected'
}

export interface OutcomeData {
  ok: boolean
  title: TranslationKey
  description: TranslationKey
  button: TranslationKey
}

export const OUTCOMES: Record<Outcome, OutcomeData> = {
  accepted:      { ok: true,  title: 'pricing.modal.result.success.title', description: 'pricing.modal.result.success.accepted.description', button: 'pricing.modal.result.success.accepted.button' },
  rejected:      { ok: false, title: 'pricing.modal.result.fail.title', description: 'pricing.modal.result.fail.rejected.description', button: 'pricing.modal.result.fail.rejected.button' },
  rejectedAgain: { ok: false, title: 'pricing.modal.result.fail.title', description: 'pricing.modal.result.fail.rejectedAgain.description', button: 'pricing.modal.result.fail.rejectedAgain.button' },
  forsePassed:   { ok: true,  title: 'pricing.modal.result.success.title', description: 'pricing.modal.result.success.forsePassed.description', button: 'pricing.modal.result.success.forsePassed.button' }
} 