// app/layout.tsx – Root layout with SEO metadata
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata: Metadata = {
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
  openGraph: {
    type: 'website',
    locale: 'hi_IN',
    siteName: 'UtsavMate',
    title: 'UtsavMate – Wedding Services in Ara, Bhojpur',
    description: 'Book trusted local wedding vendors in Ara & Bhojpur, Bihar.',
  },
};

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider } from './context/AuthContext';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body>
        <AuthProvider>
          <Navbar />
          {children}
          <Footer />
          <Toaster position="top-center" />
        </AuthProvider>
      </body>
    </html>
  );
}
