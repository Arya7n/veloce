import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { useFleet } from '../context/FleetContext'
import Magnetic from '../components/Magnetic'

function eraLabel(year) {
  if (year < 2010) return '2000s icons'
  if (year < 2015) return 'Hybrid dawn'
  if (year < 2020) return 'Modern peak'
  return 'Current era'
}

export default function TimelinePage() {
  const { chronological, cars } = useFleet()

  const decades = useMemo(() => {
    const groups = []
    let current = null
    for (const car of chronological) {
      const label = eraLabel(car.year)
      if (!current || current.label !== label) {
        current = { label, cars: [] }
        groups.push(current)
      }
      current.cars.push(car)
    }
    return groups
  }, [chronological])

  const lamboLine = chronological.filter((c) => c.brand === 'Lamborghini')

  return (
    <main className="min-h-dvh bg-ink pt-28 pb-24">
      <div className="px-5 md:px-10">
        <p className="font-headline text-xs font-semibold tracking-[0.3em] text-accent uppercase">
          Era timeline
        </p>
        <h1 className="mt-4 max-w-3xl font-headline text-4xl font-extrabold leading-[1.05] tracking-tight text-cream md:text-6xl">
          Scroll the decades.
          <br />
          Watch the bloodlines.
        </h1>
        <p className="mt-5 max-w-xl text-base font-light text-mist md:text-lg">
          Every machine in the garage, ordered by year — from early-2000s icons
          to today&apos;s hybrids. {cars.length} milestones on one line.
        </p>

        {lamboLine.length >= 2 && (
          <div className="mt-12 border border-cream/10 bg-ink-soft p-6 md:p-8">
            <p className="font-headline text-[11px] font-semibold tracking-[0.24em] text-accent uppercase">
              Lineage spotlight · Lamborghini V12
            </p>
            <div className="mt-6 flex flex-wrap items-end gap-3 md:gap-5">
              {lamboLine.map((car, i) => (
                <div key={car.slug} className="flex items-end gap-3 md:gap-5">
                  <Link
                    to={`/garage/${car.slug}`}
                    className="group w-[130px] sm:w-[160px] md:w-[190px]"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={car.img}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2 font-headline text-[10px] tracking-[0.16em] text-mist uppercase">
                      {car.year}
                    </p>
                    <p className="font-display text-2xl tracking-wide text-cream md:text-3xl">
                      {car.name}
                    </p>
                  </Link>
                  {i < lamboLine.length - 1 && (
                    <span className="pb-10 font-headline text-xl text-accent" aria-hidden>
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm font-light text-mist">
              Murciélago → Aventador SVJ → Revuelto — Sant&apos;Agata&apos;s V12
              story in three chapters.
            </p>
          </div>
        )}

        <div className="relative mx-auto mt-16 max-w-3xl md:mt-24">
          <div className="absolute top-2 bottom-2 left-[15px] w-px bg-cream/15 md:left-[23px]" />

          {decades.map((era) => (
            <section key={era.label} className="relative mb-14 last:mb-0">
              <div className="mb-8 flex items-center gap-4">
                <span className="relative z-10 h-3 w-3 shrink-0 rounded-full bg-accent shadow-[0_0_0_6px_rgba(232,185,35,0.15)] md:h-4 md:w-4" />
                <h2 className="font-headline text-sm font-semibold tracking-[0.28em] text-accent uppercase">
                  {era.label}
                </h2>
              </div>

              <ol className="space-y-10 pl-10 md:pl-14">
                {era.cars.map((car) => (
                  <li key={car.slug} className="relative">
                    <span className="absolute top-5 -left-[31px] z-10 h-2 w-2 rounded-full bg-cream/50 md:-left-[39px] md:h-2.5 md:w-2.5" />
                    <Link to={`/garage/${car.slug}`} className="group block">
                      <div className="grid gap-5 sm:grid-cols-[minmax(0,220px)_1fr] sm:items-center md:grid-cols-[minmax(0,280px)_1fr] md:gap-8">
                        <div className="aspect-[16/10] overflow-hidden">
                          <img
                            src={car.img}
                            alt={`${car.brand} ${car.name}`}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                        <div>
                          <p className="font-headline text-xs tracking-[0.2em] text-accent uppercase">
                            {car.year} · {car.brand}
                          </p>
                          <h3 className="mt-1 font-display text-4xl tracking-wide text-cream md:text-5xl">
                            {car.name}
                          </h3>
                          <p className="mt-2 text-sm font-light text-mist">
                            {car.engine} · {car.power} · 0–100 {car.sprint}
                          </p>
                          {car.trivia && (
                            <p className="mt-3 max-w-lg text-sm font-light italic leading-relaxed text-mist/80">
                              Did you know? {car.trivia}
                            </p>
                          )}
                          <span className="mt-4 inline-block font-headline text-[11px] font-semibold tracking-[0.14em] text-accent uppercase transition-colors group-hover:text-cream">
                            Open dossier →
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <div className="mt-20">
          <Magnetic>
            <Link
              to="/garage"
              className="font-headline text-sm font-semibold tracking-[0.12em] text-mist uppercase transition-colors hover:text-accent"
            >
              ← Back to garage
            </Link>
          </Magnetic>
        </div>
      </div>
    </main>
  )
}
