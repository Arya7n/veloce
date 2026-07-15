import { useEffect, useState } from 'react'

export default function CarGallery({ car }) {
  const shots = car.gallery?.length
    ? car.gallery
    : [{ src: car.img, label: 'Exterior' }]
  const [active, setActive] = useState(0)
  const current = shots[active] ?? shots[0]

  useEffect(() => {
    setActive(0)
  }, [car.slug])

  return (
    <div>
      <p className="font-headline text-xs font-semibold tracking-[0.3em] text-accent uppercase">
        Gallery
      </p>
      <p className="mt-2 text-sm font-light text-mist">
        {shots.length} verified angle{shots.length === 1 ? '' : 's'}
      </p>

      <div className="relative mt-6 aspect-[16/10] overflow-hidden bg-ink-soft">
        <img
          key={current.src}
          src={current.src}
          alt={`${car.brand} ${car.name} — ${current.label}`}
          className="h-full w-full object-cover"
        />
        <span className="absolute bottom-4 left-4 border border-cream/20 bg-ink/70 px-3 py-1.5 font-headline text-[10px] tracking-[0.2em] text-cream uppercase backdrop-blur-sm">
          {current.label}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3">
        {shots.map((shot, i) => (
          <button
            key={`${shot.src}-${shot.label}`}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show ${shot.label}`}
            className={`relative aspect-[4/3] overflow-hidden border transition-colors ${
              i === active
                ? 'border-accent'
                : 'border-cream/10 hover:border-cream/30'
            }`}
          >
            <img
              src={shot.src}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <span className="absolute inset-x-0 bottom-0 bg-ink/75 px-2 py-1 font-headline text-[9px] tracking-[0.14em] text-mist uppercase">
              {shot.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
