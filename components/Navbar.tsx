'use client'

import { useEffect, useState } from 'react'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Props = {
  onCartClick: () => void
}

const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact-us' },
]

export default function Navbar({ onCartClick }: Props) {
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const totalItems = useCartStore((state) => {
    const total = state.totalItems()
    return isNaN(total) ? 0 : total
  })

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
      {/* Top bar - Blurry, transparent, floating style */}
      <header className="fixed top-0 left-0 right-0 z-40">
        <nav
          aria-label="Main navigation"
          className="bg-[#0B132B]/30 backdrop-blur-md text-white px-6 lg:px-12 py-5 flex justify-between items-center border-b border-white/10 transition-all"
        >
          
          {/* Left: Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80 w-1/3">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative tracking-wide hover:text-white transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Center: Logo */}
          <Link
            href="/"
            aria-label="Northern Fishers — Home"
            className="absolute left-1/2 -translate-x-1/2 font-sans font-black text-xl tracking-[0.15em] uppercase hover:text-white/80 transition-colors"
          >
            Northern Fishers
          </Link>

          {/* Right side: cart + mobile menu toggle */}
          <div className="flex items-center justify-end gap-2 w-1/3 ml-auto">
            <button
              onClick={handleCartClick}
              className="relative p-2 rounded-full hover:bg-white/10 transition-colors duration-200"
              aria-label={`Open shopping cart${mounted ? `, ${totalItems} ${totalItems === 1 ? 'item' : 'items'}` : ''}`}
            >
              <ShoppingCart className="w-5 h-5" aria-hidden="true" />
              {mounted && totalItems > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 bg-orange-500 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-[pop_0.3s_ease-out]"
                >
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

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
        <div className="flex justify-between items-center px-5 py-5 border-b border-sky-900/40">
          <span className="font-sans font-black text-lg tracking-[0.15em] uppercase text-white">
            Northern Fishers
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            className="p-2 rounded-full hover:bg-sky-900/50 transition-colors text-white"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Takeover links */}
        <nav className="flex-1 flex flex-col px-6 pt-8 gap-2" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, i) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                style={{ transitionDelay: menuOpen ? `${i * 60 + 100}ms` : '0ms' }}
                className={`font-sans font-medium text-4xl text-white/90 hover:text-orange-400 transition-all duration-500 py-2 ${
                  menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Takeover footer: cart CTA */}
        <div className="p-6 border-t border-sky-900/40">
          <button
            onClick={handleCartClick}
            className="w-full flex items-center justify-between bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-4 rounded-lg transition-colors duration-300 ring-1 ring-orange-300/20"
          >
            <span className="flex items-center gap-3">
              <ShoppingCart className="w-5 h-5" aria-hidden="true" />
              View Cart
            </span>
            <span
              aria-hidden="true"
              className="text-sm bg-white/20 rounded-full px-3 py-0.5"
            >
              {mounted ? totalItems : 0}
            </span>
          </button>
        </div>
      </div>
    </>
  )
}