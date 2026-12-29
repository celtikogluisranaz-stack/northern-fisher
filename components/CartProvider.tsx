'use client'

import { useCallback, useState } from 'react'
import Navbar from '@/components/Navbar'
import CartDrawer from '@/components/CartDrawer'

export default function CartProvider() {
  const [isCartOpen, setIsCartOpen] = useState(false)

  const handleOpenCart = useCallback(() => {
    setIsCartOpen(true)
  }, [])

  const handleCloseCart = useCallback(() => {
    setIsCartOpen(false)
  }, [])

  return (
    <>
      <Navbar onCartClick={handleOpenCart} />
      <CartDrawer isOpen={isCartOpen} onClose={handleCloseCart} />
    </>
  )
}