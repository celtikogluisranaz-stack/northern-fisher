import type { Metadata } from 'next'
import Link from 'next/link'
import { Snowflake, Fingerprint, Settings2, PackageOpen } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us | Northern Fishers — Built in Canada for Hardwater Anglers',
  description:
    'Northern Fishers designs freeze-proof ice fishing tip-up flags in Canada. Learn about our principles and the story behind our hardwater gear.',
  keywords: [
    'about Northern Fishers',
    'Canadian ice fishing brand',
    'ice fishing tip-up flags',
    'hardwater fishing gear',
    'made in Canada ice fishing',
  ],
  alternates: {
    canonical: 'https://northernfisher.com/about',
  },
  openGraph: {
    title: 'About Us | Northern Fishers',
    description:
      'Freeze-proof ice fishing tip-up flags designed in Canada. Built for the harshest hardwater conditions.',
    url: 'https://northernfisher.com/about',
    siteName: 'Northern Fishers',
    locale: 'en_CA',
    type: 'website',
    images: [
      {
        url: 'https://northernfisher.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Northern Fishers ice fishing tip-up flag on frozen lake',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | Northern Fishers',
    description:
      'Freeze-proof ice fishing tip-up flags designed in Canada.',
    images: ['https://northernfisher.com/og-image.jpg'],
  },
}

const PRINCIPLES = [
  {
    icon: Snowflake,
    title: 'Freeze-Proof',
    description:
      'Built for the harshest hardwater conditions. Our mechanisms keep working when the temperature drops and others freeze up.',
  },
  {
    icon: Fingerprint,
    title: 'Sensitive Design',
    description:
      'Tuned to set the hook on the lightest strike while you warm your hands. Precision without overcomplicating the gear.',
  },
  {
    icon: Settings2,
    title: 'Easy to Operate',
    description:
      'One-handed operation with gloves on. Simple, reliable mechanics that work the way you expect on the ice.',
  },
  {
    icon: PackageOpen,
    title: 'Easy to Store',
    description:
      'Compact, durable, and built to pack away cleanly between trips. Fits standard tip-up bases with no fuss.',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#cbcbcc] text-[#1a1a1a] font-sans">

      {/* ── Hero Banner Wrapper ── */}
      <div className="w-full px-3 pt-22 pb-8">
        <section className="relative w-full h-[55vh] min-h-[420px] max-h-[600px] overflow-hidden rounded-3xl bg-[#11161F] text-white">
          <div
            className="absolute inset-0 opacity-45 bg-cover bg-center"
            style={{ backgroundImage: "url('/tipupflag.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11161F] via-[#11161F]/70 to-[#11161F]/30" />

          <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-8 sm:pt-10">
            <span className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-white">
              Northern Fishers
            </span>
          </div>

          <div className="relative z-10 h-[calc(100%-88px)] flex items-center justify-center">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white">
              About Us
            </h1>
          </div>
        </section>
      </div>

      {/* ── Content Container ── */}
      <div className="max-w-4xl mx-auto px-6 lg:px-12 pb-20">

        {/* ── Principles Section ── */}
        <div className="mb-20">
          <span className="inline-block px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a1a1a]/60 bg-black/5 rounded mb-6">
            Principles
          </span>

          <p className="text-xl sm:text-2xl font-light leading-relaxed text-[#1a1a1a] max-w-2xl mb-12">
            Northern Fishers is built on a simple idea:{' '}
            <span className="font-medium">
              ice fishing gear should work when it matters most.
            </span>{' '}
            We focus on how real days on the ice unfold.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PRINCIPLES.map((principle) => {
              const Icon = principle.icon
              return (
                <div
                  key={principle.title}
                  className="bg-white/50 border border-[#1a1a1a]/10 rounded-xl p-6 flex flex-col justify-between min-h-[180px]"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] text-[#cbcbcc] flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1a1a1a] mb-2">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-[#1a1a1a]/60 font-light leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Our Story Section ── */}
        <div className="mb-20">
          <span className="inline-block px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a1a1a]/60 bg-black/5 rounded mb-6">
            Our Story
          </span>

          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1a1a1a] mb-6 leading-tight">
            People building clarity into your hardwater days
          </h2>

          <div className="space-y-5 text-[#1a1a1a]/70 font-light leading-relaxed text-sm sm:text-base">
            <p>
              Northern Fishers was born on the frozen lakes of Ontario. Frustrated by unreliable tip-ups that froze solid or missed strikes in the cold, we set out to engineer a better solution for the serious ice angler.
            </p>
            <p>
              Every product is proudly designed and tested in Canada, built to withstand the harshest hardwater conditions the north has to offer. We believe that ice fishing shouldn&apos;t require you to sacrifice warmth for performance—our flags are designed to set the hook flawlessly while you keep your hands warm.
            </p>
            <p>
              We are a small, independent operation. When you buy from us, you are supporting a Canadian business that actually fishes the water it builds for.
            </p>
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div className="border-t border-[#1a1a1a]/10 pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-medium text-[#1a1a1a] mb-1">Ready for the ice?</h3>
            <p className="text-sm text-[#1a1a1a]/60 font-light">
              Check out our flagship tip-up flag, built for Canadian winters.
            </p>
          </div>
          <Link
            href="/#product"
            className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 transition-all text-white font-medium tracking-wide uppercase px-8 py-4 rounded-lg shadow-lg shadow-orange-500/20 hover:-translate-y-0.5 duration-300"
          >
            Shop the Flag
          </Link>
        </div>

      </div>
    </main>
  )
}