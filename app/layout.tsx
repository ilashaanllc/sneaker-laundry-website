import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Anton, Inter, Permanent_Marker } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappFab } from '@/components/whatsapp-fab'
import { site } from '@/lib/site'
import './globals.css'

const condensed = Anton({ weight: '400', subsets: ['latin'], variable: '--font-condensed', display: 'swap' })
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const hand = Permanent_Marker({ weight: '400', subsets: ['latin'], variable: '--font-hand', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.line} in Harare`,
    template: `%s | ${site.name}`,
  },
  description: `${site.claim} 20,000+ footwear cleaned. Sneaker cleaning, restoration and shoe care in Harare, Zimbabwe.`,
  keywords: ['sneaker cleaning Harare', 'shoe laundry Zimbabwe', 'sneaker restoration', 'Smart Zhet', 'shoe care Harare'],
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.claim,
    locale: 'en_ZW',
  },
  twitter: { card: 'summary_large_image', title: site.name, description: site.claim },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#121212',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: site.name,
  slogan: site.tagline,
  email: site.email,
  logo: `${site.url}/logo-full.png`,
  image: `${site.url}/logo-full.png`,
  telephone: `+${site.whatsappNumber}`,
  address: { '@type': 'PostalAddress', streetAddress: 'Harare CBD', addressLocality: 'Harare', addressCountry: 'ZW' },
  hasMap: site.mapsUrl,
  areaServed: 'Harare',
  sameAs: [site.instagramUrl],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${condensed.variable} ${body.variable} ${hand.variable} bg-background`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsappFab />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
