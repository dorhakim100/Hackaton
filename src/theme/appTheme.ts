import { createTheme } from '@mui/material/styles'

export const appTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'data-mui-color-scheme',
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: '#0b6e4f',
          dark: '#084c37',
          light: '#3d9b7a',
        },
        background: {
          default: '#f7f5f2',
          paper: '#ffffff',
        },
        text: {
          primary: '#1a1a1a',
          secondary: '#5c5c5c',
        },
        divider: '#e2ddd6',
      },
    },
    dark: {
      palette: {
        primary: {
          main: '#3d9b7a',
          dark: '#0b6e4f',
          light: '#6bb89a',
        },
        background: {
          default: '#121417',
          paper: '#1c1f24',
        },
        text: {
          primary: '#f2f2f2',
          secondary: '#a0a6ad',
        },
        divider: '#2e333b',
      },
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: `'Segoe UI', 'Helvetica Neue', Arial, sans-serif`,
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
})
