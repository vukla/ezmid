import { HERO_ICONS_BY_SLUG, toSlug } from "@/constants/heroIcons"

export interface Victim {
  name: string
  icon: string
}

const VICTIM_NAMES: string[][] = [
  ['mars', 'alchemist', 'spirit breaker', 'underlord', 'nyx assassin', 'batrider', "nature's prophet", 'bane', 'venomancer', 'brewmaster', 'slardar', 'phoenix', 'dragon knight', 'largo', 'night stalker', 'centaur warrunner', 'elder titan', 'clockwerk', 'axe', 'bristleback', 'dawnbreaker', 'earth spirit', 'ogre magi', 'treant protector', 'wraith king', 'kunkka', 'sven', 'lycan', 'tidehunter', 'huskar', 'undying', 'chaos knight', 'tiny', 'pudge', 'lifestealer', 'legion commander', 'primal beast', 'earthshaker', 'omniknight', 'doom', 'timbersaw', 'tusk'],
  ['hoodwink', 'lone druid', 'drow ranger', 'phantom assassin', 'abaddon', 'sand king', 'beastmaster', 'dazzle', 'techies', 'io', 'snapfire', 'ursa', 'razor', 'terrorblade', 'mirana', 'sniper', 'medusa', 'juggernaut', 'kez', 'spectre', 'gyrocopter', 'naga siren', 'troll warlord', 'ember spirit', 'slark', 'anti-mage', 'luna', 'morphling', 'bounty hunter', 'vengeful spirit', 'templar assassin', 'phantom lancer', 'broodmother', 'riki', 'clinkz', 'viper', 'meepo', 'monkey king', 'bloodseeker', 'faceless void'],
  ['silencer', 'witch doctor', 'outworld destroyer', 'oracle', 'invoker', 'grimstroke', 'tinker', 'chen', 'disruptor', 'ancient apparition', 'windranger', 'visage', 'arc warden', 'magnus', 'enigma', 'marci', 'void spirit', 'pangolier', 'death prophet', 'dark willow', 'muerta', 'puck', 'zeus', 'lion', 'shadow demon', 'necrophos', 'crystal maiden', 'storm spirit', 'lina', 'dark seer', 'skywrath mage', 'winter wyvern', 'enchantress', 'ringmaster', 'warlock', 'jakiro', 'leshrac', 'shadow shaman', 'pugna', 'lich', 'queen of pain', 'keeper of the light', 'rubick']
]

export const VICTIM_LISTS: Victim[][] = VICTIM_NAMES.map(list => list.map(name => ({ name, icon: HERO_ICONS_BY_SLUG[toSlug(name)] })))