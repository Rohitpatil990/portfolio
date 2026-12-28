import { useEffect, useState } from 'react'

export function Preloader() {
  const [progress, setProgress] = useState(0)
  const [closing, setClosing] = useState(false)
  const [hidden, setHidden] = useState(() => {
    if (typeof window === 'undefined') return false
    return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  })

  useEffect(() => {
    if (hidden) return

    const start = performance.now()
    const duration = 380
    let frameId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const next = Math.min(1, elapsed / duration)
      setProgress(next)
      if (next < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        setClosing(true)
        window.setTimeout(() => setHidden(true), 420)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [hidden])

  if (hidden) return null

  return (
    <div
      className={`preloader${closing ? ' is-closing' : ''}`}
      role="progressbar"
      aria-label="Loading portfolio"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
    >
      <div className="preloader-inner">
        <span className="preloader-label">ROHIT PATIL — 2026</span>
        <div className="preloader-line" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>
    </div>
  )
}
