'use client'

import { useEffect, useRef } from 'react'

/**
 * A field of ink dots on a loose grid — think sensor nodes on a network map.
 * Dots drift slightly and get pushed aside by the pointer, then spring back.
 *
 * Performance rules this follows (the old version broke all of them):
 *  - one rAF loop, never restarted by React state
 *  - pauses when off-screen or tab hidden
 *  - DPR capped at 2, transform set once per frame (not accumulated)
 *  - draws a single static frame under prefers-reduced-motion
 */
export function ParticleField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const GAP = 26
    const RADIUS = 140
    let w = 0, h = 0, dpr = 1
    let px: Float32Array, py: Float32Array, ox: Float32Array, oy: Float32Array
    let vx: Float32Array, vy: Float32Array, seed: Float32Array
    let count = 0
    const pointer = { x: -9999, y: -9999, active: false }
    let raf = 0
    let running = false
    let visible = true
    let t0 = performance.now()

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      const cols = Math.ceil(w / GAP) + 1
      const rows = Math.ceil(h / GAP) + 1
      count = cols * rows
      px = new Float32Array(count); py = new Float32Array(count)
      ox = new Float32Array(count); oy = new Float32Array(count)
      vx = new Float32Array(count); vy = new Float32Array(count)
      seed = new Float32Array(count)
      let i = 0
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          // jitter breaks the grid just enough to feel organic
          const jx = (Math.sin(r * 12.9898 + c * 78.233) * 43758.5453) % 1
          const jy = (Math.sin(r * 39.346 + c * 11.135) * 24634.6345) % 1
          ox[i] = c * GAP + jx * 6
          oy[i] = r * GAP + jy * 6
          px[i] = ox[i]; py[i] = oy[i]
          seed[i] = (jx + 1) * 3.14
          i++
        }
      }
    }

    const draw = (time: number) => {
      const t = (time - t0) / 1000
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < count; i++) {
        // gentle drift
        const tx = ox[i] + Math.sin(t * 0.6 + seed[i]) * 2.2
        const ty = oy[i] + Math.cos(t * 0.5 + seed[i] * 1.3) * 2.2
        let fx = (tx - px[i]) * 0.06
        let fy = (ty - py[i]) * 0.06
        if (pointer.active) {
          const dx = px[i] - pointer.x
          const dy = py[i] - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < RADIUS * RADIUS) {
            const d = Math.sqrt(d2) || 1
            const f = (1 - d / RADIUS) ** 2 * 5
            fx += (dx / d) * f
            fy += (dy / d) * f
          }
        }
        vx[i] = (vx[i] + fx) * 0.82
        vy[i] = (vy[i] + fy) * 0.82
        px[i] += vx[i]
        py[i] += vy[i]
        const disp = Math.min(1, Math.abs(px[i] - tx) + Math.abs(py[i] - ty)) // 0..1 when pushed
        const near = pointer.active ? Math.max(0, 1 - Math.hypot(px[i] - pointer.x, py[i] - pointer.y) / (RADIUS * 1.4)) : 0
        const size = 1.3 + near * 1.6
        ctx.fillStyle = near > 0.05 || disp > 0.5 ? `rgba(133,96,29,${0.3 + near * 0.55})` : 'rgba(31,28,23,0.18)'
        ctx.fillRect(px[i] - size / 2, py[i] - size / 2, size, size)
      }
    }

    // Sleep when nothing is happening: the loop only runs for a few seconds after the pointer moves.
    let lastInput = performance.now()
    const IDLE_MS = 3500
    const loop = (time: number) => {
      draw(time)
      if (time - lastInput > IDLE_MS) {
        running = false
        return
      }
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running || reduce || !visible || document.hidden) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = pointer.y > -RADIUS && pointer.y < h + RADIUS
      if (pointer.active) {
        lastInput = performance.now()
        start()
      }
    }
    const onLeave = () => { pointer.active = false }

    build()
    draw(performance.now())

    const ro = new ResizeObserver(() => { build(); draw(performance.now()) })
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start(); else stop()
    })
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
