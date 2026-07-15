export default function Footer() {
  return (
    <footer className="flex flex-col items-start justify-between gap-4 border-t border-cream/10 bg-ink px-5 py-10 md:flex-row md:items-center md:px-10">
      <div className="font-display text-2xl tracking-[0.25em] text-cream uppercase">
        Veloce
      </div>
      <p className="max-w-md text-sm font-light text-mist">
        Multi-marque hypercar showcase · Images for illustration · Not
        affiliated with the marques shown.
      </p>
    </footer>
  )
}
