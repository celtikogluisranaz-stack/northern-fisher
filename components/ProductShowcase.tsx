'use client'

import { useState } from 'react'
import AddToCartButton from '@/components/AddToCartButton'
import Image from 'next/image'

type Product = {
  id: string
  name: string
  price: number
  imageUrl: string
  description: string | null
}

export default function ProductShowcase({ product }: { product: Product | null }) {
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="text-center py-20 text-[#2a2a2a]/60 font-light bg-[#cbcbcc]">
        No product available.
      </div>
    )
  }

  return (
    <section
      id="product"
      className="py-24 px-6 bg-[#cbcbcc] text-[#1a1a1a]"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 lg:gap-28 items-center">

        {/* Product Image */}
        <div className="relative aspect-4/5 w-full overflow-hidden bg-[#1a1a1a]/5 group">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center max-w-md mx-auto w-full">

          {/* Title and Price */}
          <div className="text-center mb-8">
            <h2 className="text-4xl lg:text-5xl font-sans font-semibold tracking-tight text-[#1a1a1a] mb-4 leading-tight">
              {product.name}
            </h2>

            <div className="flex items-baseline justify-center gap-1">
              <span className="text-3xl font-sans font-light text-[#1a1a1a]">
                ${(product.price / 100).toFixed(2)}
              </span>

              <span className="text-sm font-medium text-[#1a1a1a]/50 uppercase tracking-widest ml-1">
                CAD
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-12 h-px bg-[#1a1a1a]/20 mx-auto mb-8" />

          {/* Description */}
          <p className="text-center text-[#1a1a1a]/70 font-light text-sm leading-relaxed mb-10">
            {product.description}
          </p>

          {/* Quantity Selector */}
          <div className="mb-8">
            <p className="text-center text-xs text-[#1a1a1a]/50 tracking-[0.2em] uppercase mb-4 font-medium">
              Quantity
            </p>

            <div className="flex items-center justify-center">
              <div className="flex items-center justify-between w-33 px-4 py-2 border border-[#1a1a1a]/20 rounded-full bg-black/5">

                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="text-[#1a1a1a]/50 hover:text-[#1a1a1a] disabled:opacity-30 transition-colors text-xl"
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span className="text-sm font-medium tabular-nums">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="text-[#1a1a1a]/50 hover:text-[#1a1a1a] transition-colors text-xl"
                  aria-label="Increase quantity"
                >
                  +
                </button>

              </div>
            </div>
          </div>

          {/* Centered Add to Cart Button */}
          <div className="flex justify-center mt-4">
            <AddToCartButton
               id={product.id}
               name={product.name}
               price={product.price}
               imageUrl={product.imageUrl}
               quantity={quantity}
               onAdded={() => setQuantity(1)}
/>
          </div>

        </div>
      </div>
    </section>
  )
}