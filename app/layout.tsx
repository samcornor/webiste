import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SchemaMarkup from '@/components/SchemaMarkup';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://sarahmartinez.com'),
  title: 'Dr. Sarah Martinez - Licensed Clinical Psychologist | Therapy & Counseling',
  description:
    'Compassionate, evidence-based therapy for anxiety, depression, trauma, and relationship challenges. Book a session with Dr. Sarah Martinez, Licensed Clinical Psychologist.',
  keywords: [
    'therapy',
    'psychologist',
    'counseling',
    'mental health',
    'anxiety',
    'depression',
    'CBT',
    'couples therapy',
    'trauma therapy',
  ],
  authors: [{ name: 'Dr. Sarah Martinez' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sarahmartinez.com',
    siteName: 'Dr. Sarah Martinez Therapy',
    title: 'Dr. Sarah Martinez - Licensed Clinical Psychologist',
    description:
      'Compassionate, evidence-based therapy for anxiety, depression, trauma, and relationship challenges.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Dr. Sarah Martinez - Licensed Clinical Psychologist',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Sarah Martinez - Licensed Clinical Psychologist',
    description:
      'Compassionate, evidence-based therapy for anxiety, depression, and trauma.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <SchemaMarkup />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
