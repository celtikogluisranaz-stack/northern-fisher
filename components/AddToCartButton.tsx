
'use client'

import { useCartStore } from '@/store/cartStore'

type Props = {
  id: string
  name: string
  price: number
  imageUrl: string
  quantity: number
}

export default function AddToCartButton({
  id,
  name,
  price,
  imageUrl,
  quantity,
}: Props) {
  const addItem = useCartStore((state) => state.addItem)

  return (
    <button
      type="button"
      onClick={() =>
        addItem({
          id,
          name,
          price,
          imageUrl,
          quantity,
        })
      }
      className="w-49 h-12 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium transition-colors"
    >
      Add to Bag
    </button>
  )
}
