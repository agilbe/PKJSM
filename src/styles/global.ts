import { css } from '@emotion/react';

export const globalStyles = css`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
`;

export const colors = {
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
};
