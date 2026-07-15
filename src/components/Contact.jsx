import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import Magnetic from './Magnetic'

export default function Contact() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 65%',
          },
        },
      )

      gsap.to('.contact-img', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      id="contact"
      className="relative flex min-h-[85dvh] items-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1748514331951-a4f2a5c07d08?auto=format&fit=crop&w=2000&q=85"
          alt="Pagani hypercar in a grassy field"
          className="contact-img h-[120%] w-full object-cover will-change-transform"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,7,7,0.85)_0%,rgba(7,7,7,0.35)_100%)]" />
      </div>

      <div className="relative z-10 px-5 py-24 md:px-10 md:py-32">
        <h2 className="contact-reveal font-headline text-5xl font-extrabold leading-[1.05] text-cream opacity-0 md:text-7xl">
          Still scrolling?
          <br />
          Go hear them.
        </h2>
        <p className="contact-reveal mt-5 max-w-md text-base font-light text-mist opacity-0 md:text-lg">
          Open the garage for dossiers and sound clips, or walk the era timeline
          from Murciélago to Revuelto. Pure showcase — look around, have fun.
        </p>
        <div className="contact-reveal mt-10 flex flex-wrap gap-4 opacity-0">
          <Magnetic>
            <Link
              to="/garage"
              className="group inline-flex items-center gap-3 bg-accent px-7 py-3.5 font-headline text-xs font-bold tracking-[0.18em] text-ink uppercase transition-colors hover:bg-cream"
            >
              Enter the garage
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              to="/timeline"
              className="inline-flex border border-cream/40 px-7 py-3.5 font-headline text-xs font-semibold tracking-[0.18em] text-cream uppercase transition-colors hover:border-accent hover:text-accent"
            >
              Era timeline
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  )
}
