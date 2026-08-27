import { Link, useParams, Navigate } from 'react-router-dom'
import { useFleet } from '../context/FleetContext'
import CarMedia from '../components/CarMedia'
import CarGallery from '../components/CarGallery'
import Magnetic from '../components/Magnetic'

export default function CarDetailPage() {
  const { slug } = useParams() 
  const { getCarBySlug, cars } = useFleet()
  const car = getCarBySlug(slug)

  if (!car) {
    return <Navigate to="/garage" replace />
  }

  const index = cars.findIndex((c) => c.slug === car.slug)
  const prev = cars[(index - 1 + cars.length) % cars.length]
  const next = cars[(index + 1) % cars.length]

  const specs = [
    ['Power', car.power],
    ['0–100 km/h', car.sprint],
    ['Top speed', car.top],
    ['Engine', car.engine],
    ['Transmission', car.transmission],
    ['Drivetrain', car.drivetrain],
    ['Dry / curb weight', car.weight],
    ['Production', car.production],
  ]

  return (
    <main className="min-h-dvh bg-ink">
      <section className="relative min-h-[70dvh] overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src={car.img}
            alt={`${car.brand} ${car.name}`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.45)_0%,rgba(7,7,7,0.25)_40%,rgba(7,7,7,0.92)_100%)]" />
        </div>

        <div className="relative z-10 flex min-h-[70dvh] flex-col justify-end px-5 pb-14 md:px-10 md:pb-20">
          <Magnetic>
            <Link
              to="/garage"
              className="mb-8 inline-flex w-fit font-headline text-xs font-semibold tracking-[0.2em] text-mist uppercase transition-colors hover:text-accent"
            >
              ← Garage
            </Link>
          </Magnetic>
          <span className="font-headline text-[11px] font-semibold tracking-[0.28em] text-accent uppercase">
            {car.brand}
            {car.year ? ` · ${car.year}` : ''}
            {car.tag ? ` · ${car.tag}` : ''}
          </span>
          <h1 className="mt-3 font-display text-6xl tracking-wide text-cream md:text-8xl">
            {car.name}
          </h1>
          <p className="mt-2 max-w-2xl font-headline text-sm tracking-[0.12em] text-mist uppercase md:text-base">
            {car.engine}
          </p>
        </div>
      </section>

      {car.trivia && (
        <aside className="border-b border-cream/10 bg-ink-soft px-5 py-8 md:px-10">
          <p className="font-headline text-[11px] font-semibold tracking-[0.28em] text-accent uppercase">
            Did you know?
          </p>
          <p className="mt-3 max-w-3xl text-lg font-light leading-relaxed text-cream/90 md:text-xl">
            {car.trivia}
          </p>
        </aside>
      )}

      <section className="grid gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="font-headline text-xs font-semibold tracking-[0.3em] text-accent uppercase">
            The story
          </p>
          <p className="mt-4 text-lg font-light leading-relaxed text-cream/90 md:text-xl">
            {car.story}
          </p>
          <p className="mt-6 text-base font-light leading-relaxed text-mist">
            {car.desc}
          </p>

          {car.highlights?.length > 0 && (
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {car.highlights.map((item) => (
                <li
                  key={item}
                  className="border-l border-accent/50 pl-4 text-sm font-light text-mist"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-14">
            <CarGallery car={car} />
          </div>

          <div className="mt-14">
            <p className="font-headline text-xs font-semibold tracking-[0.3em] text-accent uppercase">
              Sound & motion
            </p>
            <p className="mt-3 mb-6 max-w-lg text-sm font-light text-mist">
              Play the exhaust note or a flyby clip. Volume up recommended.
            </p>
            <CarMedia car={car} />
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="border border-cream/10 bg-ink-soft p-6 md:p-8">
            <p className="font-headline text-xs font-semibold tracking-[0.28em] text-accent uppercase">
              Specs
            </p>
            <dl className="mt-6 space-y-4">
              {specs.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 border-b border-cream/10 pb-3"
                >
                  <dt className="font-headline text-[10px] tracking-[0.2em] text-mist uppercase">
                    {label}
                  </dt>
                  <dd className="text-right font-headline text-sm font-semibold text-cream">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Magnetic className="mt-6">
            <Link
              to="/timeline"
              className="inline-flex font-headline text-xs font-semibold tracking-[0.16em] text-mist uppercase transition-colors hover:text-accent"
            >
              See where it sits on the timeline →
            </Link>
          </Magnetic>
        </aside>
      </section>

      <nav className="flex flex-col justify-between gap-6 border-t border-cream/10 px-5 py-10 sm:flex-row md:px-10">
        <Link
          to={`/garage/${prev.slug}`}
          className="font-headline text-xs font-semibold tracking-[0.16em] text-mist uppercase transition-colors hover:text-accent"
        >
          ← {prev.brand} {prev.name}
        </Link>
        <Link
          to={`/garage/${next.slug}`}
          className="font-headline text-xs font-semibold tracking-[0.16em] text-mist uppercase transition-colors hover:text-accent sm:text-right"
        >
          {next.brand} {next.name} →
        </Link>
      </nav>
    </main>
  )
}
