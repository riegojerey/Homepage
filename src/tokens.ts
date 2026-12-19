// Single source for colour tokens. Light = Kanagawa Lotus, dark = Kanagawa Wave.
// Plain data (no React) so the server layout can turn it into CSS and the client can build the OpenUI theme.
export const light = {
  bg: '#F3F0E7',
  surface: '#FBF9F3',
  text: '#1F1F28',
  muted: '#5D5B6A',
  border: '#DCD6C6',
  chip: '#E7E2D4',
  accent: '#4D699B',
  accentHover: '#3C5582',
  accentBg: '#EAEDF3',
  onAccent: '#FBF9F3',
  copper: '#B5652B',
  liveFg: '#296F41', // brief's #2F7A4C is 4.31:1 on #DDEDE2; darkened to pass 4.5:1
  liveBg: '#DDEDE2',
}
export type Palette = typeof light
export const dark: Palette = {
  bg: '#1F1F28',
  surface: '#2A2A37',
  text: '#DCD7BA',
  muted: '#A6A69C',
  border: '#363646',
  chip: '#363646',
  accent: '#7E9CD8',
  accentHover: '#9DB4E4',
  accentBg: '#2B3350',
  onAccent: '#1F1F28',
  copper: '#E6A06A',
  liveFg: '#98BB6C',
  liveBg: '#2B3626',
}

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())
const vars = (t: typeof light) => Object.entries(t).map(([k, v]) => `--${kebab(k)}:${v}`).join(';')

// Page CSS variables; they flip with the OS scheme before any JS runs (no flash).
export const tokensCss = `:root{${vars(light)};color-scheme:light dark}@media (prefers-color-scheme:dark){:root{${vars(dark)}}}`
