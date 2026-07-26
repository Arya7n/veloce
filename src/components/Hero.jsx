import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import Magnetic from './Magnetic'
import { heroImage } from '../data/cars'

const LETTERS = 'VELOCE'.split('')

export default function Hero({ ready, animate = true }) {
  const sectionRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    if (!ready) return

    const ctx = gsap.context(() => {
      if (!animate) {
        gsap.set(imgRef.current, { scale: 1.03 })
        gsap.set('.hero-letter', { y: 0, opacity: 1, rotateX: 0 })
        gsap.set('.hero-line', { y: 0, opacity: 1 })
        gsap.set('.hero-cta', { y: 0, opacity: 1 })
        gsap.set('.hero-scroll', { opacity: 1 })
      } else {
        // Soft entrance that mostly finishes under the loader curtain
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.fromTo(
          imgRef.current,
          { scale: 1.08 },
          { scale: 1.03, duration: 1.6, ease: 'power2.out' },
          0,
        )
          .fromTo(
            '.hero-letter',
            { y: 48, opacity: 0, rotateX: -18 },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              duration: 0.7,
              stagger: 0.04,
              ease: 'power3.out',
            },
            0.05,
          )
          .fromTo(
            '.hero-line',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 },
            0.35,
          )
          .fromTo(
            '.hero-cta',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5 },
            0.5,
          )
          .fromTo(
            '.hero-scroll',
            { opacity: 0 },
            { opacity: 1, duration: 0.45 },
            0.65,
          )
      }

      gsap.to(imgRef.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [ready, animate])

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-dvh items-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          ref={imgRef}
          src={heroImage.src}
          alt={heroImage.alt}
          className="h-full w-full scale-[1.08] object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.35)_0%,rgba(7,7,7,0.15)_35%,rgba(7,7,7,0.75)_75%,rgba(7,7,7,0.95)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(232,185,35,0.12),transparent_50%)]" />
      </div>

      <div className="relative z-10 w-full px-5 pb-24 md:px-10 md:pb-28">
        <h1
          className="font-display text-[22vw] leading-[0.85] tracking-[0.06em] text-cream md:text-[14vw]"
          aria-label="Veloce"
          style={{ perspective: 800 }}
        >
          {LETTERS.map((letter, i) => (
            <span
              key={`${letter}-${i}`}
              className={`hero-letter inline-block origin-bottom ${animate ? 'opacity-0' : ''}`}
            >
              {letter}
            </span>
          ))}
        </h1>

        <p
          className={`hero-line mt-4 max-w-xl font-headline text-2xl font-semibold tracking-tight text-cream md:text-3xl ${animate ? 'opacity-0' : ''}`}
        >
          The world&apos;s rarest machines. One roof.
        </p>
        <p
          className={`hero-line mt-3 max-w-lg text-base font-light text-mist md:text-lg ${animate ? 'opacity-0' : ''}`}
        >
          From Pagani to Koenigsegg, Ferrari to McLaren — curated hypercars for
          those who collect the extraordinary.
        </p>

        <div
          className={`hero-cta mt-8 flex flex-wrap items-center gap-4 ${animate ? 'opacity-0' : ''}`}
        >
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
            <a
              href="#collection"
              className="inline-flex border border-cream/35 px-7 py-3.5 font-headline text-xs font-semibold tracking-[0.18em] text-cream uppercase transition-colors hover:border-accent hover:text-accent"
            >
              Preview collection
            </a>
          </Magnetic>
        </div>
      </div>

      <div
        className={`hero-scroll absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex ${animate ? 'opacity-0' : ''}`}
      >
        <span className="font-headline text-[10px] tracking-[0.3em] text-mist uppercase">
          Scroll
        </span>
        <div className="h-10 w-px overflow-hidden bg-mist/30">
          <div className="h-full w-full origin-top animate-[scrollPulse_1.6s_ease-in-out_infinite] bg-accent" />
        </div>
      </div>

      <style>{`
        @keyframes scrollPulse {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(0%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  )
}
