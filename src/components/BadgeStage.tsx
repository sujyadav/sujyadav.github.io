'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { asset } from '@/site'

/** Shown when WebGL is unavailable. */
function StaticBadge() {
  return (
    <div className="absolute inset-0 flex justify-center" aria-hidden="true">
      <div className="flex flex-col items-center" style={{ transform: 'rotate(-4deg)', transformOrigin: 'top center' }}>
        <div className="h-[30%] min-h-24 w-7 bg-lanyard" />
        <div className="-mt-1 h-5 w-10 rounded-sm bg-[#9aa3ad]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset('/badge-front.webp')}
          alt=""
          width={1024}
          height={1440}
          loading="lazy"
          className="mt-1 w-[min(14rem,52vw)] rounded-[0.9rem] shadow-[0_30px_60px_-24px_rgba(60,45,20,0.45)]"
        />
      </div>
    </div>
  )
}

// three.js stays out of the first load; the badge mounts when its section comes near the viewport.
const Lanyard = dynamic(() => import('./Lanyard'), { ssr: false })

export function BadgeStage() {
  const ref = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<'pending' | 'webgl' | 'static'>('pending')
  const [small, setSmall] = useState(false)

  useEffect(() => {
    let ok = false
    try {
      const c = document.createElement('canvas')
      ok = !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {}
    setSmall(window.matchMedia('(max-width: 640px)').matches)
    if (!ok) return setMode('static')
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMode('webgl')
          io.disconnect()
        }
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    // Decorative: everything printed on the badge is also in the page text.
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      {mode === 'webgl' && (
        <Lanyard
          frontImage={asset('/badge-front.webp')}
          backImage={asset('/badge-back.webp')}
          strapImage={asset('/badge-strap.webp')}
          strapColor="#f5c518"
          cardColor="#ffffff"
          finish="glossy"
          metal="silver"
          size={small ? 0.56 : 0.62}
          strapLength={0.36}
          strapWidth={0.8}
          cornerRadius={0.22}
          breeze={0} /* 0 lets the render loop sleep once the card settles */
          damping={0.7}
          intro
        />
      )}
      {mode === 'static' && <StaticBadge />}
      {mode === 'webgl' && (
        <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm text-ink-dim">
          <span className="[@media(hover:hover)]:hidden">Tap the badge to flip it</span>
          <span className="hidden [@media(hover:hover)]:inline">Drag the badge, click to flip it</span>
        </p>
      )}
    </div>
  )
}
