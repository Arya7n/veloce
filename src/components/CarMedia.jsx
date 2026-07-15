import { useFleet } from '../context/FleetContext'

function youtubeEmbed(id, autoplay = false) {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    ...(autoplay ? { autoplay: '1' } : {}),
  })
  return `https://www.youtube-nocookie.com/embed/${id}?${params}`
}

export default function CarMedia({ car }) {
  const { playMedia, isMediaPlaying, stopMedia } = useFleet()

  const clips = [
    {
      key: 'exhaust',
      label: 'Exhaust note',
      hint: car.sound,
      id: car.media?.exhaust,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11 5L6 9H3v6h3l5 4V5zM16.5 12a2.5 2.5 0 010-5M19.5 12a5.5 5.5 0 000-5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      key: 'flyby',
      label: 'Flyby',
      hint: 'Watch it rip past',
      id: car.media?.flyby,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ]

  const activeClip = clips.find((c) => isMediaPlaying(car.slug, c.key))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {clips.map((clip) => {
          if (!clip.id) return null
          const isOn = isMediaPlaying(car.slug, clip.key)
          return (
            <button
              key={clip.key}
              type="button"
              onClick={() =>
                isOn ? stopMedia() : playMedia(car.slug, clip.key)
              }
              className={`group inline-flex items-center gap-3 border px-5 py-3 font-headline text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                isOn
                  ? 'border-accent bg-accent text-ink'
                  : 'border-cream/25 text-cream hover:border-accent hover:text-accent'
              }`}
            >
              <span className={isOn ? 'text-ink' : 'text-accent'}>{clip.icon}</span>
              {isOn ? `Stop ${clip.label}` : `Play ${clip.label}`}
            </button>
          )
        })}
      </div>

      {activeClip && (
        <div className="overflow-hidden border border-cream/10 bg-ink-soft">
          <div className="relative aspect-video w-full">
            <iframe
              key={`${car.slug}-${activeClip.key}`}
              title={`${car.brand} ${car.name} ${activeClip.key}`}
              src={youtubeEmbed(activeClip.id, true)}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="border-t border-cream/10 px-4 py-3 text-sm font-light text-mist">
            {activeClip.hint}
            <span className="ml-2 text-mist/60">· public clip</span>
          </p>
        </div>
      )}

      {!activeClip && (
        <p className="text-sm font-light text-mist/70">
          Hit exhaust note or flyby to load a short clip — turn the volume up.
        </p>
      )}
    </div>
  )
}
