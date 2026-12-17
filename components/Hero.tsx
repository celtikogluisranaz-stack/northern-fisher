'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Snowflake, Fingerprint, Settings2, PackageOpen, ArrowRight } from 'lucide-react'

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

  // Icons representing the features
  const features = [
    { icon: Snowflake, label: 'Freeze-Proof' },
    { icon: Fingerprint, label: 'Sensitive Design' },
    { icon: Settings2, label: 'Easy to Operate' },
    { icon: PackageOpen, label: 'Easy to Store' },
  ]

  return (
    <section
      aria-label="Hero"
      className="relative min-h-[90vh] lg:min-h-screen flex items-center overflow-hidden text-white"
    >
      
      {/* ── Full-Screen Background Image ─────────────────── */}
      <div className="absolute inset-0 z-0">
        <img
          src="/tipupflag.jpg"
          alt="Northern Fishers tip-up flag set on a frozen lake"
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay to ensure text remains readable over the image */}
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Horizontal gradient transition into the Carousel */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-[#11161F] z-10 pointer-events-none" />
      </div>

      {/* ── Main Content Container ───────────────────────── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Text & CTA */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-xl"
          >
            <motion.h1
              variants={item}
              className="text-5xl sm:text-6xl md:text-7xl font-sans font-medium tracking-tight leading-[1.1] mb-4"
            >
              Smart Flags for <br />
              <span className="font-semibold">Ice Fishing</span>
            </motion.h1>

            {/* Feature Icons */}
            <motion.div variants={item} className="flex flex-wrap gap-3 mb-8">
              {features.map((feature, i) => (
                <div 
                  key={i} 
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium text-white/90"
                >
                  <feature.icon className="w-4 h-4" aria-hidden="true" />
                  <span>{feature.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.p
              variants={item}
              className="text-lg md:text-xl text-white/80 font-light max-w-md leading-relaxed mb-10"
            >
              The tip-up flag that sets the hook while you warm your hands. Built for the harshest hardwater conditions.
            </motion.p>

            {/* Action Area */}
            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 max-w-md">
              <Link
                href="/#product"
                className="group inline-flex items-center justify-center gap-2 bg-[#1C2A31] hover:bg-[#111A1F] text-white font-medium px-8 py-4 rounded-full shadow-xl transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto"
              >
                Buy Now
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}