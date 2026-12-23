import type { ReviewItem } from "./reviews.data"


const GRID_CARD_SIZES = [
  'sm', //2x1
  'ln', //3x1
  'wd', //4x1
  'sq', //3x2
  'tl', //2x3
] as const

export type GridCardSize = (typeof GRID_CARD_SIZES)[number]

export interface ResolvedReviewItem extends ReviewItem {
  text: string
  sizes: GridCardSize[]
}

export interface GridSlotAssignment {
  slotId: string
  review: ResolvedReviewItem
}

export interface NextGridState {
  gridAreas: string
  items: GridSlotAssignment[]
  bannedGrids: number[]
  bannedCards: string[]
}

const GRID_VARIANTS: string[][] = [
  [ 'ln1 ln1 ln1 sq1 sq1 sq1',
    'ln2 ln2 ln2 sq1 sq1 sq1',
    'wd1 wd1 wd1 wd1 sm1 sm1'  ],

  [ 'sq1 sq1 sq1 ln1 ln1 ln1',
    'sq1 sq1 sq1 sq2 sq2 sq2',
    'ln2 ln2 ln2 sq2 sq2 sq2'  ],

  [ 'sq1 sq1 sq1 sq2 sq2 sq2',
    'sq1 sq1 sq1 sq2 sq2 sq2',
    'sm1 sm1 sm2 sm2 sm3 sm3'  ],

  [ 'wd1 wd1 wd1 wd1 tl1 tl1',
    'wd2 wd2 wd2 wd2 tl1 tl1',
    'wd3 wd3 wd3 wd3 tl1 tl1'  ],

  [ 'tl1 tl1 sm1 sm1 tl2 tl2',
    'tl1 tl1 sm2 sm2 tl2 tl2',
    'tl1 tl1 sm3 sm3 tl2 tl2'  ],
    
  [ 'tl1 tl1 wd1 wd1 wd1 wd1',
    'tl1 tl1 sm1 sm1 sm2 sm2',
    'tl1 tl1 wd2 wd2 wd2 wd2' ]
]


function getVisualTextWeight(text: string): number {
  let weight = 0

  for(const char of text) {
    if (char == '\n') weight += 45
    else if (/[\u3000-\u9faf\uff00-\uffef]/.test(char)) weight += 2
    else weight += 1
  }

  return weight
}

export function getAllowedSize(text: string, heroName: string): GridCardSize[] {
  const SHORT_TEXT_LIMIT = 90
  const MEDIUM_TEXT_LIMIT = 170

  const NAME_LENGHT_LIMIT = 7

  const weight = getVisualTextWeight(text)
  const sizes: GridCardSize[] = []
  const isWideHeader = heroName.length > NAME_LENGHT_LIMIT

  if(weight <= SHORT_TEXT_LIMIT) {
    if (!isWideHeader) sizes.push('sm')
    sizes.push('ln', 'wd')
  } else if (weight <= MEDIUM_TEXT_LIMIT) {
    if (!isWideHeader) sizes.push('tl')
    sizes.push('ln', 'wd')
  } else {
    if (!isWideHeader) sizes.push('tl')
    sizes.push('sq')
  }

  return sizes
}

const pickRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

export function buildNextReviewGrid(
  reviewsPool: ResolvedReviewItem[],
  bannedGrids: number[],
  bannedCards: string[],
  maxGridBanDuration = 2,
  maxCardBanDuration = 12
): NextGridState {
  const allIndexes = GRID_VARIANTS.map((_, i) => i)
  const freeIndexes = allIndexes.filter(i => !bannedGrids.includes(i))
  const pickedIndex = pickRandom(freeIndexes.length > 0 ? freeIndexes : allIndexes)

  const matrix = GRID_VARIANTS[pickedIndex]
  const gridAreas = matrix.map(row => `"${row}"`).join(' ')
  const slotIds = Array.from(new Set(matrix.flatMap(row => row.split(/\s+/))))

  const usedCards = new Set<string>()
  const items: GridSlotAssignment[] = []

  for (const slotId of slotIds) {
    const requiredSize = slotId.slice(0, 2) as GridCardSize

    const fitting = reviewsPool.filter(review => review.sizes.includes(requiredSize) && !usedCards.has(review.id))
    const notBanned = fitting.filter(review => !bannedCards.includes(review.id))

    const freeReviews = notBanned.length > 0 ? notBanned : fitting
    const pool = freeReviews.length > 0 ? freeReviews : reviewsPool.filter(review => !usedCards.has(review.id))
    const pickedReview = pickRandom(pool)

    usedCards.add(pickedReview.id)
    items.push({ slotId, review: pickedReview })
  }

  const nextBannedGrids = [pickedIndex, ...bannedGrids].slice(0, maxGridBanDuration)
  const newCardIds = items.map(item => item.review.id)
  const nextBannedCards = [...newCardIds, ...bannedCards].slice(0, maxCardBanDuration)

  return {
    gridAreas, 
    items,
    bannedGrids: nextBannedGrids,
    bannedCards: nextBannedCards
  }
}