export interface ReviewItem {
  id: string
  hero: string
  avatar: string
  rating: 4 | 5
}

const heroIconsRaw = import.meta.glob<string>(
  '@/assets/icons/heroes/*.{png,webp,jpg,svg}',
  { 
    eager: true,
    import: 'default'
  }
)

export const HERO_ICONS: Record<string, string> = Object.fromEntries(
  Object.entries(heroIconsRaw).map(([path, url]) => {
    const fileName = path.split('/').pop()?.replace(/\.\w+$/, '') ?? ''
    return [fileName, url]
  })
)

const ARROGANT_HEROES = new Set(['broodmother', 'invoker', 'lina', 'monkey_king', 'zeus'])

const HERO_NAME_OVERRIDES: Record<string, string> = {
  qop: 'Queen of Pain',
  od: 'Outworld Destroyer',
  kotl: 'KOTL',
  io: 'IO (not 10 or IQ)'
}

const formatHeroName = (key: string) => HERO_NAME_OVERRIDES[key] ?? key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')

export const REVIEW_DATA: ReviewItem[] = Object.entries(HERO_ICONS).map(
  ([key, avatar]) => ({
    id: key,
    hero: formatHeroName(key),
    avatar,
    rating: ARROGANT_HEROES.has(key) ? 4 : 5
  })
)