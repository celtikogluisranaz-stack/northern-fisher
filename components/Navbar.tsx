'use client'

import { useEffect, useState } from 'react'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

type Props = {
  onCartClick: () => void
}

const NAV_LINKS = [
  { label: 'Shop', href: '#product' },
  { label: 'Gear', href: '#product' },
  { label: 'About', href: '#' },
  { label: 'Contact', href: '#' },
]

export default function Navbar({ onCartClick }: Props) {
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const totalItems = useCartStore((state) => state.totalItems())

  useEffect(() => {
    setMounted(true)
  }, [])

  // Lock body scroll while the mobile takeover is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Close the takeover if the viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => {
      if (mq.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const handleCartClick = () => {
    setMenuOpen(false)
    onCartClick()
  }

  return (
    <>
      {/* Top bar */}
      <nav className="sticky top-0 z-40 bg-[#0B132B]/90 backdrop-blur-md text-white px-5 sm:px-6 py-4 flex justify-between items-center border-b border-sky-900/30">
        <a
          href="#"
          className="font-serif font-medium text-lg tracking-tight hover:text-sky-200 transition-colors"
        >
          Northern Fishers
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-sky-100/70">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative tracking-wide hover:text-white transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-orange-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side: cart + mobile menu toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCartClick}
            className="relative p-2 rounded-full hover:bg-sky-900/50 transition-colors duration-200"
            aria-label={`Shopping cart${mounted ? `, ${totalItems} items` : ''}`}
          >
            <ShoppingCart className="w-6 h-6" />
            {mounted && totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-[pop_0.3s_ease-out]">
                {totalItems}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden p-2 rounded-full hover:bg-sky-900/50 transition-colors"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen takeover */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        className={`md:hidden fixed inset-0 z-50 bg-[#0B132B] flex flex-col transition-all duration-300 ease-out ${
          menuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        {/* Takeover header */}
        <div className="flex justify-between items-center px-5 py-4 border-b border-sky-900/40">
          <span className="font-serif font-medium text-lg tracking-tight text-white">
            Northern Fishers
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            className="p-2 rounded-full hover:bg-sky-900/50 transition-colors text-white"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Takeover links */}
        <nav className="flex-1 flex flex-col px-6 pt-8 gap-2">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: menuOpen ? `${i * 60 + 100}ms` : '0ms' }}
              className={`font-serif text-4xl text-white/90 hover:text-orange-400 transition-all duration-500 py-2 ${
                menuOpen
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-3'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Takeover footer: cart CTA */}
        <div className="p-6 border-t border-sky-900/40">
          <button
            onClick={handleCartClick}
            className="w-full flex items-center justify-between bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-4 rounded-lg transition-colors duration-300 ring-1 ring-orange-300/20"
          >
            <span className="flex items-center gap-3">
              <ShoppingCart className="w-5 h-5" />
              View Cart
            </span>
            <span className="text-sm bg-white/20 rounded-full px-3 py-0.5">
              {mounted ? totalItems : 0}
            </span>
          </button>
        </div>
      </div>
    </>
  )
}