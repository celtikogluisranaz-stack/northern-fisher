'use client'

import { useCartStore } from '@/store/cartStore'

type Props = {
  id: string
  name: string
  price: number
  imageUrl: string
  quantity: number
  onAdded?: () => void
}

export default function AddToCartButton({
  id,
  name,
  price,
  imageUrl,
  quantity,
  onAdded,
}: Props) {
  const addItem = useCartStore((state) => state.addItem)

  return (
    <button
      type="button"
      onClick={() => {
        addItem({ id, name, price, imageUrl, quantity })
        onAdded?.()
      }}
      className="w-full bg-orange-500 hover:bg-orange-600 transition-all text-white font-medium tracking-wide uppercase px-8 py-4 rounded-lg shadow-lg shadow-orange-500/20 hover:-translate-y-0.5 duration-300"
    >
      Add to Bag
    </button>
  )
}