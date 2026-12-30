// Single source for colour tokens. Light = white and navy; dark = deep navy. One blue accent.
// Plain data (no React) so the server layout can turn it into CSS and the client can build the OpenUI theme.
export const light = {
  bg: '#FFFFFF',
  surface: '#F6F8FB',
  text: '#0B1F3A', // navy: headings, names, emphasis
  body: '#334155', // running text
  muted: '#5B6472',
  border: '#E2E7EE',
  chip: '#EEF2F7',
  accent: '#1D4ED8',
  accentHover: '#1E40AF',
  accentBg: '#EAF0FD',
  onAccent: '#FFFFFF',
  trace: '#1D4ED8', // diagram traces and pads
  liveFg: '#166534',
  liveBg: '#DCFCE7',
}
export type Palette = typeof light
export const dark: Palette = {
  bg: '#0B1220',
  surface: '#111A2B',
  text: '#E6EDF6',
  body: '#C3CDDA',
  muted: '#98A4B5',
  border: '#22304A',
  chip: '#1A2539',
  accent: '#7EA6FF',
  accentHover: '#A3C0FF',
  accentBg: '#16233F',
  onAccent: '#0B1220',
  trace: '#7EA6FF',
  liveFg: '#86EFAC',
  liveBg: '#123224',
}

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())
const vars = (t: typeof light) => Object.entries(t).map(([k, v]) => `--${kebab(k)}:${v}`).join(';')

// Page CSS variables; they flip with the OS scheme before any JS runs (no flash).
export const tokensCss = `:root{${vars(light)};color-scheme:light dark}@media (prefers-color-scheme:dark){:root{${vars(dark)}}}`
