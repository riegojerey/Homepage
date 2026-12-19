import type { Metadata } from 'next'
import { Instrument_Sans, Instrument_Serif } from 'next/font/google'
import { Providers } from '../site/Providers'
import { openuiThemeCss } from '../openui/theme'
import { tokensCss } from '../tokens'
import './openui-components.css'
import './globals.css'

// next/font downloads these at build time and self-hosts them: no runtime font requests.
const sans = Instrument_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap', adjustFontFallback: false })
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-serif', display: 'swap', adjustFontFallback: false })

export const metadata: Metadata = {
  title: 'Riego Jeremy Terte, Electronics Engineer',
  description: 'R&D Director at Exoid Robotics and founder of Digitap Systems. Circuits, firmware, Android apps and servers.',
  icons: { icon: '/Homepage/favicon.ico' },
  // TODO(og-image): add public/og.png (1200x630) and openGraph.images once it exists.
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: tokensCss + openuiThemeCss }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
