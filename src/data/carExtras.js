/**
 * Verified extras: trivia + optional alternate Unsplash photo IDs
 * (only images visually confirmed as the same model).
 * Gallery always starts from the car's hero photo; extras append unique angles.
 */

const img = (id, { w = 1200, h, crop = 'entropy' } = {}) => {
  let url = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`
  if (h) url += `&h=${h}&crop=${crop}`
  return url
}

/** Extract photo-… id from an images.unsplash.com URL */
export function photoIdFromSrc(src) {
  const m = String(src).match(/photo-[\w-]+/)
  return m?.[0] ?? null
}

/**
 * Build 2–3 gallery shots from a verified hero (+ optional alternate IDs).
 * Crop variants keep the same verified car; alternates must be same model.
 */
export function buildGallery(heroSrc, alternates = []) {
  const id = photoIdFromSrc(heroSrc)
  const shots = []

  if (id) {
    shots.push({
      src: img(id, { w: 1600, h: 1000 }),
      label: 'Exterior',
    })
  } else if (heroSrc) {
    shots.push({ src: heroSrc, label: 'Exterior' })
  }

  for (const alt of alternates) {
    const altId = typeof alt === 'string' ? alt : alt.id
    const label = typeof alt === 'string' ? 'Detail' : alt.label
    if (!altId || altId === id) continue
    shots.push({
      src: img(altId, { w: 1400, h: 900 }),
      label,
    })
  }

  if (id && shots.length < 3) {
    shots.push({
      src: img(id, { w: 900, h: 1200, crop: 'top' }),
      label: 'Portrait',
    })
  }

  return shots.slice(0, 3)
}

/** Only alternates confirmed as the same model as the car slug */
const ALTERNATES = {
  'lamborghini-revuelto': [
    { id: 'photo-1777851481719-8cce754219a0', label: 'Doors open' },
  ],
  'lamborghini-murcielago-lp640': [
    { id: 'photo-1733982026357-d471c77f16ff', label: 'V12 bay' },
  ],
}

export const TRIVIA = {
  'pagani-huayra-bc':
    'BC honours Benny Caiola, Horacio Pagani’s first customer — and the car is roughly 30% lighter in key areas than a “standard” Huayra.',
  'pagani-utopia':
    'Utopia is limited to 99 coupes, and Pagani still offers a gated seven-speed manual in the age of dual-clutch gearboxes.',
  'pagani-zonda':
    'Zonda is named after a warm wind from the Andes — and most examples are unique one-offs rather than identical production cars.',
  'koenigsegg-regera':
    'Regera skips a conventional gearbox entirely: Koenigsegg Direct Drive pairs the V8 with three electric motors for seamless thrust.',
  'koenigsegg-jesko':
    'Jesko is named for Jesko von Koenigsegg, Christian’s father — and the Light Speed Transmission can shift without interrupting torque.',
  'lamborghini-revuelto':
    'Revuelto is Lamborghini’s first V12 plug-in hybrid, combining a naturally aspirated twelve with three electric motors for over 1,000 CV.',
  'lamborghini-aventador-svj':
    'SVJ means Super Veloce Jota. In 2018 it briefly held the production-car Nürburgring Nordschleife record.',
  'lamborghini-murcielago-lp640':
    'Murciélago is Spanish for bat — named after a famous fighting bull that survived 28 sword strokes in 1879.',
  'ferrari-sf90-stradale':
    'SF90 nods to Scuderia Ferrari’s 90th anniversary — and it can drive up to about 25 km in full-electric mode.',
  'ferrari-812-superfast':
    'At launch, the 812 Superfast was the most powerful Ferrari production V12 yet — 800 CV from a naturally aspirated engine.',
  'ferrari-f8-tributo':
    '“Tributo” celebrates Ferrari’s most decorated turbo V8; the side intakes and S-duct shape the wake as carefully as the power figures.',
  'mclaren-765lt':
    'LT means Longtail — a McLaren tradition from the F1 GTR. Only 765 coupes were planned, matching the PS horsepower figure.',
  'mclaren-p1':
    'P1 formed the “Holy Trinity” with LaFerrari and the 918 Spyder — three hybrid hypercars unveiled in the same era.',
  'mclaren-senna':
    'Every Senna is named for Ayrton Senna, and the bodywork prioritises downforce so aggressively that comfort was never the brief.',
  'porsche-911-gt3-rs':
    'The 992 GT3 RS borrows NASCAR-style double-wishbone front geometry and a DRS wing — rarities on a road-legal Porsche.',
  'porsche-911-gt3':
    'The 992 GT3 still offers a manual gearbox — a dying art in the supercar world — and a 9,000-rpm flat-six.',
  'porsche-918-spyder':
    'Those top-exit exhausts aren’t styling: they shorten the path of the V8’s exhaust and free space for hybrid hardware.',
  'bugatti-chiron':
    'Chiron is named after Monte Carlo Grand Prix winner Louis Chiron — and each car spends months of hand assembly in Molsheim.',
  'bugatti-veyron':
    'The Veyron’s W16 is essentially two V8s sharing a crank; early cars needed special Bridgestone tyres rated past 400 km/h.',
  'aston-martin-v12-vantage-s':
    'Engineers shoehorned a 5.9-litre V12 into the compact Vantage — once called one of the best-sounding Astons of its decade.',
  'aston-martin-dbs-superleggera':
    '“Superleggera” nods to Touring’s lightweight coachbuilding tradition; the DBS wears exposed carbon and a 5.2-litre twin-turbo V12.',
  'aston-martin-dbs-gt-zagato':
    'Only 19 DBS GT Zagatos exist as part of the DBZ Centenary Collection — each paired conceptually with a DB4 GT Zagato continuation.',
  'mercedes-amg-one':
    'The AMG ONE’s hybrid power unit is derived from Formula 1 — a 1.6-litre turbo V6 that revs beyond 11,000 rpm.',
  'mercedes-amg-gt-r':
    'AMG developed the GT R with the Nürburgring in mind; the Panamericana grille and fixed wing became its visual signature.',
}

export function enrichCar(car) {
  const alts = ALTERNATES[car.slug] || []
  return {
    ...car,
    trivia: car.trivia || TRIVIA[car.slug] || null,
    gallery: car.gallery?.length
      ? car.gallery
      : buildGallery(car.img, alts),
  }
}

export function enrichFleet(list) {
  return list.map(enrichCar)
}
