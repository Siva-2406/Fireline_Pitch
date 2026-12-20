import { AnimatePresence, motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Flame, Play } from 'lucide-react'
import type { SectionMeta } from '../data/presentationData'
import { NavigationControls } from './NavigationControls'

interface PresentationShellProps {
  hasStarted: boolean
  currentIndex: number
  direction: 1 | -1
  totalSections: number
  currentSection: SectionMeta
  isPaused: boolean
  isFullscreen: boolean
  onStart: () => void
  onPrev: () => void
  onNext: () => void
  onSelectSection: (index: number) => void
  onTogglePause: () => void
  onToggleFullscreen: () => void
  children: ReactNode
}

export function PresentationShell({
  hasStarted,
  currentIndex,
  direction,
  totalSections,
  currentSection,
  isPaused,
  isFullscreen,
  onStart,
  onPrev,
  onNext,
  onSelectSection,
  onTogglePause,
  onToggleFullscreen,
  children,
}: PresentationShellProps) {
  if (!hasStarted) {
    return (
      <div className="relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-[#080B10] px-6">
        <div className="bg-tactical-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="ambient-orange-glow pointer-events-none absolute inset-0" />

        {/* Subtle corner brackets */}
        <div className="pointer-events-none absolute inset-6 border border-[#25303D]/50 md:inset-10">
          <div className="absolute -left-[1px] -top-[1px] h-4 w-4 border-l-2 border-t-2 border-[#FF5A1F]" />
          <div className="absolute -right-[1px] -top-[1px] h-4 w-4 border-r-2 border-t-2 border-[#FF5A1F]" />
          <div className="absolute -bottom-[1px] -left-[1px] h-4 w-4 border-b-2 border-l-2 border-[#FF5A1F]" />
          <div className="absolute -bottom-[1px] -right-[1px] h-4 w-4 border-b-2 border-r-2 border-[#FF5A1F]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10 flex max-w-2xl flex-col items-center text-center"
        >
          <div className="mb-6 flex items-center gap-2.5 border border-[#25303D] bg-[#10151D]/90 px-3.5 py-1.5">
            <Flame className="h-3.5 w-3.5 text-[#FF5A1F]" />
            <span className="font-mono-tech text-[11px] text-[#84909E]">
              ENVIRONMENTAL INTELLIGENCE BRIEFING
            </span>
          </div>

          <h1 className="font-display text-5xl font-bold tracking-tight text-[#F4F6F8] md:text-7xl">
            FLAME ON
          </h1>
          <p className="mt-2 font-mono-tech text-sm text-[#FF5A1F] md:text-base">
            THE FIRELINE
          </p>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#84909E] md:text-base">
            Standalone interactive technical presentation. Use arrow keys to navigate sections,
            Space to pause animations, and F for fullscreen.
          </p>

          <button
            type="button"
            onClick={onStart}
            className="group mt-10 flex items-center gap-3 border border-[#FF5A1F] bg-[#FF5A1F]/15 px-8 py-4 font-mono-tech text-xs font-semibold text-[#F4F6F8] transition-all hover:bg-[#FF5A1F] hover:text-[#080B10] focus:outline-none"
          >
            <Play className="h-4 w-4 fill-current" />
            START PRESENTATION
          </button>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#25303D]/70 pt-6 font-mono-tech text-[10px] text-[#84909E]">
            <div>
              <span className="block text-[#F4F6F8]">← / →</span>
              NAVIGATE
            </div>
            <div>
              <span className="block text-[#F4F6F8]">SPACE</span>
              PAUSE / RESUME
            </div>
            <div>
              <span className="block text-[#F4F6F8]">F / ESC</span>
              FULLSCREEN
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#080B10] text-[#F4F6F8]">
      {/* Subtle top-left brand & top-right system status */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-4 md:px-10">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 bg-[#FF5A1F] shadow-[0_0_8px_#FF5A1F]" />
          <span className="font-mono-tech text-[11px] font-semibold text-[#F4F6F8]">
            FLAME ON <span className="text-[#84909E]">// THE FIRELINE</span>
          </span>
        </div>
        <div className="font-mono-tech text-[10px] text-[#84909E]">
          SECTION {currentSection.number} — {currentSection.subtitle.toUpperCase()}
        </div>
      </div>

      {/* Fullscreen Section Transition Stage */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.main
          key={currentSection.id}
          custom={direction}
          initial={{ opacity: 0, x: direction * 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -28 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full overflow-hidden"
        >
          {children}
        </motion.main>
      </AnimatePresence>

      <NavigationControls
        currentIndex={currentIndex}
        totalSections={totalSections}
        currentSection={currentSection}
        isPaused={isPaused}
        isFullscreen={isFullscreen}
        onPrev={onPrev}
        onNext={onNext}
        onSelectSection={onSelectSection}
        onTogglePause={onTogglePause}
        onToggleFullscreen={onToggleFullscreen}
      />
    </div>
  )
}
