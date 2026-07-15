import { Link, useLocation } from 'react-router-dom'
import Magnetic from './Magnetic'

export default function Nav() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  const sectionLink = (hash, label) =>
    isHome ? (
      <a
        href={hash}
        className="font-headline text-xs font-semibold tracking-[0.2em] text-mist uppercase transition-colors hover:text-accent"
      >
        {label}
      </a>
    ) : (
      <Link
        to={`/${hash}`}
        className="font-headline text-xs font-semibold tracking-[0.2em] text-mist uppercase transition-colors hover:text-accent"
      >
        {label}
      </Link>
    )

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-5 py-5 md:px-10 md:py-6">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/80 to-transparent" />
      <Magnetic>
        <Link
          to="/"
          className="relative font-display text-2xl tracking-[0.25em] text-cream uppercase"
        >
          Veloce
        </Link>
      </Magnetic>
      <ul className="relative hidden items-center gap-8 md:flex">
        <li>{sectionLink('#collection', 'Collection')}</li>
        <li>
          <Link
            to="/garage"
            className="font-headline text-xs font-semibold tracking-[0.2em] text-mist uppercase transition-colors hover:text-accent"
          >
            Garage
          </Link>
        </li>
        <li>
          <Link
            to="/timeline"
            className="font-headline text-xs font-semibold tracking-[0.2em] text-mist uppercase transition-colors hover:text-accent"
          >
            Timeline
          </Link>
        </li>
        <li>{sectionLink('#marques', 'Marques')}</li>
        <li>{sectionLink('#performance', 'Performance')}</li>
        <li>{sectionLink('#atelier', 'Atelier')}</li>
      </ul>
      <Magnetic>
        <Link
          to="/garage"
          className="relative border border-accent/60 px-5 py-2.5 font-headline text-xs font-semibold tracking-[0.18em] text-accent uppercase transition-colors hover:bg-accent hover:text-ink"
        >
          Enter garage
        </Link>
      </Magnetic>
    </nav>
  )
}
