import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Terminal } from 'lucide-react'
import { useState } from 'react'

interface HandoffScreenProps {
  isPaused: boolean
  onContinueToClosing: () => void
}

export function HandoffScreen({ isPaused, onContinueToClosing }: HandoffScreenProps) {
  const [handoffArmed, setHandoffArmed] = useState(false)

  return (
    <section className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#05070A] px-8 text-center">
      {/* Subtle pulsing radar ring */}
      {!isPaused && (
        <motion.div
          className="pointer-events-none absolute h-[520px] w-[520px] rounded-full border border-[#FF5A1F]/15"
          animate={{ scale: [0.88, 1.08, 0.88], opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-2.5 border border-[#FF5A1F]/50 bg-[#FF5A1F]/10 px-4 py-1.5"
        >
          <Terminal className="h-3.5 w-3.5 text-[#FF5A1F]" />
          <span className="font-mono-tech text-xs text-[#FF5A1F]">
            SYSTEM HANDOFF INITIATED
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="font-mono-tech text-xs text-[#84909E]"
        >
          CONCEPT → IMPLEMENTATION
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mt-8"
        >
          <h2 className="font-display text-4xl font-bold tracking-tight text-[#F4F6F8] sm:text-5xl md:text-6xl">
            THE THEORY IS BUILT.
          </h2>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FFB347] sm:text-4xl md:text-5xl">
            NOW SEE IT IN ACTION.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95, duration: 0.6 }}
          className="mt-8 border border-[#25303D] bg-[#10151D]/85 px-8 py-5"
        >
          <div className="font-mono-tech text-sm font-semibold text-[#F4F6F8]">
            FLAME ON COMMAND CENTRE
          </div>
          <div className="mt-1 font-mono-tech text-xs text-[#FF5A1F]">
            LIVE IMPLEMENTATION DEMONSTRATION
          </div>
          <p className="mt-3 text-xs text-[#84909E]">
            Switching to the live FLAME ON application.
          </p>
        </motion.div>

        {/* Controls: Never auto-navigates, never launches external window */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => setHandoffArmed(true)}
            className={`flex items-center gap-3 border px-7 py-4 font-mono-tech text-xs font-semibold transition-all ${
              handoffArmed
                ? 'border-[#FFB347] bg-[#FFB347]/20 text-[#FFB347]'
                : 'border-[#FF5A1F] bg-[#FF5A1F] text-[#080B10] hover:bg-[#FFB347] hover:border-[#FFB347]'
            }`}
          >
            <ExternalLink className="h-4 w-4" />
            LIVE IMPLEMENTATION
          </button>

          <button
            type="button"
            onClick={onContinueToClosing}
            className="flex items-center gap-2.5 border border-[#25303D] bg-[#10151D] px-6 py-4 font-mono-tech text-xs text-[#F4F6F8] transition-colors hover:border-[#FF5A1F]/60"
          >
            CONTINUE TO CLOSING
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>

        {handoffArmed && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-5 font-mono-tech text-[11px] text-[#FFB347]"
          >
            PRESENTER READY — SWITCH TO THE LIVE FLAME ON TAB (ALT + TAB), THEN RETURN TO CONTINUE
          </motion.p>
        )}
      </div>
    </section>
  )
}
