'use client'
import { ThemeProvider, useSystemThemeMode } from '@openuidev/react-components/theme'
import { darkTheme, lightTheme } from '../openui/theme'

export function Providers({ children }: { children: React.ReactNode }) {
  const mode = useSystemThemeMode() // follows prefers-color-scheme, no toggle
  return (
    <ThemeProvider mode={mode} lightTheme={lightTheme} darkTheme={darkTheme}>
      {children}
    </ThemeProvider>
  )
}
