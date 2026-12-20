import { motion } from 'framer-motion'
import { RiskHeatmap } from '../components/RiskHeatmap'
import { RISK_FACTORS } from '../data/presentationData'

interface IntelligenceSectionProps {
  isPaused: boolean
}

export function IntelligenceSection({ isPaused }: IntelligenceSectionProps) {
  return (
    <section className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-[#080B10] px-6 py-16 md:px-14 lg:px-20">
      <div className="bg-fine-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: 64x64 Vulnerability Heatmap */}
        <div className="lg:col-span-6">
          <div className="hud-panel relative aspect-square max-h-[66vh] w-full p-3">
            <RiskHeatmap isPaused={isPaused} />
            <div className="mt-2 flex items-center justify-between px-1 font-mono-tech text-[10px] text-[#84909E]">
              <span>64 × 64 VULNERABILITY HEATMAP</span>
              <div className="flex items-center gap-2">
                <span>LOW</span>
                <span className="h-2 w-20 bg-gradient-to-r from-[#1A4B6E] via-[#FFB347] to-[#FF3030]" />
                <span>HIGH</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Environmental Risk Factors & Monte Carlo Ensemble */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div>
            <span className="font-mono-tech text-xs text-[#FF5A1F]">
              05 // PREDICTIVE INTELLIGENCE
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F6F8] sm:text-4xl">
              VULNERABILITY & ENSEMBLE ANALYSIS
            </h2>
          </div>

          {/* 5 Environmental Risk Factors */}
          <div className="hud-panel p-5">
            <span className="font-mono-tech text-[10px] text-[#84909E]">
              WEIGHTED ENVIRONMENTAL RISK FACTORS
            </span>
            <div className="mt-4 flex flex-col gap-3.5">
              {RISK_FACTORS.map((factor, idx) => (
                <div key={factor.label}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#F4F6F8]">{factor.label}</span>
                    <span className="font-mono-tech text-[#FFB347]">{factor.weight}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden bg-[#10151D]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${factor.weight}%` }}
                      transition={{ duration: 0.9, delay: 0.1 * idx, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-[#FF5A1F] to-[#FFB347]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monte Carlo Results */}
          <div className="hud-panel border-[#FF5A1F]/40 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <span className="block font-mono-tech text-[10px] text-[#FF5A1F]">
                  MONTE CARLO ENSEMBLE
                </span>
                <span className="mt-1 block font-mono-tech text-xs text-[#84909E]">
                  20 SIMULATION RUNS
                </span>
              </div>
              <div className="text-right">
                <span className="font-display text-4xl font-bold text-[#F4F6F8] sm:text-5xl">
                  81.5%
                </span>
                <span className="block font-mono-tech text-[10px] text-[#FFB347]">
                  INTERNAL ENSEMBLE AGREEMENT
                </span>
              </div>
            </div>

            <p className="mt-4 border-t border-[#25303D] pt-3 text-xs leading-relaxed text-[#84909E]">
              81.5% represents internal agreement across simulation runs, not verified real-world
              prediction accuracy.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
