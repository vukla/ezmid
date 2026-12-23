import type { DefaultTheme } from "styled-components"

const BASE_SPACE = 4

export const theme: DefaultTheme = {
  colors: {
    background: '#131316',
    backgroundDark: '#09090B',
    surface: '#1C1C21',
    accent: '#E41B1B',
    accentHover: '#EA4848',
    text: '#E4E4E7',
    textMuted: '#A1A1AA',
    shadow: '',
    shadowAccent: ''
  },
  floatSpacing: (multiplier: number) => `${multiplier * BASE_SPACE}px`,
  fixedSpacing: {
    xxs: `${BASE_SPACE}px`,
    xs: `${BASE_SPACE * 2}px`,
    s: `${BASE_SPACE * 3}px`,
    m: `${BASE_SPACE * 4}px`,
    l: `${BASE_SPACE * 6}px`,
    xl: `${BASE_SPACE * 8}px`,
    xxl: `${BASE_SPACE * 12}px`,
  },
  breackpoints: {
    laptop: '1280px',
    tablet: '1024px',
    tabletSmall: '850px',
    mobile: '480px',
    mobileSmall: '375px',
  },
  fonts: {
    logo: "'Tektur', sans-serif",
    heading: "'Unbounded', sans-serif",
    body: "'Golos Text', sans-serif"
  },
  fontSize: {
    16: '1rem',
    20: '1.25rem',
    24: '1.5rem',
    32: '2rem',
    48: '3rem',
    64: '4rem',
    128: '8rem'
  }
}
