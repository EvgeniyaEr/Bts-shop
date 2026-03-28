import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      background: string;
      surface: string;
      surfaceMuted: string;
      text: string;
      textMuted: string;
      line: string;
      accent: string;
      accentSoft: string;
      gold: string;
      danger: string;
      white: string;
      black: string;
    };
    gradients: {
      hero: string;
      panel: string;
      glow: string;
    };
    shadows: {
      card: string;
      glow: string;
    };
    fonts: {
      heading: string;
      body: string;
      mono: string;
    };
    breakpoints: {
      tablet: string;
      desktop: string;
    };
  }
}
