import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page Not Found | Northern Fishers',
  description: 'The page you are looking for does not exist.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#cbcbcc] text-[#1a1a1a] font-sans flex flex-col justify-center px-6 py-24">
      
      <div className="max-w-6xl mx-auto w-full">
        <div className="max-w-md mx-auto text-center">
          <span className="inline-block px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a1a1a]/60 bg-black/5 rounded mb-6">
            404
          </span>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#1a1a1a]">
            Page not found
          </h1>

          <p className="mt-4 text-[#1a1a1a]/60 font-light leading-relaxed">
            We couldn&apos;t find the page you&apos;re looking for. It may have moved or no longer exists.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 transition-all text-white font-medium tracking-wide uppercase px-8 py-4 rounded-lg shadow-lg shadow-orange-500/20 hover:-translate-y-0.5 duration-300 w-full sm:w-auto"
          >
            Back to Home
          </Link>
        </div>
      </div>

    </main>
  )
}