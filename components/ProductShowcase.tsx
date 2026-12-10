import prisma from '@/lib/prisma'
import AddToCartButton from '@/components/AddToCartButton'
import Image from 'next/image'

export default async function ProductShowcase() {
  const product = await prisma.product.findFirst({
    where: { active: true },
  })

  if (!product) {
    return (
      <div className="text-center py-20 text-sky-200/60 font-light">
        No product available.
      </div>
    )
  }

  return (
    <section
      id="product"
      className="py-16 px-6 max-w-5xl mx-auto bg-[#0B132B] rounded-2xl border border-sky-900/40 shadow-xl animate-[fadeUp_0.8s_ease-out_both]"
    >
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Product Image */}
        <div className="relative overflow-hidden rounded-xl bg-slate-100/5 border border-sky-800/30 aspect-square flex items-center justify-center group">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-block px-3 py-1 rounded-md bg-sky-950 text-sky-400 border border-sky-800/50 text-xs font-medium tracking-wide uppercase mb-3">
              Featured Gear
            </span>
            <h2 className="text-3xl font-serif font-medium tracking-tight text-white">
              {product.name}
            </h2>
            <p className="mt-4 text-sky-100/70 font-light text-base leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-sky-900/40">
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-3xl font-serif font-medium text-white">
                ${(product.price / 100).toFixed(2)}
              </span>
              <span className="text-sm font-medium text-sky-400">CAD</span>
            </div>

            <p className="text-xs text-sky-300/40 mb-5 tracking-wide">
              Ships from Canada · Free returns
            </p>

            <AddToCartButton
              id={product.id}
              name={product.name}
              price={product.price}
              imageUrl={product.imageUrl}
            />
          </div>
        </div>
      </div>
    </section>
  )
}