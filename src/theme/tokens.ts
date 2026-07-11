/**
 * Single source of truth for app colors.
 * - MUI theme (`appTheme.ts`) imports these values
 * - SCSS (`variables.scss`) consumes the generated CSS vars from this file
 *
 * Edit colors here only. Run `npm run theme:vars` (also runs on vite build/dev).
 */

export type ColorModeTokens = {
  primary: string
  primaryDark: string
  primaryLight: string
  surface: string
  surfaceElevated: string
  border: string
  text: string
  textMuted: string
  danger: string
}

export type SharedColorTokens = {
  white: string
  lightGray: string
  darkSurface: string
  darkSurfaceElevated: string
  darkBorder: string
}

export const colorTokens = {
  light: {
    primary: '#0b6e4f',
    primaryDark: '#084c37',
    primaryLight: '#3d9b7a',
    surface: '#f7f5f2',
    surfaceElevated: '#ffffff',
    border: '#e2ddd6',
    text: '#1a1a1a',
    textMuted: '#5c5c5c',
    danger: '#c0392b',
  } satisfies ColorModeTokens,

  dark: {
    primary: '#3d9b7a',
    primaryDark: '#0b6e4f',
    primaryLight: '#6bb89a',
    surface: '#121417',
    surfaceElevated: '#1c1f24',
    border: '#2e333b',
    text: '#f2f2f2',
    textMuted: '#a0a6ad',
    danger: '#c0392b',
  } satisfies ColorModeTokens,

  shared: {
    white: '#ffffff',
    lightGray: '#e8e8e8',
    darkSurface: '#1c1f24',
    darkSurfaceElevated: '#252a31',
    darkBorder: '#2e333b',
  } satisfies SharedColorTokens,
} as const

export type ColorTokens = typeof colorTokens

const ANIMATABLE_VARS: { name: string; initial: string }[] = [
  { name: '--primary-color', initial: colorTokens.light.primary },
  { name: '--primary-color-dark', initial: colorTokens.light.primaryDark },
  { name: '--primary-color-light', initial: colorTokens.light.primaryLight },
  { name: '--surface-color', initial: colorTokens.light.surface },
  { name: '--surface-elevated', initial: colorTokens.light.surfaceElevated },
  { name: '--border-color', initial: colorTokens.light.border },
  { name: '--text-color', initial: colorTokens.light.text },
  { name: '--text-muted', initial: colorTokens.light.textMuted },
  { name: '--danger-color', initial: colorTokens.light.danger },
]

/** CSS custom-property + Sass alias file used by `variables.scss`. */
export function buildThemeScss(tokens: ColorTokens = colorTokens): string {
  const { light, dark, shared } = tokens

  const propertyBlocks = ANIMATABLE_VARS.map(
    ({ name, initial }) => `@property ${name} {
  syntax: '<color>';
  inherits: true;
  initial-value: ${initial};
}`,
  ).join('\n\n')

  return `// AUTO-GENERATED from src/theme/tokens.ts — do not edit by hand.
// Regenerate: npm run theme:vars (also runs on vite build/dev).

${propertyBlocks}

:root {
  --primary-color: ${light.primary};
  --primary-color-dark: ${light.primaryDark};
  --primary-color-light: ${light.primaryLight};

  --surface-color: ${light.surface};
  --surface-elevated: ${light.surfaceElevated};
  --border-color: ${light.border};
  --text-color: ${light.text};
  --text-muted: ${light.textMuted};

  --danger-color: ${light.danger};

  --dark-surface: ${shared.darkSurface};
  --dark-surface-elevated: ${shared.darkSurfaceElevated};
  --dark-border: ${shared.darkBorder};
  --light-gray: ${shared.lightGray};
  --white: ${shared.white};
}

/* Applied on <html> by ThemeModeSync — covers app + MUI portals */
html.dark-mode,
.dark-mode {
  --primary-color: ${dark.primary};
  --primary-color-dark: ${dark.primaryDark};
  --primary-color-light: ${dark.primaryLight};

  --surface-color: ${dark.surface};
  --surface-elevated: ${dark.surfaceElevated};
  --border-color: ${dark.border};
  --text-color: ${dark.text};
  --text-muted: ${dark.textMuted};

  --danger-color: ${dark.danger};
}

$primary-color: var(--primary-color);
$dark-mode-border: var(--dark-border);
$darker-gray: var(--dark-surface);
$dark-gray: var(--dark-surface-elevated);
$light-gray: var(--light-gray);
$white: var(--white);
`
}
