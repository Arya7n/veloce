import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { heroImage } from '../data/cars'

function preloadHero() {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = () => resolve()
    img.src = heroImage.src
    // Don't block forever if the cache already has it
    if (img.complete) resolve()
  })
}

export default function Loader({ onExitStart, onDone }) {
  const rootRef = useRef(null)
  const barRef = useRef(null)
  const doneRef = useRef(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    let cancelled = false
    const tl = gsap.timeline({
      onComplete: async () => {
        if (cancelled || doneRef.current) return
        await preloadHero()
        if (cancelled || doneRef.current) return

        // Start hero under the curtain so the reveal is continuous
        onExitStart?.()

        gsap.to(root, {
          yPercent: -100,
          duration: 1.05,
          ease: 'power3.inOut',
          onComplete: () => {
            if (cancelled || doneRef.current) return
            doneRef.current = true
            onDone?.()
          },
        })
      },
    })

    tl.fromTo(
      barRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.15, ease: 'power2.inOut' },
    ).fromTo(
      '.loader-brand',
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
      0,
    )

    return () => {
      cancelled = true
      tl.kill()
      gsap.killTweensOf(root)
    }
  }, [onExitStart, onDone])

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
      aria-hidden="true"
    >
      <div className="flex w-[min(280px,70vw)] flex-col items-center gap-6">
        <span className="loader-brand font-display text-5xl tracking-[0.35em] text-cream uppercase opacity-0">
          Veloce
        </span>
        <div className="h-px w-full origin-left overflow-hidden bg-steel">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-accent"
          />
        </div>
      </div>
    </div>
  )
}
