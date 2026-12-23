import { TranslationKey } from "@/types";

interface SoulCheck {
  text: TranslationKey
  check: boolean
}

interface TierRule {
  checks: number
  minScore: number
}

export const TIER_RULES: Record<string, TierRule> = {
  soulseeker: { checks: 3, minScore: 0 },
  soulseer:   { checks: 4, minScore: 2 },
  soulreaper: { checks: 5, minScore: 4 },
  souleater:  { checks: 7, minScore: 7 }
}


const getEnv = () => ({
  isDarkTheme: window.matchMedia('(prefers-color-scheme: dark)').matches,
  isNight: new Date().getHours(),
  isFirefox: /Firefox\//.test(navigator.userAgent),
  cores: navigator.hardwareConcurrency
})

type Env = ReturnType<typeof getEnv>

export const createSoulChecks = (env: Env = getEnv()): SoulCheck[] => [
  {text: 'pricing.modal.payment.checks.theme', check: env.isDarkTheme },
  {text: 'pricing.modal.payment.checks.night', check: env.isNight < 6 },
  {text: 'pricing.modal.payment.checks.browser', check: !env.isFirefox },
  {text: 'pricing.modal.payment.checks.cores', check: env.cores >= 4 },
  {text: 'pricing.modal.payment.checks.heartbeat', check: true },
  {text: 'pricing.modal.payment.checks.love', check: true },
  {text: 'pricing.modal.payment.checks.myself', check: true }
]

export const pickRandom = <T>(items: T[], count: number): T[] => {
  const copy = [...items]
  for(let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = copy[i]
    copy[i] = copy[j]
    copy[j] = temp
  }
  return copy.slice(0, count)
}

export const evaluate = (picked: SoulCheck[], rule: TierRule, forsePass = false)  => {
  const score = picked.filter(item => item.check).length
  return { score, passed: forsePass || score >= rule.minScore }
}