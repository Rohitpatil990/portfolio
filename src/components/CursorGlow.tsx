import { useEffect, useRef } from 'react'

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isFine = window.matchMedia?.('(pointer: fine)').matches
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!isFine || prefersReduced) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let glowX = mouseX
    let glowY = mouseY
    let ringX = mouseX
    let ringY = mouseY
    let frameId = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY

      const target = e.target as HTMLElement | null
      const interactive = target?.closest('a, button, [role="button"], .flip-char')
      ringRef.current?.classList.toggle('active', Boolean(interactive))
      glowRef.current?.classList.toggle('active', Boolean(interactive))
    }

    const animate = () => {
      glowX += (mouseX - glowX) * 0.08
      glowY += (mouseY - glowY) * 0.08
      ringX += (mouseX - ringX) * 0.22
      ringY += (mouseY - ringY) * 0.22

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }

      frameId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    frameId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <>
      <div ref={glowRef} className="name-glow" aria-hidden="true" />
      <div ref={ringRef} className="name-cursor" aria-hidden="true" />
    </>
  )
}
