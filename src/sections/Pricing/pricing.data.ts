import type { TranslationKey } from '@/types'
import { ParseKeys } from 'i18next'

export type PlanId = 'soulseeker' | 'soulseer' | 'soulreaper' | 'souleater'

export interface Card {
  id: PlanId
  title: TranslationKey
  subtitle: TranslationKey
  description: TranslationKey
  features: ParseKeys<'main'>
  price: TranslationKey
} 

export const CARDS: Card[] = [
  { id: 'soulseeker', title: 'pricing.cards.soulseeker.title', subtitle: 'pricing.cards.soulseeker.subtitle', description: 'pricing.cards.soulseeker.description', features: 'pricing.cards.soulseeker.features', price: 'pricing.cards.soulseeker.price' },
  { id: 'soulseer', title: 'pricing.cards.soulseer.title', subtitle: 'pricing.cards.soulseer.subtitle', description: 'pricing.cards.soulseer.description', features: 'pricing.cards.soulseer.features', price: 'pricing.cards.soulseer.price' },
  { id: 'soulreaper', title: 'pricing.cards.soulreaper.title', subtitle: 'pricing.cards.soulreaper.subtitle', description: 'pricing.cards.soulreaper.description', features: 'pricing.cards.soulreaper.features', price: 'pricing.cards.soulreaper.price'},
  { id: 'souleater', title: 'pricing.cards.souleater.title', subtitle: 'pricing.cards.souleater.subtitle', description: 'pricing.cards.souleater.description', features: 'pricing.cards.souleater.features', price: 'pricing.cards.souleater.price' }
]
