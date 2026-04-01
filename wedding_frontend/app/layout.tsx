// app/layout.tsx – Root layout with SEO metadata
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import { Analytics } from "@vercel/analytics/next"
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://utsavmate.in'),
  title: {
    default: 'UtsavMate – Wedding Services in Ara, Bhojpur',
    template: '%s | UtsavMate',
  },
  description:
    'Find the best wedding vendors in Ara and Bhojpur – Marriage Halls, Catering, Decoration, Photography, Band/DJ, Makeup Artists and more. Book local wedding services easily.',
  keywords: [
    'wedding services Ara',
    'shaadi Bhojpur',
    'marriage hall Ara',
    'wedding photographer Bhojpur',
    'catering Ara Bihar',
    'wedding decoration Ara',
    'UtsavMate',
  ],
  authors: [{ name: 'UtsavMate' }],
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'YOUR_GOOGLE_VERIFICATION_CODE',
  },
  openGraph: {
    type: 'website',
    locale: 'hi_IN',
    siteName: 'UtsavMate',
    title: 'UtsavMate – Wedding Services in Ara, Bhojpur',
    description: 'Book trusted local wedding vendors in Ara & Bhojpur, Bihar.',
    url: 'https://utsavmate.in',
  },
};

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider } from './context/AuthContext';
import GlobalWhatsApp from './components/GlobalWhatsApp';
import { siteConfig } from '@/lib/constants';
import SEOProvider from './components/SEOProvider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'UtsavMate',
    image: 'https://utsavmate.in/logo.png', // Main optimized logo URL
    '@id': 'https://utsavmate.in',
    url: 'https://utsavmate.in',
    telephone: `+91${siteConfig.supportPhone}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ara',
      addressLocality: 'Ara',
      addressRegion: 'Bihar',
      postalCode: '802301',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 25.5604,
      longitude: 84.6603
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Ara'
      },
      {
        '@type': 'City',
        name: 'Bhojpur'
      }
    ],
    sameAs: [
      'https://www.instagram.com/utsavmate',
      'https://www.facebook.com/share/1C5n36bdMR/'
    ],
    description: 'Find and book the best wedding vendors in Ara & Bhojpur, Bihar. Marriage Halls, Catering, Decoration, Photography, and more.'
  };

  return (
    <html lang="hi" suppressHydrationWarning>
      <body>
        <AuthProvider>
          <SEOProvider>
            {/* SEO Structured Data */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Navbar />
            {children}
            <Footer />
            <Toaster position="top-center" />

            {/* Sticky WhatsApp CTA for Mobile */}
            <GlobalWhatsApp />
          </SEOProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}
