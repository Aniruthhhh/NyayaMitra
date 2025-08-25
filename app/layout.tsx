import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'NyayaMitra - AI-Powered Judicial Case Backlog Resolution System',
  description: 'Streamlining India\'s judicial backlog crisis through intelligent case categorization, automated document processing, and AI-facilitated alternative dispute resolution.',
  keywords: 'judicial system, case management, AI, legal technology, court automation, India judiciary',
  authors: [{ name: 'NyayaMitra Team' }],
  creator: 'NyayaMitra',
  publisher: 'NyayaMitra',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://nyayamitra.gov.in'),
  openGraph: {
    title: 'NyayaMitra - AI-Powered Judicial Case Backlog Resolution System',
    description: 'Streamlining India\'s judicial backlog crisis through intelligent case categorization and AI-facilitated dispute resolution.',
    url: 'https://nyayamitra.gov.in',
    siteName: 'NyayaMitra',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'NyayaMitra - Judicial Case Management System',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NyayaMitra - AI-Powered Judicial Case Backlog Resolution System',
    description: 'Streamlining India\'s judicial backlog crisis through intelligent case categorization and AI-facilitated dispute resolution.',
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1e3a8a" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className={`${inter.className} h-full bg-gray-50`}>
        <div id="root" className="h-full">
          {children}
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#22c55e',
                secondary: '#fff',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </body>
    </html>
  )
}



