import { PRESENTATION_SECTIONS } from '../data/presentationData'

interface ProgressIndicatorProps {
  currentIndex: number
  onSelectSection: (index: number) => void
}

export function ProgressIndicator({ currentIndex, onSelectSection }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center gap-1.5" role="navigation" aria-label="Presentation sections">
      {PRESENTATION_SECTIONS.map((section, idx) => {
        const isActive = idx === currentIndex
        const isVisited = idx < currentIndex

        return (
          <button
            key={section.id}
            type="button"
            onClick={() => onSelectSection(idx)}
            title={`${section.number} — ${section.title}`}
            className="group relative flex items-center py-2 focus:outline-none"
          >
            <span
              className={`block h-[2px] transition-all duration-300 ${
                isActive
                  ? 'w-8 bg-[#FF5A1F] shadow-[0_0_8px_rgba(255,90,31,0.65)]'
                  : isVisited
                    ? 'w-4 bg-[#FFB347]/60 group-hover:bg-[#FFB347]'
                    : 'w-4 bg-[#25303D] group-hover:bg-[#84909E]'
              }`}
            />
          </button>
        )
      })}
    </div>
  )
}
