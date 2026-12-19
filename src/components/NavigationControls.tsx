import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Pause, Play } from 'lucide-react'
import type { SectionMeta } from '../data/presentationData'
import { ProgressIndicator } from './ProgressIndicator'

interface NavigationControlsProps {
  currentIndex: number
  totalSections: number
  currentSection: SectionMeta
  isPaused: boolean
  isFullscreen: boolean
  onPrev: () => void
  onNext: () => void
  onSelectSection: (index: number) => void
  onTogglePause: () => void
  onToggleFullscreen: () => void
}

export function NavigationControls({
  currentIndex,
  totalSections,
  currentSection,
  isPaused,
  isFullscreen,
  onPrev,
  onNext,
  onSelectSection,
  onTogglePause,
  onToggleFullscreen,
}: NavigationControlsProps) {
  const isFirst = currentIndex === 0
  const isLast = currentIndex === totalSections - 1

  return (
    <header className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-between px-6 py-4 md:px-10">
      {/* Left: Section counter & label */}
      <div className="pointer-events-auto flex items-center gap-4">
        <div className="flex items-baseline gap-1.5 font-mono-tech text-xs">
          <span className="text-[#FF5A1F] font-semibold">
            {String(currentIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-[#84909E]">/</span>
          <span className="text-[#84909E]">{String(totalSections).padStart(2, '0')}</span>
        </div>
        <div className="hidden h-3 w-[1px] bg-[#25303D] sm:block" />
        <span className="hidden font-mono-tech text-[11px] uppercase text-[#84909E] sm:inline">
          {currentSection.title}
        </span>
        {isPaused && (
          <span className="border border-[#FFB347]/50 bg-[#FFB347]/10 px-2 py-0.5 font-mono-tech text-[10px] text-[#FFB347]">
            PAUSED
          </span>
        )}
      </div>

      {/* Center: Progress Indicator */}
      <div className="pointer-events-auto hidden md:block">
        <ProgressIndicator currentIndex={currentIndex} onSelectSection={onSelectSection} />
      </div>

      {/* Right: Minimal controls */}
      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          onClick={onTogglePause}
          title={isPaused ? 'Resume animations (Space)' : 'Pause animations (Space)'}
          className="flex h-8 w-8 items-center justify-center border border-[#25303D] bg-[#10151D]/80 text-[#84909E] transition-colors hover:border-[#FF5A1F]/60 hover:text-[#F4F6F8]"
        >
          {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          title={isFullscreen ? 'Exit fullscreen (Esc / F)' : 'Enter fullscreen (F)'}
          className="flex h-8 w-8 items-center justify-center border border-[#25303D] bg-[#10151D]/80 text-[#84909E] transition-colors hover:border-[#FF5A1F]/60 hover:text-[#F4F6F8]"
        >
          {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
        </button>

        <div className="mx-1 h-4 w-[1px] bg-[#25303D]" />

        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          title="Previous section (Left Arrow)"
          className="flex h-8 w-8 items-center justify-center border border-[#25303D] bg-[#10151D]/80 text-[#F4F6F8] transition-colors hover:border-[#FF5A1F]/60 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          title="Next section (Right Arrow)"
          className="flex h-8 w-8 items-center justify-center border border-[#25303D] bg-[#10151D]/80 text-[#F4F6F8] transition-colors hover:border-[#FF5A1F]/60 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </header>
  )
}
