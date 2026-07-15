import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="flex flex-col items-start justify-between gap-4 border-t border-cream/10 bg-ink px-5 py-10 md:flex-row md:items-center md:px-10">
      <Link
        to="/"
        className="font-display text-2xl tracking-[0.25em] text-cream uppercase"
      >
        Veloce
      </Link>
      <p className="max-w-md text-sm font-light text-mist">
        Multi-marque hypercar showcase · Browse, listen, enjoy · Images & clips
        for illustration · Not affiliated with the marques shown.
      </p>
      <div className="flex flex-wrap items-center gap-6">
        <Link
          to="/timeline"
          className="font-headline text-xs font-semibold tracking-[0.18em] text-mist uppercase transition-colors hover:text-accent"
        >
          Timeline
        </Link>
        <Link
          to="/garage"
          className="font-headline text-xs font-semibold tracking-[0.18em] text-accent uppercase transition-colors hover:text-cream"
        >
          Garage →
        </Link>
      </div>
    </footer>
  )
}
