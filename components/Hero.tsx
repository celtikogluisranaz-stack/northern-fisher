'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import Snowfall from '@/components/Snowfall'

export default function Hero() {
  const reduce = useReducedMotion()

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  }

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  }

  return (
    <section className="relative overflow-hidden bg-[#0B132B] text-white border-b border-sky-900/30">
      {/* ── Background image ─────────────────────────────── */}
      <div className="absolute inset-0">
        <img
          src="/hero-ice.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-55 scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#0B132B]/60 via-[#0B132B]/80 to-[#0B132B]" />
        <div className="absolute inset-0 bg-sky-900/20 mix-blend-multiply" />
      </div>

      {/* ── Drifting fog ─────────────────────────────────── */}
      <motion.div
        aria-hidden="true"
        className="absolute -inset-x-1/4 top-1/4 h-105 bg-sky-200/5 blur-3xl rounded-full pointer-events-none"
        animate={reduce ? {} : { x: ['-8%', '8%', '-8%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ── Snowfall ─────────────────────────────────────── */}
      <Snowfall />

      {/* ── Vignette ─────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 45%, rgba(7,14,34,0.55) 100%)',
        }}
      />

      {/* ── Content ──────────────────────────────────────── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-3xl mx-auto py-28 sm:py-36 px-6 text-center"
      >
        <motion.h1
          variants={item}
          className="text-4xl sm:text-6xl font-serif font-medium tracking-tight text-white leading-tight drop-shadow-[0_2px_20px_rgba(0,0,0,0.4)]"
        >
          Northern Fishers
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 text-lg md:text-xl text-sky-100/80 font-light max-w-xl mx-auto leading-relaxed tracking-wide"
        >
          The tip-up rod that sets the hook while you warm your hands.
        </motion.p>

        <motion.p
          variants={item}
          className="mt-3 text-sm text-sky-300/60 tracking-wide"
        >
          Hardwater-tuned · Fits any standard tip-up base
        </motion.p>

        <motion.div variants={item}>
          <a
            href="#product"
            className="group inline-flex items-center gap-2 mt-8 bg-orange-500 hover:bg-orange-600 text-white font-medium px-8 py-3.5 rounded-lg ring-1 ring-orange-300/20 shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5"
          >
            Shop the Rod
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </motion.div>
      </motion.div>

      {/* ── Soft bottom fade into next section ───────────── */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-[#0B132B] to-transparent pointer-events-none" />
    </section>
  )
}