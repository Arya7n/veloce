import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useFleet } from '../context/FleetContext'

export default function Marques() {
  const ref = useRef(null)
  const { marques, brandCounts, setBrandFilter } = useFleet()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.marque-reveal',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 75%',
          },
        },
      )

      gsap.to('.marque-track', {
        xPercent: -50,
        ease: 'none',
        duration: 28,
        repeat: -1,
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  const loop = [...marques, ...marques]

  return (
    <section
      ref={ref}
      id="marques"
      className="overflow-hidden border-y border-cream/10 bg-ink-soft py-20 md:py-28"
    >
      <div className="mb-12 px-5 text-center md:mb-16 md:px-10">
        <p className="marque-reveal font-headline text-xs font-semibold tracking-[0.3em] text-accent uppercase opacity-0">
          House of marques
        </p>
        <h2 className="marque-reveal mt-4 font-headline text-3xl font-extrabold text-cream opacity-0 md:text-5xl">
          Every badge that matters.
        </h2>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink-soft to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink-soft to-transparent md:w-32" />
        <div className="marque-track flex w-max gap-10 will-change-transform md:gap-16">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="font-display text-5xl tracking-[0.08em] text-cream/25 uppercase transition-colors hover:text-accent md:text-7xl"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-x-8 gap-y-4 px-5 sm:grid-cols-3 md:mt-20 md:grid-cols-3 lg:grid-cols-5 md:px-10">
        {marques.map((name) => (
          <li
            key={name}
            className="marque-reveal border-b border-cream/10 py-3 opacity-0"
          >
            <Link
              to={`/garage?brand=${encodeURIComponent(name)}`}
              onClick={() => setBrandFilter(name)}
              className="font-headline text-sm font-semibold tracking-[0.12em] text-mist uppercase transition-colors hover:text-cream"
            >
              {name}
              <span className="ml-2 text-mist/50">
                {brandCounts[name] ?? 0}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
