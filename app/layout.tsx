import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const siteUrl = 'https://narendarhometuitions.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Narendar Home Tuitions Alwal | Home Tutors in Alwal Secunderabad',
    template: '%s | Narendar Home Tuitions Alwal',
  },
  description:
    'Narendar Home Tuitions Alwal helps families enquire about one-to-one home tuition in Alwal, Secunderabad for school classes, core subjects and CBSE, ICSE or State Board learning needs.',
  keywords: [
    'home tuition Hyderabad',
    'home tutors Alwal',
    'home tuition Alwal',
    'private tutors Hyderabad',
    'CBSE tuition Hyderabad',
    'ICSE home tuition Hyderabad',
    'home tuition in Old Alwal',
    'one on one tutoring Alwal',
    'Narendar Home Tuitions Alwal',
    'home tutors in Lothkunta',
    'tutors near Kompally',
  ],
  authors: [{ name: 'Narendar Home Tuitions' }],
  creator: 'Narendar Home Tuitions',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Narendar Home Tuitions',
    title: 'Narendar Home Tuitions Alwal | Home Tutors in Alwal Secunderabad',
    description:
      'Expert home tutors for school students in Alwal and nearby North Secunderabad neighborhoods. Personalized learning with experienced tutors. Learn Today, Lead Tomorrow.',
    images: [
      {
        url: '/images/narendar-home-tuitions-alwal-logo.png',
        width: 1200,
        height: 1200,
        alt: 'Narendar Home Tuitions logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Narendar Home Tuitions Alwal | Home Tutors in Alwal Secunderabad',
    description:
      'Home tuition enquiries for school students in Alwal and nearby North Secunderabad neighborhoods.',
    images: ['/images/narendar-home-tuitions-alwal-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#053067',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}#business`,
  name: 'Narendar Home Tuitions',
  image: `${siteUrl}/images/narendar-home-tuitions-alwal-logo.png`,
  url: siteUrl,
  telephone: '+91-6304079622',
  slogan: 'Learn Today, Lead Tomorrow',
  description:
    'Home tuition enquiries for families in Alwal, Secunderabad, including nearby North Secunderabad neighborhoods.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'GF4V+VF, Alwal, Secunderabad',
    addressLocality: 'Secunderabad',
    addressRegion: 'Telangana',
    postalCode: '500010',
    addressCountry: 'IN',
  },
  areaServed: [
    'Alwal',
    'Old Alwal',
    'Lothkunta',
    'Venkatapuram',
    'Bolarum',
    'Suchitra',
    'Kompally',
    'Bowenpally',
    'Trimulgherry',
  ],
  priceRange: '₹₹',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '08:00',
    closes: '21:00',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
