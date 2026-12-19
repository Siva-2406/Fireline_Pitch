import { Navigation, Pause, Play, RotateCcw, Wind } from 'lucide-react'
import { useCallback, useState } from 'react'
import { FireGrid, WIND_PRESETS } from '../components/FireGrid'

interface SimulationSectionProps {
  isPaused: boolean
}

export function SimulationSection({ isPaused }: SimulationSectionProps) {
  const [running, setRunning] = useState(true)
  const [windIndex, setWindIndex] = useState(1)
  const [resetToken, setResetToken] = useState(0)
  const [stats, setStats] = useState({ tick: 0, active: 9, burned: 0 })

  const handleTickChange = useCallback((tick: number, active: number, burned: number) => {
    setStats({ tick, active, burned })
  }, [])

  const wind = WIND_PRESETS[windIndex % WIND_PRESETS.length]

  return (
    <section className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-[#080B10] px-6 py-16 md:px-14 lg:px-20">
      <div className="bg-tactical-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Interactive 64x64 Canvas */}
        <div className="lg:col-span-7">
          <div className="hud-panel relative aspect-square max-h-[68vh] w-full p-3">
            <FireGrid
              running={running}
              globalPaused={isPaused}
              windIndex={windIndex}
              resetToken={resetToken}
              onTickChange={handleTickChange}
            />

            {/* Legend overlay */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 font-mono-tech text-[10px] text-[#84909E]">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-[#2B5B34]" /> VEGETATION
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-[#FF5A1F]" /> ACTIVE FIRE
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-[#181A1F] border border-[#25303D]" /> BURNED
                </span>
              </div>
              <span>SIMULATED MIN: {stats.tick * 10} MIN</span>
            </div>
          </div>
        </div>

        {/* Right: Technical Parameters & Interactive Controls */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div>
            <span className="font-mono-tech text-xs text-[#FF5A1F]">
              04 // SPATIAL FIRE-SPREAD CONCEPT
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F6F8] sm:text-4xl">
              FIRE SIMULATION
            </h2>
          </div>

          {/* Required Grid Specifications */}
          <div className="grid grid-cols-2 gap-3">
            <div className="hud-panel-subtle p-3.5">
              <span className="block font-mono-tech text-[10px] text-[#84909E]">GRID</span>
              <span className="mt-1 block font-display text-lg font-semibold text-[#F4F6F8]">
                64 × 64
              </span>
            </div>
            <div className="hud-panel-subtle p-3.5">
              <span className="block font-mono-tech text-[10px] text-[#84909E]">TOTAL CELLS</span>
              <span className="mt-1 block font-display text-lg font-semibold text-[#F4F6F8]">
                4,096
              </span>
            </div>
            <div className="hud-panel-subtle p-3.5">
              <span className="block font-mono-tech text-[10px] text-[#84909E]">CELL SIZE</span>
              <span className="mt-1 block font-display text-lg font-semibold text-[#F4F6F8]">
                100m × 100m
              </span>
            </div>
            <div className="hud-panel-subtle p-3.5">
              <span className="block font-mono-tech text-[10px] text-[#84909E]">SIMULATION TICK</span>
              <span className="mt-1 block font-display text-lg font-semibold text-[#FFB347]">
                10 MINUTES
              </span>
            </div>
          </div>

          {/* Wind Vector & Live Illustrative Telemetry */}
          <div className="hud-panel flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#25303D] bg-[#10151D] text-[#FFB347]">
                <Navigation
                  className="h-4 w-4 transition-transform duration-300"
                  style={{ transform: `rotate(${wind.angleDeg + 45}deg)` }}
                />
              </div>
              <div>
                <span className="block font-mono-tech text-[10px] text-[#84909E]">
                  WIND DIRECTION
                </span>
                <span className="font-mono-tech text-xs font-semibold text-[#F4F6F8]">
                  {wind.label}
                </span>
              </div>
            </div>
            <div className="text-right font-mono-tech text-[10px]">
              <div className="text-[#FF5A1F]">ACTIVE CELLS: {stats.active}</div>
              <div className="mt-0.5 text-[#84909E]">BURNED CELLS: {stats.burned}</div>
            </div>
          </div>

          {/* Interactive Controls */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <button
              type="button"
              onClick={() => setRunning(true)}
              disabled={running}
              className={`flex items-center justify-center gap-1.5 border py-2.5 font-mono-tech text-[11px] transition-colors ${
                running
                  ? 'border-[#FF5A1F] bg-[#FF5A1F]/20 text-[#F4F6F8]'
                  : 'border-[#25303D] bg-[#10151D] text-[#84909E] hover:border-[#FF5A1F]/60 hover:text-[#F4F6F8]'
              }`}
            >
              <Play className="h-3.5 w-3.5" /> START
            </button>

            <button
              type="button"
              onClick={() => setRunning(false)}
              disabled={!running}
              className={`flex items-center justify-center gap-1.5 border py-2.5 font-mono-tech text-[11px] transition-colors ${
                !running
                  ? 'border-[#FFB347] bg-[#FFB347]/15 text-[#FFB347]'
                  : 'border-[#25303D] bg-[#10151D] text-[#84909E] hover:border-[#FFB347]/60 hover:text-[#F4F6F8]'
              }`}
            >
              <Pause className="h-3.5 w-3.5" /> PAUSE
            </button>

            <button
              type="button"
              onClick={() => {
                setResetToken((t) => t + 1)
                setRunning(true)
              }}
              className="flex items-center justify-center gap-1.5 border border-[#25303D] bg-[#10151D] py-2.5 font-mono-tech text-[11px] text-[#84909E] transition-colors hover:border-[#FF5A1F]/60 hover:text-[#F4F6F8]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> RESET
            </button>

            <button
              type="button"
              onClick={() => setWindIndex((w) => (w + 1) % WIND_PRESETS.length)}
              className="flex items-center justify-center gap-1.5 border border-[#25303D] bg-[#10151D] py-2.5 font-mono-tech text-[11px] text-[#84909E] transition-colors hover:border-[#FFB347]/60 hover:text-[#F4F6F8]"
            >
              <Wind className="h-3.5 w-3.5" /> WIND SHIFT
            </button>
          </div>

          {/* Explicit Distinction Notice */}
          <div className="border-l-2 border-[#FFB347] bg-[#10151D]/80 px-3.5 py-2.5 text-xs leading-relaxed text-[#84909E]">
            <span className="font-mono-tech text-[10px] text-[#FFB347]">ILLUSTRATIVE VISUALISATION: </span>
            Presentation-only conceptual model. Does not execute the production FLAME ON engine or
            reproduce its numerical outputs.
          </div>
        </div>
      </div>
    </section>
  )
}
