import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const stats = [
  { value: 1500, decimals: 0, unit: 'hp', label: 'Peak output (Regera / Chiron)' },
  { value: 2.4, decimals: 1, unit: 's', label: 'Fastest 0–100 (Chiron)' },
  { value: 10, decimals: 0, unit: '+', label: 'World marques curated' },
]

export default function Performance() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.perf-reveal',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 70%',
          },
        },
      )

      gsap.utils.toArray('.stat-num').forEach((el, i) => {
        const target = stats[i]
        const obj = { n: 0 }
        gsap.to(obj, {
          n: target.value,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          },
          onUpdate: () => {
            el.textContent = obj.n.toFixed(target.decimals)
          },
        })
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      id="performance"
      className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1572982102138-86ca86d6b32e?auto=format&fit=crop&w=2000&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-ink/88" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(232,185,35,0.08),transparent_55%)]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl md:mb-24">
          <p className="perf-reveal font-headline text-xs font-semibold tracking-[0.3em] text-accent uppercase opacity-0">
            Performance
          </p>
          <h2 className="perf-reveal mt-4 font-headline text-4xl font-extrabold leading-[1.05] text-cream opacity-0 md:text-6xl">
            Specs that silence
            <br />
            the room.
          </h2>
        </div>

        <div className="grid gap-12 border-t border-cream/10 pt-12 md:grid-cols-3 md:gap-8">
          {stats.map((s) => (
            <div key={s.label} className="perf-reveal opacity-0">
              <div className="flex items-baseline gap-1">
                <span className="stat-num font-display text-7xl tracking-wide text-accent md:text-8xl">
                  0
                </span>
                <span className="font-headline text-2xl font-bold text-cream">
                  {s.unit}
                </span>
              </div>
              <p className="mt-3 font-headline text-xs tracking-[0.2em] text-mist uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
