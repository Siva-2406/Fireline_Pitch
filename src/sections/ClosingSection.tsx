import { motion } from 'framer-motion'

export function ClosingSection() {
  const words = ['SIMULATE.', 'UNDERSTAND.', 'OPTIMISE.']

  return (
    <section className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#040609] px-8 text-center">
      <div className="ambient-orange-glow pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        {/* Sequential three-word cadence */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {words.map((word, idx) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + idx * 0.65, duration: 0.6 }}
              className={`font-mono-tech text-sm sm:text-base ${
                idx === 2 ? 'text-[#FF5A1F]' : 'text-[#84909E]'
              }`}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Final Brand & Tagline Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center"
        >
          <h2 className="font-display text-6xl font-bold tracking-tight text-[#F4F6F8] sm:text-7xl md:text-8xl">
            FLAME ON
          </h2>
          <p className="mt-2 font-mono-tech text-base text-[#FF5A1F] md:text-xl">
            THE FIRELINE
          </p>

          <div className="mt-10 flex flex-col gap-2 text-base font-medium text-[#F4F6F8] sm:text-lg">
            <span>SIMULATE THE SPREAD.</span>
            <span className="text-[#FFB347]">UNDERSTAND THE RISK.</span>
            <span className="text-[#84909E]">EXPLORE SMARTER DECISIONS.</span>
          </div>

          <div className="mt-12 h-[1px] w-24 bg-[#25303D]" />

          <p className="mt-6 font-mono-tech text-xs text-[#84909E]">
            THANK YOU FOR YOUR TIME.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
