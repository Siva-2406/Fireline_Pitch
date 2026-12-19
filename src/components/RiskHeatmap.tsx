import { useEffect, useRef } from 'react'

const GRID_SIZE = 64

interface RiskHeatmapProps {
  isPaused: boolean
}

function riskToColor(risk: number, pulse: number): string {
  const v = Math.max(0, Math.min(1, risk + pulse * 0.04))
  if (v < 0.3) {
    // Low risk: deep slate-teal
    return `rgb(${Math.round(16 + v * 20)}, ${Math.round(42 + v * 65)}, ${Math.round(64 + v * 50)})`
  }
  if (v < 0.58) {
    // Moderate risk: amber
    const t = (v - 0.3) / 0.28
    return `rgb(${Math.round(165 + t * 85)}, ${Math.round(115 + t * 64)}, ${Math.round(40 + t * 30)})`
  }
  if (v < 0.8) {
    // High risk: primary orange
    const t = (v - 0.58) / 0.22
    return `rgb(255, ${Math.round(145 - t * 55)}, ${Math.round(55 - t * 24)})`
  }
  // Critical risk: danger red
  return '#FF3030'
}

export function RiskHeatmap({ isPaused }: RiskHeatmapProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Precompute deterministic 64x64 vulnerability field
    const riskField = new Float32Array(GRID_SIZE * GRID_SIZE)
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const veg = 0.5 + 0.5 * Math.sin(x * 0.12 + y * 0.09)
        const dryness = 0.5 + 0.5 * Math.cos(x * 0.08 - y * 0.14)
        const slope = 0.5 + 0.5 * Math.sin((x + y) * 0.18)
        const wind = 0.45 + 0.4 * Math.sin(x * 0.07)
        const temp = 0.5 + 0.4 * Math.cos(y * 0.09)

        const score =
          veg * 0.3 +
          dryness * 0.28 +
          slope * 0.15 +
          wind * 0.15 +
          temp * 0.12

        riskField[y * GRID_SIZE + x] = score
      }
    }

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

    const render = () => {
      if (!isPaused) time += 0.025

      const w = canvas.clientWidth
      const h = canvas.clientHeight
      const size = Math.min(w, h)
      const ox = (w - size) / 2
      const oy = (h - size) / 2
      const cellPx = size / GRID_SIZE

      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#080B10'
      ctx.fillRect(0, 0, w, h)

      const scanRow = ((time * 16) % GRID_SIZE)

      for (let y = 0; y < GRID_SIZE; y++) {
        for (let x = 0; x < GRID_SIZE; x++) {
          const idx = y * GRID_SIZE + x
          const distToScan = Math.abs(y - scanRow)
          const pulse = distToScan < 2.2 ? (2.2 - distToScan) * 0.6 : 0
          ctx.fillStyle = riskToColor(riskField[idx], pulse)
          ctx.fillRect(ox + x * cellPx, oy + y * cellPx, Math.ceil(cellPx), Math.ceil(cellPx))
        }
      }

      // Subtle grid overlay
      ctx.strokeStyle = 'rgba(8, 11, 16, 0.35)'
      ctx.lineWidth = 0.6
      for (let i = 0; i <= GRID_SIZE; i += 8) {
        const p = i * cellPx
        ctx.beginPath()
        ctx.moveTo(ox + p, oy)
        ctx.lineTo(ox + p, oy + size)
        ctx.stroke()

        ctx.beginPath()
        ctx.moveTo(ox, oy + p)
        ctx.lineTo(ox + size, oy + p)
        ctx.stroke()
      }

      ctx.strokeStyle = '#25303D'
      ctx.lineWidth = 1.5
      ctx.strokeRect(ox, oy, size, size)

      animId = window.requestAnimationFrame(render)
    }

    animId = window.requestAnimationFrame(render)
    return () => {
      window.cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [isPaused])

  return <canvas ref={canvasRef} className="h-full w-full" />
}
