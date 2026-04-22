import { useEffect, useMemo, useRef, useState } from 'react'

type HeroBackgroundProps = {
  theme: 'light' | 'dark'
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return reduced
}

type Particle = { x: number; y: number; r: number; a: number }

export function HeroBackground({ theme }: HeroBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  const particles = useMemo<Particle[]>(() => {
    // Deterministic enough for a static background; we redraw on resize anyway.
    const count = 110
    const arr: Particle[] = []
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.6,
        a: 0.14 + Math.random() * 0.24,
      })
    }
    return arr
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    const dprCap = 2

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap)

      const w = Math.max(1, Math.floor(rect.width))
      const h = Math.max(1, Math.floor(rect.height))

      const nextW = Math.floor(w * dpr)
      const nextH = Math.floor(h * dpr)

      if (canvas.width !== nextW) canvas.width = nextW
      if (canvas.height !== nextH) canvas.height = nextH

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const rgb = theme === 'dark' ? { r: 255, g: 255, b: 255 } : { r: 0, g: 0, b: 0 }
      ctx.shadowBlur = theme === 'dark' ? 12 : 10
      ctx.shadowColor = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.35)`

      for (const p of particles) {
        const x = p.x * w
        const y = p.y * h
        ctx.beginPath()
        ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${p.a})`
        ctx.arc(x, y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const requestDraw = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = requestAnimationFrame(draw)
    }

    requestDraw()
    window.addEventListener('resize', requestDraw)

    return () => {
      window.removeEventListener('resize', requestDraw)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [particles, prefersReducedMotion, theme])

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 via-fuchsia-200 to-cyan-200 dark:from-indigo-950 dark:via-fuchsia-950 dark:to-cyan-950" />
      <div className="absolute inset-0 bg-white/35 dark:bg-black/35" />

      {!prefersReducedMotion ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full pointer-events-none"
        />
      ) : null}
    </div>
  )
}

