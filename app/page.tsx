import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import Carousel from '@/components/Carousel'
import ProductShowcase from '@/components/ProductShowcase'
import prisma from '@/lib/prisma'

export const metadata: Metadata = {
  title: 'Northern Fishers | Ice Fishing Tip-Up Flags Built in Canada',
  description:
    'Freeze-proof ice fishing tip-up flags designed in Canada. Sensitive strike detection, easy one-handed operation, and compact storage. Built for the harshest hardwater conditions.',
  keywords: [
    'ice fishing tip-up flags',
    'tip-up flag',
    'ice fishing gear',
    'hardwater fishing',
    'Canadian ice fishing',
    'tip-up rod',
    'ice fishing accessories',
    'Northern Fishers',
  ],
  alternates: {
    canonical: 'https://northernfisher.com',
  },
  openGraph: {
    title: 'Northern Fishers | Ice Fishing Tip-Up Flags Built in Canada',
    description:
      'Freeze-proof ice fishing tip-up flags designed in Canada. Sensitive strike detection, easy one-handed operation, and compact storage.',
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
      'Freeze-proof ice fishing tip-up flags designed in Canada. Built for the harshest hardwater conditions.',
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

export default async function Home() {
  const [carouselImages, product] = await Promise.all([
    prisma.carouselImage.findMany({
      orderBy: { order: 'asc' },
    }),

    prisma.product.findFirst({
      where: { active: true },
    }),
  ])

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-orange-500 selection:text-white">
      {/* Product Structured Data for Google Rich Results */}
      {product && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: product.name,
              description: product.description ?? undefined,
              image: product.imageUrl,
              sku: product.id,
              brand: {
                '@type': 'Brand',
                name: 'Northern Fishers',
              },
              offers: {
                '@type': 'Offer',
                price: (product.price / 100).toFixed(2),
                priceCurrency: 'CAD',
                availability: 'https://schema.org/InStock',
                url: 'https://northernfisher.com/#product',
              },
            }),
          }}
        />
      )}

      <Hero />
      <Carousel images={carouselImages} />
      <ProductShowcase product={product} />
    </main>
  )
}