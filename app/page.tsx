import Hero from '@/components/Hero'
import Carousel from '@/components/Carousel'
import ProductShowcase from '@/components/ProductShowcase'
import Footer from '@/components/Footer'
import CartProvider from '@/components/CartProvider'
import prisma from '@/lib/prisma'

export default async function Home() {
  const carouselImages = await prisma.carouselImage.findMany({
    orderBy: { order: 'asc' },
  })

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-orange-500 selection:text-white">
      <CartProvider />
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-12">
        <Carousel images={carouselImages} />
        <ProductShowcase />
      </div>
      <Footer />
    </main>
  )
}