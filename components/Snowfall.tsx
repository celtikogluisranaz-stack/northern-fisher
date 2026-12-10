'use client'

import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'

type Flake = {
  id: number
  left: number
  size: number
  duration: number
  delay: number
  opacity: number
  drift: number
}

export default function Snowfall({ count = 60 }: { count?: number }) {
  const reduce = useReducedMotion()

  const flakes = useMemo<Flake[]>(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 1.5 + Math.random() * 3,
      duration: 8 + Math.random() * 10,
      delay: Math.random() * -18,
      opacity: 0.35 + Math.random() * 0.5,
      drift: (Math.random() - 0.5) * 60,
    }))
  }, [count])

  if (reduce) return null

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snow-flake absolute rounded-full bg-white will-change-transform"
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            filter: 'blur(0.4px)',
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            // CSS variable drives horizontal drift per flake
            ['--drift' as any]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  )
}