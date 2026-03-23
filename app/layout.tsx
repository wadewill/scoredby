import type { Metadata } from 'next'
import { LangProvider } from '@/context/LangContext'
import Nav from '@/components/Nav'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Scoredby.com — AI Tool Reviews for Professionals',
  description: 'Honest AI tool reviews for Asia-Pacific professionals. Real tests, SGD & CNY pricing, bilingual verdicts.',
  openGraph: {
    title: 'Scoredby.com — AI Tool Reviews for Professionals',
    description: 'Honest AI tool reviews for Asia-Pacific professionals. Real tests, bilingual verdicts, SGD & CNY pricing.',
    url: 'https://scoredby.com',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Outfit:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="canonical" href="https://scoredby.com/" />
      </head>
      <body>
        <LangProvider>
          <Nav />
          {children}
        </LangProvider>
      </body>
    </html>
  )
}
