import { useCallback, useState } from 'react'
import { AgentVisualization } from '../components/AgentVisualization'
import { DISPATCH_STRATEGIES } from '../data/presentationData'

interface CoordinationSectionProps {
  isPaused: boolean
}

export function CoordinationSection({ isPaused }: CoordinationSectionProps) {
  const [strategyIndex, setStrategyIndex] = useState(1)
  const [telemetry, setTelemetry] = useState<
    Array<{ id: string; pos: string; dest: string; status: string }>
  >([])

  const handleTelemetry = useCallback(
    (agents: Array<{ id: string; pos: string; dest: string; status: string }>) => {
      setTelemetry(agents)
    },
    [],
  )

  return (
    <section className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-[#080B10] px-6 py-16 md:px-14 lg:px-20">
      <div className="bg-fine-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-7 lg:grid-cols-12">
        {/* Left: Spatial Map + 6 Unit Roster */}
        <div className="flex flex-col gap-3 lg:col-span-7">
          <div className="hud-panel relative aspect-[16/10] w-full p-2.5">
            <AgentVisualization
              isPaused={isPaused}
              strategyIndex={strategyIndex}
              onAgentTelemetry={handleTelemetry}
            />
          </div>

          {/* Compact 6-Unit Telemetry Strip */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {telemetry.map((u) => (
              <div key={u.id} className="hud-panel-subtle px-3 py-2 font-mono-tech text-[10px]">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#FFB347]">{u.id}</span>
                  <span className="text-[#84909E]">{u.status}</span>
                </div>
                <div className="mt-1 text-[#84909E]">
                  {u.pos} → <span className="text-[#F4F6F8]">{u.dest}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 4 Dispatch Strategies & Performance Highlight */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div>
            <span className="font-mono-tech text-xs text-[#FF5A1F]">
              06 // MULTI-AGENT COORDINATION
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F4F6F8]">
              RESOURCE DISPATCH
            </h2>
          </div>

          {/* 4 Strategies */}
          <div className="flex flex-col gap-2">
            {DISPATCH_STRATEGIES.map((s, idx) => {
              const active = idx === strategyIndex
              return (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setStrategyIndex(idx)}
                  className={`border p-3 text-left transition-colors ${
                    active
                      ? 'border-[#FF5A1F] bg-[#FF5A1F]/12'
                      : 'border-[#25303D] bg-[#10151D]/80 hover:border-[#FFB347]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] font-semibold text-[#F4F6F8]">
                      {s.code} — {s.name}
                    </span>
                    {active && (
                      <span className="font-mono-tech text-[9px] text-[#FF5A1F]">ACTIVE VIEW</span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#84909E]">{s.summary}</p>
                </button>
              )
            })}
          </div>

          {/* Standard Scenario Highlight */}
          <div className="hud-panel border-[#FF5A1F]/40 p-4">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <span className="block font-mono-tech text-[9px] text-[#84909E]">
                  BASELINE RESOURCE CONSUMPTION
                </span>
                <span className="mt-1 block font-display text-xl font-bold text-[#F4F6F8]">
                  202 UNITS
                </span>
              </div>
              <div>
                <span className="block font-mono-tech text-[9px] text-[#84909E]">
                  OPTIMISED RESOURCE CONSUMPTION
                </span>
                <span className="mt-1 block font-display text-xl font-bold text-[#FFB347]">
                  182 UNITS
                </span>
              </div>
              <div>
                <span className="block font-mono-tech text-[9px] text-[#84909E]">
                  RESOURCE REDUCTION
                </span>
                <span className="mt-1 block font-display text-xl font-bold text-[#FF5A1F]">
                  9.9%
                </span>
              </div>
            </div>
            <p className="mt-3 border-t border-[#25303D] pt-2.5 text-[11px] leading-relaxed text-[#84909E]">
              Observed in one standard simulated scenario. Optimisation performance varies depending
              on environmental conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
