import { useTranslation } from 'react-i18next'

import sfVideo from  '@/assets/videos/about/stats/nevermore.webm'

import * as S from './Stats.styles'
import { Text } from '@/components/Text/Text'

import { HERO_STATS } from './stats.data'

export function Stats() {

  const { t } = useTranslation('main')


  return <S.Stats>
    <S.Wrapper>
      <S.Video src={sfVideo} loop autoPlay muted playsInline />
    </S.Wrapper>
    <S.TextWrapper>
      <S.Title $font='heading' $size={64} $weight={500}>{t('about.sections.skills.stats.title')}</S.Title>
      <S.List>
        {HERO_STATS.map(({ id, name, icon, value, valueKey }) => <S.Item key={id}>
          <Text $size={32} $weight={500}>{t(name)}</Text>
          <S.Value>
            <S.Icon src={icon} />
            <Text $font='heading' $size={48} $weight={600}>{valueKey ? t(valueKey) : value}</Text>
          </S.Value>
        </S.Item>)}
      </S.List>
    </S.TextWrapper>
  </S.Stats>
}