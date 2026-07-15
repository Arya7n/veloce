import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Loader({ onDone }) {
  const rootRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(rootRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: 'power4.inOut',
          onComplete: onDone,
        })
      },
    })

    tl.fromTo(
      barRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.4, ease: 'power2.inOut' },
    ).fromTo(
      '.loader-brand',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
      0,
    )
  }, [onDone])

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
