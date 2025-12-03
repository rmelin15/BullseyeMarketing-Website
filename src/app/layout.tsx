import type { Metadata } from 'next'
import { Montserrat, Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://bullseyemarketing.com'),
  title: {
    default: 'Bullseye Marketing | 30 Years of Visual Excellence',
    template: '%s | Bullseye Marketing',
  },
  description: 'North America\'s premier graphics and print management company. From parking garages to stadiums, we build the visual infrastructure of the world\'s biggest brands.',
  keywords: ['graphics', 'print management', 'signage', 'stadium graphics', 'corporate signage', 'wayfinding', 'vehicle wraps', 'large format printing'],
  authors: [{ name: 'Bullseye Marketing' }],
  creator: 'Bullseye Marketing',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bullseyemarketing.com',
    siteName: 'Bullseye Marketing',
    title: 'Bullseye Marketing | 30 Years of Visual Excellence',
    description: 'North America\'s premier graphics and print management company.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Bullseye Marketing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bullseye Marketing | 30 Years of Visual Excellence',
    description: 'North America\'s premier graphics and print management company.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="font-inter bg-jet text-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

