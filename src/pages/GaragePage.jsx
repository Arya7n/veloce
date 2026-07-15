import { Link, useSearchParams } from 'react-router-dom'
import { useEffect } from 'react'
import { useFleet } from '../context/FleetContext'
import Magnetic from '../components/Magnetic'

export default function GaragePage() {
  const [params, setParams] = useSearchParams()
  const {
    brands,
    brandFilter,
    setBrandFilter,
    searchQuery,
    setSearchQuery,
    filteredCars,
    brandCounts,
    totalCars,
  } = useFleet()

  useEffect(() => {
    const brand = params.get('brand')
    if (brand && brands.includes(brand)) {
      setBrandFilter(brand)
    }
  }, [params, brands, setBrandFilter])

  const selectBrand = (brand) => {
    setBrandFilter(brand)
    if (brand === 'All') {
      params.delete('brand')
    } else {
      params.set('brand', brand)
    }
    setParams(params, { replace: true })
  }

  return (
    <main className="min-h-dvh bg-ink pt-28 pb-24">
      <div className="px-5 md:px-10">
        <p className="font-headline text-xs font-semibold tracking-[0.3em] text-accent uppercase">
          The garage
        </p>
        <h1 className="mt-4 max-w-3xl font-headline text-4xl font-extrabold leading-[1.05] tracking-tight text-cream md:text-6xl">
          Browse the machines.
          <br />
          Hear them breathe.
        </h1>
        <p className="mt-5 max-w-xl text-base font-light text-mist md:text-lg">
          {totalCars} verified machines across {brands.length - 1} marques.
          Filter, search, open a dossier — exhaust notes and flybys on every
          car.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search marque, model, engine…"
            className="w-full max-w-md border border-cream/20 bg-ink-soft px-4 py-3 font-headline text-xs tracking-[0.12em] text-cream uppercase outline-none placeholder:text-mist/50 focus:border-accent"
            aria-label="Search cars"
          />
          <p className="font-headline text-[11px] tracking-[0.2em] text-mist/70 uppercase">
            {filteredCars.length} shown
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => selectBrand(brand)}
              className={`border px-4 py-2 font-headline text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                brandFilter === brand
                  ? 'border-accent bg-accent text-ink'
                  : 'border-cream/20 text-mist hover:border-accent hover:text-accent'
              }`}
            >
              {brand}
              {brand !== 'All' && brandCounts[brand] != null
                ? ` (${brandCounts[brand]})`
                : ''}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredCars.map((car) => (
            <Link
              key={car.slug}
              to={`/garage/${car.slug}`}
              className="group block"
            >
              <article className="relative overflow-hidden bg-ink-soft">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={car.img}
                    alt={`${car.brand} ${car.name}`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <span className="font-headline text-[10px] font-semibold tracking-[0.25em] text-accent uppercase">
                      {car.brand}
                      {car.year ? ` · ${car.year}` : ''}
                    </span>
                    <h2 className="mt-1 font-display text-4xl tracking-wide text-cream md:text-5xl">
                      {car.name}
                    </h2>
                    <p className="mt-1 font-headline text-[10px] tracking-[0.12em] text-mist/80 uppercase">
                      {car.engine}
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
                    <span className="mt-4 inline-block font-headline text-[11px] font-semibold tracking-[0.16em] text-accent uppercase transition-colors group-hover:text-cream">
                      Open dossier →
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {filteredCars.length === 0 && (
          <p className="mt-16 text-mist">
            No machines match that filter. Try another marque or clear search.
          </p>
        )}

        <div className="mt-16">
          <Magnetic>
            <Link
              to="/"
              className="font-headline text-sm font-semibold tracking-[0.12em] text-mist uppercase transition-colors hover:text-accent"
            >
              ← Back to home
            </Link>
          </Magnetic>
        </div>
      </div>
    </main>
  )
}
