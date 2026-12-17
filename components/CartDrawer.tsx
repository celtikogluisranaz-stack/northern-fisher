'use client'

import { useState, useEffect } from 'react'
import { X, Minus, Plus, Trash2 } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

type Props = {
  isOpen: boolean
  onClose: () => void
}

export default function CartDrawer({ isOpen, onClose }: Props) {
  const items = useCartStore((state) => state.items)
  const removeItem = useCartStore((state) => state.removeItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const totalPrice = useCartStore((state) => state.totalPrice)

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Lock body scroll while cart is open (mobile UX)
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleCheckout = async () => {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items }),
    })

    const data = await res.json()

    if (data.url) {
      window.location.href = data.url
    }
  }

  return (
    <>
      {/* Dark overlay */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-in panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-[#cbcbcc] text-[#1a1a1a] z-50 shadow-2xl border-l border-[#1a1a1a]/10 transition-transform duration-300 ease-out flex flex-col ${
          isOpen
            ? 'translate-x-0 pointer-events-auto'
            : 'translate-x-full pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-[#1a1a1a]/10">
          <h2
            id="cart-title"
            className="text-xl font-sans font-semibold tracking-tight"
          >
            Your Cart
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="p-2 -mr-2 hover:bg-black/5 rounded-full transition-colors text-[#1a1a1a]/60 hover:text-[#1a1a1a]"
            aria-label="Close cart"
            aria-expanded={isOpen}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 p-6 space-y-6 overflow-y-auto" aria-live="polite">
          {mounted && items.length === 0 && (
            <p className="text-[#1a1a1a]/50 text-center mt-10 font-light">
              Your cart is empty.
            </p>
          )}

          {mounted &&
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 items-center border-b border-[#1a1a1a]/10 pb-6 last:border-0"
              >
                {/* Product Image */}
                <div className="w-20 h-24 bg-black/5 shrink-0 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={`${item.name} — Northern Fishers`}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <p className="font-medium font-sans text-sm line-clamp-2">
                    {item.name}
                  </p>

                  <p className="text-sm text-[#1a1a1a]/60 mt-1">
                    ${(item.price / 100).toFixed(2)}
                  </p>

                  {/* Quantity Controls */}
                  <div
                    className="flex items-center gap-3 mt-3"
                    role="group"
                    aria-label={`Quantity for ${item.name}`}
                  >
                    <div className="flex items-center border border-[#1a1a1a]/20 rounded-full bg-black/5">

                      {/* Decrease quantity */}
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="p-1.5 hover:text-orange-600 transition-colors text-[#1a1a1a]/50"
                        aria-label={`Decrease ${item.name} quantity, currently ${item.quantity}`}
                      >
                        <Minus className="w-3 h-3" aria-hidden="true" />
                      </button>

                      <span
                        aria-live="polite"
                        aria-atomic="true"
                        className="text-sm font-medium w-6 text-center"
                      >
                        {item.quantity}
                      </span>

                      {/* Increase quantity */}
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-1.5 hover:text-orange-600 transition-colors text-[#1a1a1a]/50"
                        aria-label={`Increase ${item.name} quantity, currently ${item.quantity}`}
                      >
                        <Plus className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-[#1a1a1a]/40 hover:text-red-600 transition-colors"
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
        </div>

        {/* Footer / Checkout */}
        {mounted && items.length > 0 && (
          <div className="p-6 border-t border-[#1a1a1a]/10 bg-[#cbcbcc]">
            <div className="flex justify-between font-sans font-semibold text-lg mb-6">
              <span>Subtotal</span>
              <span aria-live="polite">
                ${(totalPrice() / 100).toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-4 rounded-lg transition-colors duration-300 shadow-lg shadow-orange-500/20"
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  )
}