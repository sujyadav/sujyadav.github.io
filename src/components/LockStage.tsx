'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { LockHandle } from './LockScene'

const LockScene = dynamic(() => import('./LockScene'), { ssr: false })

const timeFmt = typeof Intl !== 'undefined' ? new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : null

/** Line drawing shown when WebGL is unavailable. */
function LockDrawing() {
  return (
    <svg viewBox="0 0 420 300" className="absolute inset-0 m-auto h-[70%] w-[80%]" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2" className="text-ink/50">
        <rect x="60" y="40" width="300" height="110" rx="4" />
        <rect x="60" y="120" width="300" height="140" rx="70" />
      </g>
      <rect x="80" y="150" width="260" height="90" rx="45" className="fill-brass/80" />
      {[110, 160, 210, 260, 310].map((x, i) => (
        <g key={x}>
          <rect x={x - 9} y={70 + i * 4} width="18" height="45" rx="2" className="fill-[#b7bdc3]" />
          <rect x={x - 9} y={118 + i * 4} width="18" height={42 - i * 3} rx="2" className="fill-brass" />
        </g>
      ))}
    </svg>
  )
}

export function LockStage() {
  const [mode, setMode] = useState<'pending' | 'webgl' | 'static'>('pending')
  const [log, setLog] = useState<string | null>(null)
  const handle = useRef<LockHandle | null>(null)

  useEffect(() => {
    let ok = false
    try {
      const c = document.createElement('canvas')
      ok = !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {}
    if (!ok) return setMode('static')
    // three.js loads after the page is idle, so the text paints and responds first
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 250))
    const cancel = window.cancelIdleCallback ?? window.clearTimeout
    const id = ric(() => setMode('webgl'), { timeout: 1200 })
    return () => cancel(id)
  }, [])

  const register = useCallback((h: LockHandle) => {
    handle.current = h
  }, [])

  const onUnlock = useCallback((ms: number) => {
    const t = timeFmt ? timeFmt.format(new Date()) : ''
    setLog(`${t}  ALERT  T1110  5 pins set in ${(ms / 1000).toFixed(1)} s, attempt logged`)
  }, [])
  const onReset = useCallback(() => setLog(null), [])

  return (
    <div className="relative h-full w-full">
      {/* the model gets its own area; the log and control below keep a reserved row it never crosses */}
      <div className="absolute inset-x-0 top-0 bottom-[5.25rem] sm:bottom-[6.5rem]" aria-hidden="true">
        {mode === 'webgl' && <LockScene onUnlock={onUnlock} onReset={onReset} registerHandle={register} />}
        {mode === 'static' && <LockDrawing />}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center gap-3 px-4 sm:bottom-8">
        <p
          aria-live="polite"
          className={`min-h-[1.5em] font-mono text-[0.8rem] tabular-nums tracking-tight transition-opacity duration-300 sm:text-sm ${log ? 'text-teal opacity-100' : 'opacity-0'}`}
          translate="no"
        >
          {log ?? ' '}
        </p>
        {mode === 'webgl' && (
          <button
            type="button"
            onClick={() => handle.current?.pick()}
            className="pointer-events-auto inline-flex min-h-11 items-center px-2 text-sm text-ink-dim underline decoration-steel underline-offset-4 transition-colors hover:text-ink hover:decoration-brass"
          >
            <span className="[@media(hover:hover)]:hidden">Tap to pick the lock</span>
            <span className="hidden [@media(hover:hover)]:inline">Hover the pins, or pick it for me</span>
          </button>
        )}
      </div>
    </div>
  )
}
