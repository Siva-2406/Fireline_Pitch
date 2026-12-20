import { ArrowRight, FlaskConical, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { MetricsPanel } from '../components/MetricsPanel'
import {
  HIGH_STRESS_METRICS,
  STANDARD_SCENARIO_METRICS,
  VALIDATION_PIPELINE,
} from '../data/presentationData'

type EvalTab = 'standard' | 'stress' | 'validation'

export function EvaluationSection() {
  const [tab, setTab] = useState<EvalTab>('standard')

  const standardChartData = [
    { name: 'Resource (units)', Baseline: 202, Optimised: 182, unit: 'units' },
    { name: 'Time (min)', Baseline: 50, Optimised: 50, unit: 'min' },
    { name: 'Contained (cells)', Baseline: 7, Optimised: 8, unit: 'cells' },
  ]

  const stressChartData = [
    { name: 'Burned (ha)', Baseline: 3322, Optimised: 3397, unit: 'ha' },
    { name: 'Resource (units)', Baseline: 1476, Optimised: 1260, unit: 'units' },
    { name: 'Distance (km)', Baseline: 30.39, Optimised: 68.91, unit: 'km' },
  ]

  return (
    <section className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-[#080B10] px-6 py-16 md:px-14 lg:px-20">
      <div className="bg-tactical-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Header & Tab Switcher */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono-tech text-xs text-[#FF5A1F]">
              07 // EXPERIMENTAL EVALUATION
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F4F6F8] sm:text-4xl">
              BENCHMARKS & SCIENTIFIC INTEGRITY
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab('standard')}
              className={`border px-3.5 py-2 font-mono-tech text-[11px] transition-colors ${
                tab === 'standard'
                  ? 'border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#F4F6F8]'
                  : 'border-[#25303D] bg-[#10151D] text-[#84909E] hover:text-[#F4F6F8]'
              }`}
            >
              STANDARD SCENARIO
            </button>
            <button
              type="button"
              onClick={() => setTab('stress')}
              className={`border px-3.5 py-2 font-mono-tech text-[11px] transition-colors ${
                tab === 'stress'
                  ? 'border-[#FF3030] bg-[#FF3030]/15 text-[#F4F6F8]'
                  : 'border-[#25303D] bg-[#10151D] text-[#84909E] hover:text-[#F4F6F8]'
              }`}
            >
              HIGH-STRESS EXPERIMENT
            </button>
            <button
              type="button"
              onClick={() => setTab('validation')}
              className={`border px-3.5 py-2 font-mono-tech text-[11px] transition-colors ${
                tab === 'validation'
                  ? 'border-[#FFB347] bg-[#FFB347]/15 text-[#F4F6F8]'
                  : 'border-[#25303D] bg-[#10151D] text-[#84909E] hover:text-[#F4F6F8]'
              }`}
            >
              EXTERNAL VALIDATION
            </button>
          </div>
        </div>

        {/* Tab 1: Standard Scenario */}
        {tab === 'standard' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MetricsPanel
                title="STANDARD SCENARIO — BASELINE VS OPTIMISED"
                data={standardChartData}
              />
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <div className="hud-panel overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#25303D] bg-[#10151D] font-mono-tech text-[10px] text-[#84909E]">
                    <tr>
                      <th className="px-4 py-3">METRIC</th>
                      <th className="px-4 py-3 text-right">BASELINE</th>
                      <th className="px-4 py-3 text-right text-[#FF5A1F]">OPTIMISED</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#25303D]/60">
                    {STANDARD_SCENARIO_METRICS.map((row) => (
                      <tr key={row.metric}>
                        <td className="px-4 py-2.5 font-medium text-[#F4F6F8]">{row.metric}</td>
                        <td className="px-4 py-2.5 text-right font-mono-tech text-[#84909E]">
                          {row.baselineLabel}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono-tech text-[#FFB347]">
                          {row.optimisedLabel}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-l-2 border-[#FF5A1F] bg-[#10151D]/85 px-4 py-3 text-xs leading-relaxed text-[#84909E]">
                In the standard scenario, the optimised strategy reduced resource consumption from{' '}
                <span className="text-[#F4F6F8]">202</span> to{' '}
                <span className="text-[#FFB347]">182</span> units and contained{' '}
                <span className="text-[#F4F6F8]">8</span> cells versus{' '}
                <span className="text-[#F4F6F8]">7</span>, while travelling slightly farther (
                <span className="text-[#F4F6F8]">15,304.9 m</span> vs{' '}
                <span className="text-[#F4F6F8]">15,189.2 m</span>).
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: High-Stress Experiment */}
        {tab === 'stress' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MetricsPanel
                title="HIGH-STRESS SUPPLEMENTARY EXPERIMENT"
                data={stressChartData}
              />
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <div className="hud-panel overflow-hidden border-[#FF3030]/40">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#25303D] bg-[#10151D] font-mono-tech text-[10px] text-[#84909E]">
                    <tr>
                      <th className="px-4 py-3">METRIC</th>
                      <th className="px-4 py-3 text-right">BASELINE</th>
                      <th className="px-4 py-3 text-right text-[#FF3030]">OPTIMISED</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#25303D]/60">
                    {HIGH_STRESS_METRICS.map((row) => (
                      <tr key={row.metric}>
                        <td className="px-4 py-2.5 font-medium text-[#F4F6F8]">{row.metric}</td>
                        <td className="px-4 py-2.5 text-right font-mono-tech text-[#84909E]">
                          {row.baselineLabel}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono-tech text-[#FF3030]">
                          {row.optimisedLabel}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-l-2 border-[#FF3030] bg-[#FF3030]/10 px-4 py-3 text-xs leading-relaxed text-[#F4F6F8]">
                <span className="font-mono-tech text-[10px] text-[#FF3030]">
                  HONEST LIMITATION:{' '}
                </span>
                Under high-stress conditions, the optimised strategy performed worse on burned area (
                3,397 ha vs 3,322 ha) and travel distance (68,913 m vs 30,392.3 m), despite using
                fewer resource units (1,260 vs 1,476). Both runs remained uncontained.
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: External Validation & Data-Cleaning Pipeline */}
        {tab === 'validation' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="hud-panel flex flex-col justify-between p-6 lg:col-span-7">
              <div>
                <div className="flex items-center gap-2 text-[#FFB347]">
                  <FlaskConical className="h-4 w-4" />
                  <span className="font-mono-tech text-xs">
                    NASA FIRMS EXTERNAL VALIDATION INVESTIGATION
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#F4F6F8]">
                  VALIDATION REQUIRES MEANINGFUL COMPARISON.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#84909E]">
                  An initial external validation check against NASA FIRMS satellite detections was
                  determined to be unsuitable because the simulated and observed events did not match
                  in time and location. We report this explicitly rather than claiming real-world
                  validation.
                </p>
              </div>

              <div className="mt-6 border-t border-[#25303D] pt-4">
                <span className="font-mono-tech text-[10px] text-[#84909E]">
                  DATA-CLEANING & ALIGNMENT PIPELINE
                </span>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {VALIDATION_PIPELINE.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="border border-[#25303D] bg-[#10151D] px-3 py-1.5 font-mono-tech text-[10px] text-[#F4F6F8]">
                        {step}
                      </span>
                      {i < VALIDATION_PIPELINE.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="hud-panel flex flex-col justify-center gap-4 border-[#FFB347]/40 p-6 lg:col-span-5">
              <div className="flex items-center gap-2.5 text-[#FFB347]">
                <ShieldCheck className="h-5 w-5" />
                <span className="font-mono-tech text-xs">SCIENTIFIC INTEGRITY STANDARD</span>
              </div>
              <p className="text-sm leading-relaxed text-[#84909E]">
                Every metric presented in this briefing is reported directly from documented runs,
                including scenarios where optimisation underperformed and validation checks that
                identified spatial-temporal mismatch.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
