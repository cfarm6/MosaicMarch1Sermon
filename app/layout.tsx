import type { Metadata } from 'next'
import { ClientProvider } from './client-provider'
import './globals.css'

export const metadata: Metadata = {
  title: 'MDX Slideshow',
  description: 'Presentation slideshow with MDX and BibTeX citations',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ClientProvider>{children}</ClientProvider>
      </body>
    </html>
  )
}

