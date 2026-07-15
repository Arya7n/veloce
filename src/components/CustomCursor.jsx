import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const trailRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const cursor = cursorRef.current
    const trail = trailRef.current
    let x = 0
    let y = 0
    let tx = 0
    let ty = 0
    let raf

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      cursor.style.transform = `translate(${x}px, ${y}px)`
    }

    const tick = () => {
      tx += (x - tx) * 0.18
      ty += (y - ty) * 0.18
      trail.style.transform = `translate(${tx}px, ${ty}px)`
      raf = requestAnimationFrame(tick)
    }

    const onEnter = () => {
      cursor.style.width = '48px'
      cursor.style.height = '48px'
      cursor.style.background = 'rgba(232, 185, 35, 0.2)'
      cursor.style.borderColor = '#e8b923'
    }

    const onLeave = () => {
      cursor.style.width = '12px'
      cursor.style.height = '12px'
      cursor.style.background = '#e8b923'
      cursor.style.borderColor = 'transparent'
    }

    window.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent mix-blend-difference transition-[width,height,background,border-color] duration-200 md:block"
        aria-hidden="true"
      />
      <div
        ref={trailRef}
        className="pointer-events-none fixed top-0 left-0 z-[89] hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/40 md:block"
        aria-hidden="true"
      />
    </>
  )
}
