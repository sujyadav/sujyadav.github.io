'use client'

import { useEffect, useRef } from 'react'

/**
 * Hero ground: stone grey with two large soft curves sweeping in from the top right,
 * drifting very slowly and leaning away from the pointer (parallax). Pure SVG + CSS;
 * the only script writes two CSS variables, and nothing moves under reduced motion.
 */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        if (e.clientY > r.bottom) return
        el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
        el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden bg-hero">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMin slice">
        <defs>
          <linearGradient id="curve-fill" x1="0.15" y1="0.9" x2="0.85" y2="0.1">
            <stop offset="0" stopColor="#a9a8a6" />
            <stop offset="1" stopColor="#9c9b99" />
          </linearGradient>
          <linearGradient id="curve-soft" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#b4b3b1" />
            <stop offset="1" stopColor="#adacaa" />
          </linearGradient>
        </defs>
        <g className="parallax" style={{ ['--depth' as string]: '14px' }}>
          <g className="curve-drift-2">
            <path d="M 1440 0 L 520 0 C 700 260 980 520 1440 700 Z" fill="url(#curve-soft)" />
          </g>
        </g>
        <g className="parallax" style={{ ['--depth' as string]: '32px' }}>
        <g className="curve-drift">
          <path d="M 1440 0 L 860 0 C 960 200 1160 380 1440 470 Z" fill="url(#curve-fill)" />
          {/* light rim along the curve's edge */}
          <path d="M 860 0 C 960 200 1160 380 1440 470" fill="none" stroke="#c9c8c6" strokeOpacity="0.55" strokeWidth="1.5" />
        </g>
        </g>
      </svg>
    </div>
  )
}
