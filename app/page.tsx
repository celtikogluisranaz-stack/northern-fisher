
import Hero from '@/components/Hero'
import Carousel from '@/components/Carousel'
import ProductShowcase from '@/components/ProductShowcase'
import prisma from '@/lib/prisma'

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
      <Hero />
      <Carousel images={carouselImages} />
      <ProductShowcase product={product} />
    </main>
  )
}
