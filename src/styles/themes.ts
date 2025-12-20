export interface Theme {
  name: string;
  colors: {
    background: string;
    surface: string;
    border: string;
    text: string;
    textSecondary: string;
    primary: string;
    primaryHover: string;
    error: string;
    errorBackground: string;
    rowBackground: string;
    sidebarHover: string;
  };
}

export const themes: Record<string, Theme> = {
  default: {
    name: 'Default Dark',
    colors: {
      background: '#1e1e1e',
      surface: '#252526',
      border: '#3e3e42',
      text: '#d4d4d4',
      textSecondary: '#858585',
      primary: '#007acc',
      primaryHover: '#005a9e',
      error: '#f48771',
      errorBackground: '#5a1d1d',
      rowBackground: '#2d2d30',
      sidebarHover: '#2a2d2e',
    },
  },
  pokeball: {
    name: 'Pokeball',
    colors: {
      background: '#1a1a1a',
      surface: '#2d1a1a',
      border: '#4a2828',
      text: '#f5f5f5',
      textSecondary: '#b8b8b8',
      primary: '#dc0a2d',
      primaryHover: '#a80823',
      error: '#ff6b6b',
      errorBackground: '#4a1a1a',
      rowBackground: '#3a2222',
      sidebarHover: '#3d2626',
    },
  },
  raiden: {
    name: 'Raiden Shogun',
    colors: {
      background: '#1a0f2e',
      surface: '#2a1a4a',
      border: '#4a3070',
      text: '#e8d5ff',
      textSecondary: '#9b7fb8',
      primary: '#8b5fbf',
      primaryHover: '#6b4a99',
      error: '#d989ff',
      errorBackground: '#3a1a4a',
      rowBackground: '#332050',
      sidebarHover: '#3d2658',
    },
  },
};

export type ThemeName = keyof typeof themes;
