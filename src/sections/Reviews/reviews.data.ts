import { HERO_ICONS_BY_SLUG } from "@/constants/heroIcons"

export interface ReviewItem {
  id: string
  name: string
  icon: string
  rating: 4 | 5
}


const ALLOWED_HEROES = ['arc_warden', 'broodmother', 'clinkz', 'earth_spirit', 'earthshaker', 'ember_spirit', 'huskar', 'invoker', 'io', 'keeper_of_the_light', 'leshrac', 'lina', 'lone_druid', 'marci', 'meepo', 'monkey_king', 'necrophos', 'outworld_destroyer', 'pangolier', 'primal_beast', 'puck', 'queen_of_pain', 'rubick', 'shadow_fiend', 'sniper', 'storm_spirit', 'templar_assassin', 'tinker', 'void_spirit', 'zeus']
const ARROGANT_HEROES = new Set(['broodmother', 'invoker', 'lina', 'monkey_king', 'zeus'])

const HERO_NAME_OVERRIDES: Record<string, string> = {
  io: 'IO (not 10 or IQ)',
  'keeper_of_the_light': 'Keeper of the Light',
  'queen_of_pain': 'Queen of Pain',
  'shadow_fiend': 'Definitely not myself'
}

const formatHeroName = (key: string) => HERO_NAME_OVERRIDES[key] ?? key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')


export const REVIEW_DATA: ReviewItem[] = ALLOWED_HEROES.map(id => ({
    id,
    name: formatHeroName(id),
    icon: HERO_ICONS_BY_SLUG[id],
    rating: ARROGANT_HEROES.has(id) ? 4 : 5
  })
)