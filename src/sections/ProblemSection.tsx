import { motion } from 'framer-motion'
import { Flame, ShieldAlert, Trees, Wind } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PROBLEM_CHALLENGES } from '../data/presentationData'

interface ProblemSectionProps {
  isPaused: boolean
}

const ICONS = [Wind, Flame, Trees, ShieldAlert]

export function ProblemSection({ isPaused }: ProblemSectionProps) {
  const [revealedCount, setRevealedCount] = useState(1)

  useEffect(() => {
    if (isPaused || revealedCount >= PROBLEM_CHALLENGES.length) return
    const timer = window.setTimeout(() => {
      setRevealedCount((prev) => Math.min(prev + 1, PROBLEM_CHALLENGES.length))
    }, 1100)
    return () => window.clearTimeout(timer)
  }, [isPaused, revealedCount])

  return (
    <section className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-[#080B10] px-8 py-20 md:px-16 lg:px-24">
      <div className="bg-tactical-grid pointer-events-none absolute inset-0 opacity-35" />

      {/* Subtle topographical forest contour SVG backdrop */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <path
          d="M0,720 Q360,640 720,700 T1440,660 L1440,900 L0,900 Z"
          fill="#10151D"
        />
        <path
          d="M0,770 Q420,710 860,760 T1440,730"
          fill="none"
          stroke="#25303D"
          strokeWidth="1.5"
        />
        <path
          d="M0,820 Q500,780 960,815 T1440,790"
          fill="none"
          stroke="#FF5A1F"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="font-mono-tech text-xs text-[#FF5A1F]">
            02 // OPERATIONAL CONTEXT
          </span>
          <h2 className="mt-3 max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight text-[#F4F6F8] sm:text-4xl lg:text-5xl">
            WILDFIRE MANAGEMENT IS MORE THAN DETECTING FIRE.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PROBLEM_CHALLENGES.map((item, idx) => {
            const Icon = ICONS[idx]
            const isVisible = idx < revealedCount

            return (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 18 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0.14, y: 8 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                onClick={() => setRevealedCount(PROBLEM_CHALLENGES.length)}
                className={`hud-panel cursor-pointer p-6 transition-colors ${
                  isVisible ? 'border-[#25303D] hover:border-[#FF5A1F]/50' : 'border-[#25303D]/40'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono-tech text-xs text-[#FF5A1F]">
                      {item.code} — CHALLENGE
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-semibold tracking-wide text-[#F4F6F8]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#25303D] bg-[#10151D] text-[#FFB347]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#84909E]">{item.detail}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
