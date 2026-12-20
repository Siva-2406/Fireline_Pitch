import { useEffect, useRef } from 'react'

// Cell states: 0 = non-fuel/rock, 1 = vegetation, 2 = active fire, 3 = burned
const GRID_SIZE = 64

export interface WindVector {
  label: string
  dx: number
  dy: number
  angleDeg: number
}

export const WIND_PRESETS: WindVector[] = [
  { label: 'NE → SW', dx: -0.7, dy: 0.7, angleDeg: 135 },
  { label: 'NW → SE', dx: 0.7, dy: 0.7, angleDeg: 45 },
  { label: 'W → E', dx: 1.0, dy: 0.0, angleDeg: 0 },
  { label: 'S → N', dx: 0.0, dy: -1.0, angleDeg: 270 },
]

interface FireGridProps {
  running: boolean
  globalPaused: boolean
  windIndex: number
  resetToken: number
  onTickChange: (tick: number, activeCount: number, burnedCount: number) => void
}

export function FireGrid({
  running,
  globalPaused,
  windIndex,
  resetToken,
  onTickChange,
}: FireGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const gridRef = useRef<Uint8Array>(new Uint8Array(GRID_SIZE * GRID_SIZE))
  const vegRef = useRef<Float32Array>(new Float32Array(GRID_SIZE * GRID_SIZE))
  const elevRef = useRef<Float32Array>(new Float32Array(GRID_SIZE * GRID_SIZE))
  const burnTimerRef = useRef<Uint8Array>(new Uint8Array(GRID_SIZE * GRID_SIZE))
  const tickRef = useRef<number>(0)

  // Initialize deterministic terrain, vegetation, and ignition point
  useEffect(() => {
    const grid = gridRef.current
    const veg = vegRef.current
    const elev = elevRef.current
    const burnTimer = burnTimerRef.current

    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const idx = y * GRID_SIZE + x
        const ridge =
          0.5 +
          0.25 * Math.sin(x * 0.14 + y * 0.08) +
          0.25 * Math.cos(y * 0.17 - x * 0.06)
        elev[idx] = Math.max(0, Math.min(1, ridge))

        const fuelNoise =
          0.55 +
          0.3 * Math.sin(x * 0.31 + y * 0.23) +
          0.15 * Math.cos(x * 0.7 - y * 0.5)
        veg[idx] = Math.max(0, Math.min(1, fuelNoise))

        // Rocky/water firebreaks where fuel is very low
        grid[idx] = fuelNoise > 0.22 ? 1 : 0
        burnTimer[idx] = 0
      }
    }

    // Ignition cluster near center-left
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const ix = 24 + dx
        const iy = 28 + dy
        const idx = iy * GRID_SIZE + ix
        grid[idx] = 2
        burnTimer[idx] = 4
      }
    }

    tickRef.current = 0
    onTickChange(0, 9, 0)
  }, [resetToken, onTickChange])

  // Step cellular automata on interval
  useEffect(() => {
    if (!running || globalPaused) return

    const wind = WIND_PRESETS[windIndex % WIND_PRESETS.length]

    const interval = window.setInterval(() => {
      const grid = gridRef.current
      const veg = vegRef.current
      const elev = elevRef.current
      const burnTimer = burnTimerRef.current
      const nextGrid = new Uint8Array(grid)
      const nextTimer = new Uint8Array(burnTimer)

      for (let y = 0; y < GRID_SIZE; y++) {
        for (let x = 0; x < GRID_SIZE; x++) {
          const idx = y * GRID_SIZE + x
          if (grid[idx] !== 2) continue

          // Age active fire cell
          if (burnTimer[idx] > 1) {
            nextTimer[idx] = burnTimer[idx] - 1
          } else {
            nextGrid[idx] = 3 // Burned
            nextTimer[idx] = 0
          }

          // Spread to 8 neighbours
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (dx === 0 && dy === 0) continue
              const nx = x + dx
              const ny = y + dy
              if (nx < 0 || nx >= GRID_SIZE || ny < 0 || ny >= GRID_SIZE) continue
              const nIdx = ny * GRID_SIZE + nx
              if (grid[nIdx] !== 1) continue

              // Wind alignment bonus + uphill slope bonus + vegetation density
              const dist = Math.hypot(dx, dy)
              const windAlign = (dx * wind.dx + dy * wind.dy) / dist
              const slopeBonus = (elev[nIdx] - elev[idx]) * 0.45
              const prob =
                0.16 +
                veg[nIdx] * 0.24 +
                Math.max(-0.08, windAlign * 0.26) +
                slopeBonus

              if (Math.random() < prob) {
                nextGrid[nIdx] = 2
                nextTimer[nIdx] = 3 + Math.floor(veg[nIdx] * 3)
              }
            }
          }
        }
      }

      gridRef.current = nextGrid
      burnTimerRef.current = nextTimer
      tickRef.current += 1

      let active = 0
      let burned = 0
      for (let i = 0; i < nextGrid.length; i++) {
        if (nextGrid[i] === 2) active++
        else if (nextGrid[i] === 3) burned++
      }

      onTickChange(tickRef.current, active, burned)
    }, 260)

    return () => window.clearInterval(interval)
  }, [running, globalPaused, windIndex, onTickChange])

  // Render 64x64 grid onto Canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      const size = Math.min(w, h)
      const offsetX = (w - size) / 2
      const offsetY = (h - size) / 2
      const cellPx = size / GRID_SIZE

      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#080B10'
      ctx.fillRect(0, 0, w, h)

      const grid = gridRef.current
      const veg = vegRef.current
      const elev = elevRef.current
      const burnTimer = burnTimerRef.current

      for (let y = 0; y < GRID_SIZE; y++) {
        for (let x = 0; x < GRID_SIZE; x++) {
          const idx = y * GRID_SIZE + x
          const state = grid[idx]
          const px = offsetX + x * cellPx
          const py = offsetY + y * cellPx

          if (state === 0) {
            // Non-fuel terrain / ridge
            const shade = Math.round(14 + elev[idx] * 14)
            ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 10})`
          } else if (state === 1) {
            // Simulated vegetation + elevation tint
            const g = Math.round(32 + veg[idx] * 54 + elev[idx] * 14)
            const r = Math.round(16 + elev[idx] * 14)
            const b = Math.round(22 + elev[idx] * 10)
            ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
          } else if (state === 2) {
            // Active fire
            ctx.fillStyle = burnTimer[idx] >= 4 ? '#FF3030' : '#FF5A1F'
          } else {
            // Burned ash
            ctx.fillStyle = '#181A1F'
          }

          ctx.fillRect(px, py, Math.ceil(cellPx), Math.ceil(cellPx))
        }
      }

      // Subtle 8x8 macro grid lines for spatial clarity
      ctx.strokeStyle = 'rgba(37, 48, 61, 0.45)'
      ctx.lineWidth = 0.75
      for (let i = 0; i <= GRID_SIZE; i += 8) {
        const p = i * cellPx
        ctx.beginPath()
        ctx.moveTo(offsetX + p, offsetY)
        ctx.lineTo(offsetX + p, offsetY + size)
        ctx.stroke()

        ctx.beginPath()
        ctx.moveTo(offsetX, offsetY + p)
        ctx.lineTo(offsetX + size, offsetY + p)
        ctx.stroke()
      }

      // Outer border
      ctx.strokeStyle = '#25303D'
      ctx.lineWidth = 1.5
      ctx.strokeRect(offsetX, offsetY, size, size)

      animId = window.requestAnimationFrame(draw)
    }

    animId = window.requestAnimationFrame(draw)
    return () => {
      window.cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="h-full w-full" />
}
