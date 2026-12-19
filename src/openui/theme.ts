import { createTheme, defaultLightTheme, type Theme } from '@openuidev/react-components/theme'
import { dark, light, type Palette } from '../tokens'

const SANS = 'var(--font-sans), system-ui, sans-serif'

// OpenUI bakes its default font family into every compound text token; swap it for ours.
const fonts = [defaultLightTheme.fontBody, defaultLightTheme.fontLabel, defaultLightTheme.fontHeading, defaultLightTheme.fontNumbers]
const typography: Theme = { fontBody: SANS, fontLabel: SANS, fontHeading: SANS, fontNumbers: SANS }
for (const [k, v] of Object.entries(defaultLightTheme)) {
  if (!/^text(Body|Label|Heading|Numbers)/.test(k) || typeof v !== 'string') continue
  const f = fonts.find((x) => x && v.includes(x))
  if (f) (typography as Record<string, string>)[k] = v.replace(f, SANS)
}

const roles = (t: Palette): Theme => ({
  ...typography,
  // surfaces
  background: t.bg,
  foreground: t.surface,
  popoverBackground: t.surface,
  sunkLight: t.chip,
  sunk: t.chip,
  sunkDeep: t.chip,
  elevatedLight: t.chip,
  elevated: t.chip,
  elevatedStrong: t.border,
  elevatedIntense: t.border,
  highlightSubtle: t.chip,
  highlight: t.chip,
  highlightStrong: t.border,
  highlightIntense: t.border,
  infoBackground: t.accentBg,
  successBackground: t.liveBg,
  // text
  textNeutralPrimary: t.text,
  textNeutralSecondary: t.muted,
  textNeutralTertiary: t.muted,
  textNeutralLink: t.accent,
  textBrand: t.accent,
  textInfoPrimary: t.accent,
  textSuccessPrimary: t.liveFg,
  // text on accent
  textAccentPrimary: t.onAccent,
  textAccentSecondary: t.onAccent,
  textAccentTertiary: t.onAccent,
  // accent states
  interactiveAccentDefault: t.accent,
  interactiveAccentHover: t.accentHover,
  interactiveAccentPressed: t.accentHover,
  interactiveAccentDisabled: t.muted,
  // borders
  borderDefault: t.border,
  borderInteractive: t.border,
  borderInteractiveEmphasis: t.muted,
  borderInteractiveSelected: t.accent,
  borderAccent: t.accent,
  borderAccentEmphasis: t.accent,
  borderAccentSelected: t.accent,
  borderInfo: t.accent,
  borderSuccess: t.liveFg,
  // shape
  radiusS: '6px',
  radiusM: '10px',
  radiusL: '14px',
})

export const lightTheme = createTheme(roles(light))
export const darkTheme = createTheme(roles(dark))
