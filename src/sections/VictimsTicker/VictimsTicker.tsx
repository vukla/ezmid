import { useTranslation } from 'react-i18next'

import { VICTIM_LISTS } from './victims_ticker.data'

import { Text } from '@/components/Text/Text'
import { TextPattern } from '@/components/TextPattern/TextPattern'

import * as S from './VictimsTicker.styles'


export function VictimsTicker() {

  const { t } = useTranslation('main')

  return <S.VictimsTicker>
    <S.Content>
      {VICTIM_LISTS.map((list, trackIndex) => {
        return <S.Track key={`track0${trackIndex+1}`} $duration={150 + (50 * (trackIndex + 1))} $delay={30 * (trackIndex + 1)}>
          {[0, 1].map(item => <S.Item key={item} aria-hidden={item === 1}>
            {list.map(({ name, icon }) => (
              <S.Victim key={name}>
                <S.Icon src={icon} alt='' />
                <Text as='span' $font='heading' $weight={500} $color='text'>{name}</Text>
              </S.Victim>
            ))}
          </S.Item>)}
        </S.Track>
        }
      )}
    </S.Content>
    <S.Background aria-hidden>
      <TextPattern 
        text={t('victims.background')}
        rows={1}
        repeat={4}
        $font='logo'
        size='10rem'
        isColorized
        $color='backgroundDark'
      />
      </S.Background>
  </S.VictimsTicker>
}