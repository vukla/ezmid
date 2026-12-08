import { useTranslation } from 'react-i18next'
import * as S from './VictimsTicker.styles'

const VICTIMS_LISTS = [
  ['mars', 'alchemist', 'spirit breaker', 'underlord', 'nyx assassin', 'batrider', "nature's prophet", 'bane', 'venomancer', 'brewmaster', 'slardar', 'phoenix', 'dragon knight', 'largo', 'night stalker', 'centaur warrunner', 'elder titan', 'clockwerk', 'axe', 'bristleback', 'dawnbreaker', 'earth spirit', 'ogre magi', 'treant protector', 'wraith king', 'kunkka', 'sven', 'lycan', 'tidehunter', 'huskar', 'undying', 'chaos knight', 'tiny', 'pudge', 'lifestealer', 'legion commander', 'primal beast', 'earthshaker', 'omniknight', 'doom', 'timbersaw', 'tusk'],
  ['hoodwink', 'lone druid', 'drow ranger', 'phantom assassin', 'abaddon', 'sand king', 'beastmaster', 'dazzle', 'techies', 'io', 'snapfire', 'ursa', 'razor', 'terrorblade', 'mirana', 'sniper', 'shadow fiend', 'medusa', 'juggernaut', 'kez', 'spectre', 'gyrocopter', 'naga siren', 'troll warlord', 'ember spirit', 'slark', 'anti-mage', 'luna', 'morphling', 'bounty hunter', 'vengeful spirit', 'templar assassin', 'phantom lancer', 'broodmother', 'riki', 'clinkz', 'viper', 'meepo', 'monkey king', 'bloodseeker', 'faceless void'],
  ['silencer', 'witch doctor', 'outworld destroyer', 'oracle', 'invoker', 'grimstroke', 'tinker', 'chen', 'disruptor', 'ancient apparition', 'windranger', 'visage', 'arc warden', 'magnus', 'enigma', 'marci', 'void spirit', 'pangolier', 'death prophet', 'dark willow', 'muerta', 'puck', 'zeus', 'lion', 'shadow demon', 'necrophos', 'crystal maiden', 'storm spirit', 'lina', 'dark seer', 'skywrath mage', 'winter wyvern', 'enchantress', 'ringmaster', 'warlock', 'jakiro', 'leshrac', 'shadow shaman', 'pugna', 'lich', 'queen of pain', 'keeper of the light', 'rubick']
] as const

export function VictimsTicker() {

  const { t } = useTranslation('main')

  return <S.VictimsTicker>
    {VICTIMS_LISTS.map((list, trackIndex) => {
      const string = list.join(' • ') + ' • '
      return <S.Track key={`track0${trackIndex+1}`} $duration={150 + (50 * (trackIndex + 1))} $delay={30 * (trackIndex + 1)}>
        <S.Item><p>{string}</p></S.Item>
        <S.Item aria-hidden><p>{string}</p></S.Item>
      </S.Track>
      }
    )}
    <S.Background><h1>{Array(4).fill(t('victims.background')).join('\u2006')}</h1></S.Background>
  </S.VictimsTicker>
}