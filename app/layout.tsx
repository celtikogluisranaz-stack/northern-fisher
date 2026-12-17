import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

import Footer from '@/components/Footer'
import CartProvider from '@/components/CartProvider'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://northernfisher.com'),
  title: {
    default: 'Northern Fishers | Ice Fishing Tip-Up Flags Built in Canada',
    template: '%s | Northern Fishers',
  },
  description:
    'Freeze-proof ice fishing tip-up flags designed in Canada. Sensitive strike detection, easy one-handed operation, and compact storage.',
  keywords: [
    'ice fishing tip-up flags',
    'tip-up flag',
    'ice fishing gear',
    'hardwater fishing',
    'Canadian ice fishing',
    'Northern Fishers',
  ],
  openGraph: {
    title: 'Northern Fishers | Ice Fishing Tip-Up Flags Built in Canada',
    description:
      'Freeze-proof ice fishing tip-up flags designed in Canada. Built for the harshest hardwater conditions.',
    url: 'https://northernfisher.com',
    siteName: 'Northern Fishers',
    locale: 'en_CA',
    type: 'website',
    images: [
      {
        url: 'https://northernfisher.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Northern Fishers ice fishing tip-up flag on frozen lake',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Northern Fishers | Ice Fishing Tip-Up Flags Built in Canada',
    description:
      'Freeze-proof ice fishing tip-up flags designed in Canada.',
    images: ['https://northernfisher.com/og-image.jpg'],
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
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
          <CartProvider />

          <main className="flex-1">
            {children}
          </main>

          <Footer />

          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  );
}