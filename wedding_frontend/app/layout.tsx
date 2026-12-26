// app/layout.tsx – Root layout with SEO metadata & optimized fonts
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider } from './context/AuthContext';
import FloatingAssistant from './components/FloatingAssistant';
import { siteConfig } from '@/lib/constants';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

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
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  openGraph: {
    type: 'website',
    locale: 'hi_IN',
    siteName: 'UtsavMate',
    title: 'UtsavMate – Wedding Services in Ara, Bhojpur',
    description: 'Book trusted local wedding vendors in Ara & Bhojpur, Bihar.',
    url: 'https://utsavmate.in',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'UtsavMate',
    image: 'https://utsavmate.in/logo.png',
    '@id': 'https://utsavmate.in',
    url: 'https://utsavmate.in',
    telephone: `+91${siteConfig.supportPhone}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ara',
      addressLocality: 'Ara',
      addressRegion: 'Bihar',
      postalCode: '802301',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 25.5604,
      longitude: 84.6603,
    },
    areaServed: [
      { '@type': 'City', name: 'Ara' },
      { '@type': 'City', name: 'Bhojpur' },
    ],
    sameAs: [
      'https://www.instagram.com/utsavmate',
      'https://www.facebook.com/share/1C5n36bdMR/',
    ],
    description:
      'Find and book the best wedding vendors in Ara & Bhojpur, Bihar. Marriage Halls, Catering, Decoration, Photography, and more.',
  };

  return (
    <html lang="hi" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body>
        <AuthProvider>
          {/* SEO Structured Data */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <Navbar />
          {children}
          <Footer />
          <Toaster position="top-center" />
          <FloatingAssistant />
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}
