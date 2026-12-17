import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Checkout Cancelled | Northern Fishers',
  description: 'Your checkout was cancelled. Your cart is still saved.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function CancelPage() {
  return (
    <main className="min-h-screen bg-[#cbcbcc] text-[#1a1a1a] font-sans flex flex-col items-center justify-center text-center px-6 py-24">
      
      <span className="inline-block px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a1a1a]/60 bg-black/5 rounded mb-6">
        Checkout
      </span>

      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#1a1a1a]">
        Checkout cancelled
      </h1>

      <p className="mt-4 text-[#1a1a1a]/60 font-light max-w-md">
        Your cart is still saved — no charge was made. You can pick up right where you left off whenever you&apos;re ready.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 transition-all text-white font-medium tracking-wide uppercase px-8 py-4 rounded-lg shadow-lg shadow-orange-500/20 hover:-translate-y-0.5 duration-300"
        >
          Back to Home
        </Link>
      </div>

    </main>
  )
}