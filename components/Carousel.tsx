'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

type CarouselImage = {
  id: string
  imageUrl: string
  altText: string | null
}

export default function Carousel({ images }: { images: CarouselImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (images.length === 0) return null

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % images.length)
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length)

  // Get the upcoming images (excluding the active one)
  const upcomingImages = images.filter((_, i) => i !== activeIndex)

  return (
    // Added -mt-[1px] to overlap slightly and prevent sub-pixel gaps
    <section className="relative h-[650px] sm:h-[800px] bg-[#11161F] overflow-hidden flex flex-col justify-end border-b border-white/5 -mt-[1px]">
      
      {/* Full-Screen Background Image (Only shows the active image) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={images[activeIndex].id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={images[activeIndex].imageUrl}
            alt={images[activeIndex].altText ?? 'Featured Background'}
            fill
            priority
            className="object-cover"
          />
          {/* Overlays to ensure text and UI are readable */}
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-linear-to-t from-[#11161F] via-[#11161F]/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* NEW: Horizontal gradient transition from the Hero above */}
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#11161F] to-transparent z-0 pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-10 w-full h-full flex flex-col justify-end pb-8 sm:pb-12">
        
        {/* Text Info for Active Image */}
        <div className="absolute top-1/2 left-6 sm:left-24 -translate-y-1/2 max-w-md hidden md:block">
          <motion.p 
            key={`text-${activeIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xs text-white/70 tracking-[0.2em] uppercase mb-3 font-bold"
          >
            Featured View
          </motion.p>
          <motion.h2
            key={`title-${activeIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-4xl sm:text-6xl font-sans font-black text-white uppercase leading-tight drop-shadow-lg"
          >
            {images[activeIndex].altText ?? 'Northern Fishers'}
          </motion.h2>
        </div>

        {/* Deck of Cards (Bottom Right) */}
        <div className="w-full flex justify-end px-6 sm:px-12 md:px-24 mb-12">
          <div className="relative w-[160px] sm:w-[200px] md:w-[240px] h-[220px] sm:h-[280px]">
            {upcomingImages.map((img, i) => {
              const originalIndex = images.findIndex(image => image.id === img.id)
              
              return (
                <motion.div
                  key={img.id}
                  onClick={() => setActiveIndex(originalIndex)}
                  // Stagger the cards using absolute positioning and rotation
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: 1 - i * 0.15, 
                    y: i * -15, 
                    x: i * 10, 
                    rotate: i * 3, 
                    scale: 1 - i * 0.05 
                  }}
                  whileHover={{ 
                    y: i * -25, 
                    scale: 1 - i * 0.05 + 0.02,
                    zIndex: 30 
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  style={{ zIndex: 10 - i }}
                  className="absolute inset-0 rounded-xl overflow-hidden cursor-pointer shadow-2xl border border-white/20 group origin-bottom-right"
                >
                  <Image
                    src={img.imageUrl}
                    alt={img.altText ?? 'Gallery Image'}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  
                  {/* Show text only on the top card (i === 0) */}
                  {i === 0 && (
                    <>
                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-[10px] text-white/70 tracking-[0.2em] uppercase mb-1 font-bold">
                          Up Next
                        </p>
                        <h3 className="text-base sm:text-lg font-sans font-black text-white uppercase leading-tight line-clamp-2">
                          {img.altText ?? 'View'}
                        </h3>
                      </div>
                    </>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Controls (Full Width) */}
        <div className="w-full px-6 sm:px-12 md:px-24 flex items-center justify-between border-t border-white/10 pt-6">
          <div className="flex gap-4">
            <button
              onClick={handlePrev}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white hover:text-[#11161F] transition-all duration-300 backdrop-blur-sm"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-white hover:text-[#11161F] transition-all duration-300 backdrop-blur-sm"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            {/* Progress Bar */}
            <div className="w-24 sm:w-32 h-0.5 bg-white/20 relative hidden sm:block">
              <motion.div
                className="absolute top-0 left-0 h-full bg-orange-500"
                initial={false}
                animate={{ width: `${((activeIndex + 1) / images.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <span className="text-white font-sans font-light text-2xl sm:text-3xl tracking-widest">
              0{activeIndex + 1}
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}