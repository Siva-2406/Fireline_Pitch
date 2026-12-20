import { useEffect, useRef } from 'react'

export interface SimulatedAgent {
  id: string
  startX: number
  startY: number
  destX: number
  destY: number
  status: 'EN ROUTE' | 'INTERCEPTING' | 'CONTAINING' | 'REPOSITIONING'
}

const BASE_AGENTS: SimulatedAgent[] = [
  { id: 'UNIT-01', startX: 0.14, startY: 0.82, destX: 0.44, destY: 0.46, status: 'INTERCEPTING' },
  { id: 'UNIT-02', startX: 0.18, startY: 0.22, destX: 0.48, destY: 0.36, status: 'EN ROUTE' },
  { id: 'UNIT-03', startX: 0.84, startY: 0.18, destX: 0.61, destY: 0.39, status: 'CONTAINING' },
  { id: 'UNIT-04', startX: 0.86, startY: 0.78, destX: 0.63, destY: 0.54, status: 'EN ROUTE' },
  { id: 'UNIT-05', startX: 0.5, startY: 0.88, destX: 0.53, destY: 0.58, status: 'INTERCEPTING' },
  { id: 'UNIT-06', startX: 0.28, startY: 0.52, destX: 0.42, destY: 0.49, status: 'REPOSITIONING' },
]

// Strategy-specific target adjustments so switching strategies visibly updates routes
const STRATEGY_OFFSETS: Array<Array<[number, number]>> = [
  // 01 Nearest-cell
  [
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
  ],
  // 02 Hungarian matching (balanced perimeter)
  [
    [0.03, -0.02],
    [-0.02, 0.03],
    [0.01, 0.04],
    [-0.04, -0.02],
    [0.02, -0.03],
    [-0.01, -0.04],
  ],
  // 03 Head interception (clustered downwind NE/E)
  [
    [0.12, -0.08],
    [0.09, -0.02],
    [0.04, -0.03],
    [0.02, -0.06],
    [0.07, -0.09],
    [0.11, -0.04],
  ],
  // 04 Zone clustering (two coordinated sectors)
  [
    [-0.04, -0.04],
    [-0.04, 0.04],
    [0.04, -0.02],
    [0.04, 0.02],
    [-0.03, 0.02],
    [-0.03, -0.03],
  ],
]

interface AgentVisualizationProps {
  isPaused: boolean
  strategyIndex: number
  onAgentTelemetry?: (agents: Array<{ id: string; pos: string; dest: string; status: string }>) => void
}

export function AgentVisualization({
  isPaused,
  strategyIndex,
  onAgentTelemetry,
}: AgentVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const offsets = STRATEGY_OFFSETS[strategyIndex % STRATEGY_OFFSETS.length]
    if (onAgentTelemetry) {
      onAgentTelemetry(
        BASE_AGENTS.map((a, i) => {
          const dx = Math.round((a.destX + offsets[i][0]) * 64)
          const dy = Math.round((a.destY + offsets[i][1]) * 64)
          const sx = Math.round(a.startX * 64)
          const sy = Math.round(a.startY * 64)
          return {
            id: a.id,
            pos: `(${sx}, ${sy})`,
            dest: `(${dx}, ${dy})`,
            status: a.status,
          }
        }),
      )
    }
  }, [strategyIndex, onAgentTelemetry])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let t = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const render = () => {
      if (!isPaused) t += 0.0045
      const progress = 0.5 - 0.5 * Math.cos(t * Math.PI * 2) // smooth back-and-forth cycle

      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)

      // Background
      ctx.fillStyle = '#080B10'
      ctx.fillRect(0, 0, w, h)

      // Tactical 16x16 reference grid
      ctx.strokeStyle = 'rgba(37, 48, 61, 0.45)'
      ctx.lineWidth = 0.75
      const cols = 16
      for (let i = 0; i <= cols; i++) {
        const x = (i / cols) * w
        const y = (i / cols) * h
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Simulated fire perimeter zone
      const cx = w * 0.53
      const cy = h * 0.47
      const fireGrad = ctx.createRadialGradient(cx, cy, 6, cx, cy, Math.min(w, h) * 0.18)
      fireGrad.addColorStop(0, 'rgba(255, 48, 48, 0.65)')
      fireGrad.addColorStop(0.55, 'rgba(255, 90, 31, 0.32)')
      fireGrad.addColorStop(1, 'rgba(255, 90, 31, 0)')
      ctx.fillStyle = fireGrad
      ctx.beginPath()
      ctx.arc(cx, cy, Math.min(w, h) * 0.18, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = 'rgba(255, 90, 31, 0.6)'
      ctx.setLineDash([4, 4])
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(cx, cy, Math.min(w, h) * 0.13, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])

      // Draw 6 units, routes, destinations, and IDs
      const offsets = STRATEGY_OFFSETS[strategyIndex % STRATEGY_OFFSETS.length]
      BASE_AGENTS.forEach((agent, idx) => {
        const sx = agent.startX * w
        const sy = agent.startY * h
        const dx = (agent.destX + offsets[idx][0]) * w
        const dy = (agent.destY + offsets[idx][1]) * h

        const curX = sx + (dx - sx) * progress
        const curY = sy + (dy - sy) * progress

        // Movement route line
        ctx.strokeStyle = 'rgba(255, 179, 71, 0.45)'
        ctx.setLineDash([5, 5])
        ctx.lineWidth = 1.25
        ctx.beginPath()
        ctx.moveTo(sx, sy)
        ctx.lineTo(dx, dy)
        ctx.stroke()
        ctx.setLineDash([])

        // Destination reticle
        ctx.strokeStyle = '#FF5A1F'
        ctx.lineWidth = 1.2
        ctx.strokeRect(dx - 5, dy - 5, 10, 10)

        // Current unit marker
        ctx.fillStyle = '#FFB347'
        ctx.beginPath()
        ctx.arc(curX, curY, 5.5, 0, Math.PI * 2)
        ctx.fill()

        ctx.strokeStyle = '#080B10'
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Unit identifier label
        ctx.fillStyle = '#F4F6F8'
        ctx.font = '600 10px "JetBrains Mono", monospace'
        ctx.fillText(agent.id, curX + 9, curY - 6)
      })

      animId = window.requestAnimationFrame(render)
    }

    animId = window.requestAnimationFrame(render)
    return () => {
      window.cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [isPaused, strategyIndex])

  return <canvas ref={canvasRef} className="h-full w-full" />
}
