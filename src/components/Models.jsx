import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import Magnetic from './Magnetic'
import { useFleet } from '../context/FleetContext'

export default function Models() {
  const ref = useRef(null)
  const { cars, featuredCar } = useFleet()
  const previewCars = cars.filter((c) => !c.featured).slice(0, 6)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            },
          },
        )
      })

      gsap.fromTo(
        '.featured-visual img',
        { scale: 1.15 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.featured-visual',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      id="collection"
      className="relative bg-ink px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="reveal font-headline text-xs font-semibold tracking-[0.3em] text-accent uppercase opacity-0">
            The collection
          </p>
          <h2 className="reveal mt-4 font-headline text-4xl font-extrabold leading-[1.05] tracking-tight text-cream opacity-0 md:text-6xl">
            Icons from every
            <br />
            corner of speed.
          </h2>
        </div>
        <Magnetic className="reveal opacity-0">
          <Link
            to="/garage"
            className="font-headline text-sm font-semibold tracking-[0.12em] text-accent uppercase transition-colors hover:text-cream"
          >
            Open full garage →
          </Link>
        </Magnetic>
      </div>

      <article className="reveal mb-20 grid gap-8 opacity-0 lg:mb-28 lg:grid-cols-12 lg:items-center lg:gap-12">
        <Link
          to={`/garage/${featuredCar.slug}`}
          className="featured-visual relative aspect-[16/10] overflow-hidden lg:col-span-7"
        >
          <img
            src={featuredCar.img}
            alt={`${featuredCar.brand} ${featuredCar.name}`}
            className="h-full w-full object-cover will-change-transform transition-transform duration-700 hover:scale-[1.02]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
        </Link>
        <div className="lg:col-span-5">
          <span className="font-headline text-[11px] font-semibold tracking-[0.28em] text-accent uppercase">
            {featuredCar.tag} · {featuredCar.brand}
          </span>
          <h3 className="mt-3 font-display text-5xl tracking-wide text-cream md:text-7xl">
            {featuredCar.name}
          </h3>
          <p className="mt-2 font-headline text-xs tracking-[0.15em] text-mist uppercase">
            {featuredCar.engine}
          </p>
          <p className="mt-4 max-w-md text-base font-light leading-relaxed text-mist">
            {featuredCar.desc}
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-cream/10 pt-6">
            {[
              ['Power', featuredCar.power],
              ['0–100', featuredCar.sprint],
              ['Top', featuredCar.top],
            ].map(([dt, dd]) => (
              <div key={dt}>
                <dt className="font-headline text-[10px] tracking-[0.2em] text-mist uppercase">
                  {dt}
                </dt>
                <dd className="mt-1 font-headline text-lg font-bold text-cream">
                  {dd}
                </dd>
              </div>
            ))}
          </dl>
          <Magnetic className="mt-8">
            <Link
              to={`/garage/${featuredCar.slug}`}
              className="font-headline text-sm font-semibold tracking-[0.12em] text-accent uppercase transition-colors hover:text-cream"
            >
              Explore {featuredCar.name} →
            </Link>
          </Magnetic>
        </div>
      </article>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {previewCars.map((car) => (
          <Link
            key={car.slug}
            to={`/garage/${car.slug}`}
            className="reveal group block opacity-0"
          >
            <article>
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={car.img}
                  alt={`${car.brand} ${car.name}`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <span className="font-headline text-[10px] font-semibold tracking-[0.25em] text-accent uppercase">
                    {car.brand}
                  </span>
                  <h3 className="mt-1 font-display text-4xl tracking-wide text-cream md:text-5xl">
                    {car.name}
                  </h3>
                  <p className="mt-1 font-headline text-[10px] tracking-[0.12em] text-mist/80 uppercase">
                    {car.engine}
                  </p>
                  <p className="mt-2 max-w-sm text-sm font-light text-mist">
                    {car.desc}
                  </p>
                  <dl className="mt-4 flex gap-6">
                    <div>
                      <dt className="font-headline text-[10px] tracking-[0.2em] text-mist uppercase">
                        Power
                      </dt>
                      <dd className="font-headline text-base font-bold text-cream">
                        {car.power}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-headline text-[10px] tracking-[0.2em] text-mist uppercase">
                        0–100
                      </dt>
                      <dd className="font-headline text-base font-bold text-cream">
                        {car.sprint}
                      </dd>
                    </div>
                  </dl>
                  <span className="mt-3 inline-block font-headline text-[11px] font-semibold tracking-[0.14em] text-accent uppercase opacity-0 transition-opacity group-hover:opacity-100">
                    Open dossier →
                  </span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  )
}
