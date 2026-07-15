import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const shots = [
  {
    src: 'https://images.unsplash.com/photo-1600710998098-1d6dd4636815?auto=format&fit=crop&w=1000&q=85',
    alt: 'Koenigsegg Regera detail',
    className: 'md:col-span-7 aspect-[16/10]',
  },
  {
    src: 'https://images.unsplash.com/photo-1743356970412-e2eee477e5bf?auto=format&fit=crop&w=1000&q=85',
    alt: 'Porsche 911 GT3 RS indoors',
    className: 'md:col-span-5 aspect-[4/5] md:mt-16',
  },
  {
    src: 'https://images.unsplash.com/photo-1596711715198-16788fb84007?auto=format&fit=crop&w=1000&q=85',
    alt: 'Lamborghini Aventador SVJ on the road',
    className: 'md:col-span-8 md:col-start-3 aspect-[21/9]',
  },
]

export default function Craft() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.craft-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          },
        )
      })

      gsap.utils.toArray('.craft-shot img').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.2 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      id="atelier"
      className="bg-ink-soft px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mb-16 max-w-2xl md:mb-20">
        <p className="craft-reveal font-headline text-xs font-semibold tracking-[0.3em] text-accent uppercase opacity-0">
          The atelier
        </p>
        <h2 className="craft-reveal mt-4 font-headline text-4xl font-extrabold leading-[1.05] text-cream opacity-0 md:text-6xl">
          Curated for those
          <br />
          who demand more.
        </h2>
        <p className="craft-reveal mt-6 max-w-lg text-base font-light leading-relaxed text-mist opacity-0 md:text-lg">
          Private viewings, provenance checks, and white-glove delivery —
          whether it&apos;s a Pagani from Modena or a Koenigsegg from Ängelholm.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-12 md:gap-6">
        {shots.map((shot) => (
          <figure
            key={shot.alt}
            className={`craft-reveal craft-shot relative overflow-hidden opacity-0 ${shot.className}`}
          >
            <img
              src={shot.src}
              alt={shot.alt}
              className="h-full w-full object-cover will-change-transform"
              loading="lazy"
            />
          </figure>
        ))}
      </div>
    </section>
  )
}
