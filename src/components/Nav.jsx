import Magnetic from './Magnetic'

export default function Nav() {
  return (
    <nav className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-5 py-5 md:px-10 md:py-6">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/80 to-transparent" />
      <Magnetic>
        <a
          href="#top"
          className="relative font-display text-2xl tracking-[0.25em] text-cream uppercase"
        >
          Veloce
        </a>
      </Magnetic>
      <ul className="relative hidden items-center gap-8 md:flex">
        {[
          ['#collection', 'Collection'],
          ['#marques', 'Marques'],
          ['#performance', 'Performance'],
          ['#atelier', 'Atelier'],
        ].map(([href, label]) => (
          <li key={href}>
            <a
              href={href}
              className="font-headline text-xs font-semibold tracking-[0.2em] text-mist uppercase transition-colors hover:text-accent"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <Magnetic>
        <a
          href="#contact"
          className="relative border border-accent/60 px-5 py-2.5 font-headline text-xs font-semibold tracking-[0.18em] text-accent uppercase transition-colors hover:bg-accent hover:text-ink"
        >
          Enquire
        </a>
      </Magnetic>
    </nav>
  )
}
