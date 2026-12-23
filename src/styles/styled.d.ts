import "styled-components"

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      background: string
      backgroundDark: string
      surface: string
      accent: string
      accentHover: string
      text: string
      textMuted: string
      shadow: string
      shadowAccent: string
    }
    floatSpacing: (multriplier: number) => string
    fixedSpacing: {
      xxs: string
      xs: string
      s: string
      m: string
      l: string
      xl: string
      xxl: string
    }
    breackpoints: {
      laptop: string
      tablet: string
      tabletSmall: string
      mobile: string
      mobileSmall: string
    }
    fonts: {
      logo: string
      heading: string
      body: string
    }
    fontSize: {
      16: string
      20: string
      24: string
      32: string
      48: string
      64: string
      128: string
    }
  }
}