// app/layout.tsx – Root layout with SEO metadata
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Functionwale – Wedding Services in Ara, Bhojpur',
    template: '%s | Functionwale',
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
    'Functionwale',
  ],
  authors: [{ name: 'Functionwale' }],
  openGraph: {
    type: 'website',
    locale: 'hi_IN',
    siteName: 'Functionwale',
    title: 'Functionwale – Wedding Services in Ara, Bhojpur',
    description: 'Book trusted local wedding vendors in Ara & Bhojpur, Bihar.',
  },
};

import Navbar from './components/Navbar';
import { AuthProvider } from './context/AuthContext';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body>
        <AuthProvider>
          <Navbar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
