import { createTheme } from '@mui/material/styles'

import { colorTokens } from './tokens'

const { light, dark } = colorTokens

export const appTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'data-mui-color-scheme',
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: light.primary,
          dark: light.primaryDark,
          light: light.primaryLight,
        },
        background: {
          default: light.surface,
          paper: light.surfaceElevated,
        },
        text: {
          primary: light.text,
          secondary: light.textMuted,
        },
        divider: light.border,
        error: {
          main: light.danger,
        },
      },
    },
    dark: {
      palette: {
        primary: {
          main: dark.primary,
          dark: dark.primaryDark,
          light: dark.primaryLight,
        },
        background: {
          default: dark.surface,
          paper: dark.surfaceElevated,
        },
        text: {
          primary: dark.text,
          secondary: dark.textMuted,
        },
        divider: dark.border,
        error: {
          main: dark.danger,
        },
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
