import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface OpeningSequenceProps {
  isPaused: boolean
}

type SceneId = 1 | 2 | 3 | 4

export function OpeningSequence({ isPaused }: OpeningSequenceProps) {
  const [elapsedMs, setElapsedMs] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Advance timeline (~20s total across 4 scenes) when not paused
  useEffect(() => {
    if (isPaused) return
    const interval = window.setInterval(() => {
      setElapsedMs((prev) => Math.min(prev + 100, 20000))
    }, 100)
    return () => window.clearInterval(interval)
  }, [isPaused])

  const scene: SceneId =
    elapsedMs < 5000 ? 1 : elapsedMs < 10000 ? 2 : elapsedMs < 15000 ? 3 : 4

  // Canvas visual: Forest silhouette -> Wildfire glow & scan -> 64x64 digital grid
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let time = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    // Precompute deterministic forest ridge & tree silhouettes
    const treeCount = 90
    const trees = Array.from({ length: treeCount }, (_, i) => ({
      xNorm: i / (treeCount - 1),
      height: 45 + Math.sin(i * 0.7) * 24 + Math.cos(i * 1.9) * 16,
      width: 14 + (i % 4) * 4,
    }))

    // Precompute fire cells in a 64x64 grid centered around (38, 34)
    const fireCells: Array<{ gx: number; gy: number; dist: number; intensity: number }> = []
    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        const dx = x - 38
        const dy = y - 34
        const dist = Math.sqrt(dx * dx + dy * dy)
        const noise = Math.sin(x * 0.65) * Math.cos(y * 0.55) * 2.2
        if (dist + noise < 9.5) {
          fireCells.push({
            gx: x,
            gy: y,
            dist,
            intensity: Math.max(0, 1 - (dist + noise) / 9.5),
          })
        }
      }
    }

    const render = () => {
      if (!isPaused) {
        time += 0.016
      }

      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)

      // Base dark background
      ctx.fillStyle = '#080B10'
      ctx.fillRect(0, 0, w, h)

      // Scene 1 & 2: Atmospheric mist + forest silhouette
      const forestAlpha = scene === 1 ? Math.min(1, elapsedMs / 2500) : scene === 2 ? 1 : scene === 3 ? 0.25 : 0.12

      if (forestAlpha > 0.01) {
        ctx.save()
        ctx.globalAlpha = forestAlpha

        // Distant mountain ridge
        ctx.fillStyle = '#0E141D'
        ctx.beginPath()
        ctx.moveTo(0, h)
        for (let x = 0; x <= w; x += 24) {
          const y = h * 0.66 - Math.sin(x * 0.004) * 35 - Math.cos(x * 0.011) * 18
          ctx.lineTo(x, y)
        }
        ctx.lineTo(w, h)
        ctx.closePath()
        ctx.fill()

        // Foreground conifer treeline
        ctx.fillStyle = '#101722'
        const baseLine = h * 0.78
        ctx.fillRect(0, baseLine, w, h - baseLine)
        for (const t of trees) {
          const tx = t.xNorm * w
          const ty = baseLine - Math.sin(t.xNorm * Math.PI * 3) * 14
          ctx.beginPath()
          ctx.moveTo(tx, ty - t.height)
          ctx.lineTo(tx - t.width * 0.5, ty)
          ctx.lineTo(tx + t.width * 0.5, ty)
          ctx.closePath()
          ctx.fill()
        }
        ctx.restore()
      }

      // Scene 2+: Wildfire glow & scanning line
      if (scene >= 2) {
        const glowX = w * 0.6
        const glowY = h * 0.64
        const pulse = 1 + Math.sin(time * 3) * 0.08
        const radius = (scene === 2 ? 170 : 210) * pulse

        const grad = ctx.createRadialGradient(glowX, glowY, 8, glowX, glowY, radius)
        grad.addColorStop(0, scene === 4 ? 'rgba(255, 90, 31, 0.22)' : 'rgba(255, 48, 48, 0.45)')
        grad.addColorStop(0.4, 'rgba(255, 90, 31, 0.22)')
        grad.addColorStop(1, 'rgba(8, 11, 16, 0)')
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, w, h)

        if (scene === 2) {
          const scanY = ((time * 140) % (h * 0.7)) + h * 0.15
          const scanGrad = ctx.createLinearGradient(0, scanY - 24, 0, scanY + 24)
          scanGrad.addColorStop(0, 'rgba(255, 90, 31, 0)')
          scanGrad.addColorStop(0.5, 'rgba(255, 90, 31, 0.22)')
          scanGrad.addColorStop(1, 'rgba(255, 90, 31, 0)')
          ctx.fillStyle = scanGrad
          ctx.fillRect(0, scanY - 24, w, 48)
        }
      }

      // Scene 3 & 4: Digital 64x64 spatial grid transformation
      if (scene >= 3) {
        const gridProgress = scene === 3 ? Math.min(1, (elapsedMs - 10000) / 2200) : 1
        const gridAlpha = scene === 3 ? gridProgress * 0.85 : 0.22
        const gridSize = Math.min(w * 0.56, h * 0.62)
        const cellSize = gridSize / 64
        const startX = (w - gridSize) / 2
        const startY = (h - gridSize) / 2

        ctx.save()
        ctx.globalAlpha = gridAlpha

        // Draw grid lines
        ctx.strokeStyle = 'rgba(37, 48, 61, 0.7)'
        ctx.lineWidth = 0.6
        const step = 4 // Draw crisp macro-lines every 4 cells + fine lines on active
        for (let i = 0; i <= 64; i += step) {
          const pos = i * cellSize
          ctx.beginPath()
          ctx.moveTo(startX + pos, startY)
          ctx.lineTo(startX + pos, startY + gridSize)
          ctx.stroke()

          ctx.beginPath()
          ctx.moveTo(startX, startY + pos)
          ctx.lineTo(startX + gridSize, startY + pos)
          ctx.stroke()
        }

        // Outer frame
        ctx.strokeStyle = 'rgba(255, 90, 31, 0.45)'
        ctx.lineWidth = 1
        ctx.strokeRect(startX, startY, gridSize, gridSize)

        // Animate fire cells
        const wave = ((elapsedMs - 10000) / 3500) * 10
        for (const cell of fireCells) {
          if (scene === 3 && cell.dist > wave + 1) continue
          const flicker = 0.82 + 0.18 * Math.sin(time * 5 + cell.gx * 0.9 + cell.gy * 0.7)
          const alpha = cell.intensity * flicker
          ctx.fillStyle =
            cell.intensity > 0.65
              ? `rgba(255, 48, 48, ${alpha})`
              : cell.intensity > 0.35
                ? `rgba(255, 90, 31, ${alpha})`
                : `rgba(255, 179, 71, ${alpha * 0.85})`
          ctx.fillRect(
            startX + cell.gx * cellSize + 0.5,
            startY + cell.gy * cellSize + 0.5,
            Math.max(1, cellSize - 1),
            Math.max(1, cellSize - 1),
          )
        }
        ctx.restore()
      }

      animId = window.requestAnimationFrame(render)
    }

    animId = window.requestAnimationFrame(render)
    return () => {
      window.cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [elapsedMs, isPaused, scene])

  const jumpToScene = (targetScene: SceneId) => {
    const startTimes: Record<SceneId, number> = {
      1: 500,
      2: 5200,
      3: 10200,
      4: 15500,
    }
    setElapsedMs(startTimes[targetScene])
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#080B10]">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Scene Overlays */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-8">
        <AnimatePresence mode="wait">
          {scene === 1 && (
            <motion.div
              key="scene-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex items-center gap-2 border border-[#25303D] bg-[#10151D]/85 px-4 py-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FFB347]" />
                <span className="font-mono-tech text-xs text-[#F4F6F8]">
                  ENVIRONMENTAL MONITORING SYSTEM
                </span>
              </div>
              <p className="font-mono-tech text-xs text-[#84909E]">FOREST REGION DETECTED</p>
              <p className="mt-2 font-mono-tech text-xs text-[#FFB347]">STATUS: MONITORING ACTIVE</p>
            </motion.div>
          )}

          {scene === 2 && (
            <motion.div
              key="scene-2"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex items-center gap-2.5 border border-[#FF3030]/60 bg-[#FF3030]/10 px-5 py-2">
                <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#FF3030]" />
                <span className="font-mono-tech text-sm font-semibold text-[#FF3030]">
                  WILDFIRE DETECTED
                </span>
              </div>
              <p className="font-mono-tech text-xs text-[#F4F6F8]">
                ENVIRONMENTAL CONDITIONS CHANGING
              </p>
            </motion.div>
          )}

          {scene === 3 && (
            <motion.div
              key="scene-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none flex w-full max-w-4xl flex-col items-center justify-between gap-64 md:gap-80"
            >
              <div className="border border-[#25303D] bg-[#080B10]/85 px-5 py-2 backdrop-blur-sm">
                <span className="font-mono-tech text-xs text-[#FFB347]">
                  SPATIAL DIGITISATION ACTIVE
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="hud-panel px-4 py-2.5 text-center">
                  <span className="font-mono-tech text-xs text-[#F4F6F8]">64 × 64 SPATIAL GRID</span>
                </div>
                <div className="hud-panel px-4 py-2.5 text-center">
                  <span className="font-mono-tech text-xs text-[#FF5A1F]">4,096 SIMULATION CELLS</span>
                </div>
                <div className="hud-panel px-4 py-2.5 text-center">
                  <span className="font-mono-tech text-xs text-[#F4F6F8]">100m × 100m CELL RESOLUTION</span>
                </div>
              </div>
            </motion.div>
          )}

          {scene === 4 && (
            <motion.div
              key="scene-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-3 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#FF5A1F] to-transparent" />
              <h1 className="font-display text-6xl font-bold tracking-tight text-[#F4F6F8] sm:text-7xl md:text-8xl">
                FLAME ON
              </h1>
              <p className="mt-2 font-mono-tech text-base font-medium text-[#FF5A1F] md:text-xl">
                THE FIRELINE
              </p>

              <div className="mt-10 flex flex-col gap-2.5 text-center">
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.6 }}
                  className="font-display text-lg font-medium tracking-wide text-[#F4F6F8] md:text-2xl"
                >
                  SIMULATE THE SPREAD.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65, duration: 0.6 }}
                  className="font-display text-lg font-medium tracking-wide text-[#FFB347] md:text-2xl"
                >
                  UNDERSTAND THE RISK.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.95, duration: 0.6 }}
                  className="font-display text-lg font-medium tracking-wide text-[#84909E] md:text-2xl"
                >
                  EXPLORE SMARTER DECISIONS.
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle scene selector pills for presenter control */}
      <div className="absolute bottom-16 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {([1, 2, 3, 4] as SceneId[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => jumpToScene(s)}
            className={`px-2.5 py-1 font-mono-tech text-[10px] transition-colors ${
              scene === s
                ? 'border border-[#FF5A1F] bg-[#FF5A1F]/20 text-[#F4F6F8]'
                : 'border border-[#25303D] bg-[#10151D]/70 text-[#84909E] hover:text-[#F4F6F8]'
            }`}
          >
            SCENE 0{s}
          </button>
        ))}
      </div>
    </div>
  )
}
