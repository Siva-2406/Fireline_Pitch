import { motion } from 'framer-motion'
import {
  Activity,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  Database,
  Flame,
  Radar,
  SlidersHorizontal,
} from 'lucide-react'
import { useState } from 'react'
import { ARCHITECTURE_MODULES } from '../data/presentationData'

interface IntroductionSectionProps {
  isPaused: boolean
}

const MODULE_ICONS: Record<string, typeof Cpu> = {
  command: Cpu,
  simulation: Flame,
  predictive: BrainCircuit,
  agents: Radar,
  optimisation: SlidersHorizontal,
  analytics: Activity,
  data: Database,
  validation: CheckCircle2,
}

export function IntroductionSection({ isPaused }: IntroductionSectionProps) {
  const [activeId, setActiveId] = useState<string>('command')

  const commandModule = ARCHITECTURE_MODULES.find((m) => m.id === 'command')!
  const otherModules = ARCHITECTURE_MODULES.filter((m) => m.id !== 'command')
  const selected = ARCHITECTURE_MODULES.find((m) => m.id === activeId) ?? commandModule

  return (
    <section className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-[#080B10] px-8 py-20 md:px-16 lg:px-24">
      <div className="bg-fine-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="ambient-orange-glow pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="font-mono-tech text-xs text-[#FF5A1F]">
            03 // PLATFORM ARCHITECTURE
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F6F8] sm:text-4xl">
            INTRODUCING FLAME ON
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#84909E] md:text-base">
            An offline-capable wildfire simulation and decision-support platform that combines
            fire-spread modelling, predictive vulnerability analysis and multi-agent resource
            optimisation.
          </p>
        </motion.div>

        {/* Architecture Diagram */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Central Command Hub + Connected Modules */}
          <div className="lg:col-span-8">
            <div className="hud-panel relative p-6">
              {/* Top Command Centre Hub */}
              <button
                type="button"
                onClick={() => setActiveId('command')}
                className={`relative flex w-full items-center justify-between border p-4 text-left transition-all ${
                  activeId === 'command'
                    ? 'border-[#FF5A1F] bg-[#FF5A1F]/12'
                    : 'border-[#25303D] bg-[#10151D] hover:border-[#FF5A1F]/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#FF5A1F]/50 bg-[#FF5A1F]/15 text-[#FF5A1F]">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono-tech text-[10px] text-[#FF5A1F]">CORE ORCHESTRATOR</span>
                    <h3 className="font-display text-lg font-semibold text-[#F4F6F8]">
                      {commandModule.name}
                    </h3>
                  </div>
                </div>
                <span className="hidden font-mono-tech text-[10px] text-[#84909E] sm:inline">
                  OFFLINE-CAPABLE ENGINE
                </span>
              </button>

              {/* Animated bus line */}
              <div className="relative my-3 h-5 w-full">
                <div className="absolute left-1/2 top-0 h-5 w-[1px] -translate-x-1/2 bg-[#25303D]" />
                <div className="absolute inset-x-6 bottom-0 h-[1px] bg-[#25303D]" />
                {!isPaused && (
                  <motion.div
                    className="absolute bottom-[-1px] h-[3px] w-16 bg-gradient-to-r from-transparent via-[#FF5A1F] to-transparent"
                    animate={{ left: ['10%', '80%', '10%'] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </div>

              {/* 7 Subsystem Modules */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {otherModules.map((mod, idx) => {
                  const Icon = MODULE_ICONS[mod.id] ?? Cpu
                  const isActive = activeId === mod.id
                  return (
                    <motion.button
                      key={mod.id}
                      type="button"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 * idx, duration: 0.35 }}
                      onClick={() => setActiveId(mod.id)}
                      className={`flex flex-col items-start border p-3.5 text-left transition-all ${
                        isActive
                          ? 'border-[#FF5A1F] bg-[#FF5A1F]/12'
                          : 'border-[#25303D] bg-[#10151D]/90 hover:border-[#FFB347]/50'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <Icon
                          className={`h-4 w-4 ${isActive ? 'text-[#FF5A1F]' : 'text-[#FFB347]'}`}
                        />
                        <span className="font-mono-tech text-[9px] uppercase text-[#84909E]">
                          {mod.tier}
                        </span>
                      </div>
                      <span className="mt-2.5 font-display text-sm font-semibold text-[#F4F6F8]">
                        {mod.name}
                      </span>
                    </motion.button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right: Active Module Inspector */}
          <div className="lg:col-span-4">
            <div className="hud-panel flex h-full flex-col justify-between p-6">
              <div>
                <span className="font-mono-tech text-[10px] text-[#FF5A1F]">
                  SELECTED MODULE
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F6F8]">
                  {selected.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#84909E]">{selected.role}</p>
              </div>

              <div className="mt-6 border-t border-[#25303D] pt-4">
                <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#84909E]">
                  <span>ARCHITECTURE MODULES</span>
                  <span className="text-[#F4F6F8]">8 INTEGRATED</span>
                </div>
                <div className="mt-2 flex items-center justify-between font-mono-tech text-[10px] text-[#84909E]">
                  <span>NETWORK DEPENDENCY</span>
                  <span className="text-[#FFB347]">ZERO (OFFLINE)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
