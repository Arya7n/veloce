import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'
import {
  cars as fleetCars,
  marques,
  getCarBySlug as lookupCar,
  featuredCar as defaultFeatured,
  getCarsChronological,
} from '../data/cars'

const FleetContext = createContext(null)

export function FleetProvider({ children }) {
  const [brandFilter, setBrandFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  /** @type {null | { slug: string, clip: 'exhaust' | 'flyby' }} */
  const [activeMedia, setActiveMedia] = useState(null)

  const brands = useMemo(() => {
    const present = marques.filter((m) =>
      fleetCars.some((c) => c.brand === m),
    )
    return ['All', ...present]
  }, [])

  const brandCounts = useMemo(() => {
    const counts = Object.fromEntries(marques.map((m) => [m, 0]))
    for (const car of fleetCars) {
      if (counts[car.brand] != null) counts[car.brand] += 1
    }
    return counts
  }, [])

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return fleetCars.filter((car) => {
      const brandOk =
        brandFilter === 'All' || car.brand === brandFilter
      if (!brandOk) return false
      if (!q) return true
      const hay = `${car.brand} ${car.name} ${car.engine} ${car.year}`.toLowerCase()
      return hay.includes(q)
    })
  }, [brandFilter, searchQuery])

  const playMedia = useCallback((slug, clip) => {
    setActiveMedia((prev) =>
      prev?.slug === slug && prev?.clip === clip
        ? null
        : { slug, clip },
    )
  }, [])

  const stopMedia = useCallback(() => setActiveMedia(null), [])

  const isMediaPlaying = useCallback(
    (slug, clip) =>
      activeMedia?.slug === slug && activeMedia?.clip === clip,
    [activeMedia],
  )

  const chronological = useMemo(() => getCarsChronological(), [])

  const getCarBySlug = useCallback((slug) => lookupCar(slug), [])

  const getCarsByBrand = useCallback(
    (brand) => fleetCars.filter((c) => c.brand === brand),
    [],
  )

  const value = useMemo(
    () => ({
      cars: fleetCars,
      chronological,
      featuredCar: defaultFeatured,
      marques,
      brands,
      brandCounts,
      brandFilter,
      setBrandFilter,
      searchQuery,
      setSearchQuery,
      filteredCars,
      activeMedia,
      playMedia,
      stopMedia,
      isMediaPlaying,
      getCarBySlug,
      getCarsByBrand,
      totalCars: fleetCars.length,
    }),
    [
      chronological,
      brands,
      brandCounts,
      brandFilter,
      searchQuery,
      filteredCars,
      activeMedia,
      playMedia,
      stopMedia,
      isMediaPlaying,
      getCarBySlug,
      getCarsByBrand,
    ],
  )

  return (
    <FleetContext.Provider value={value}>{children}</FleetContext.Provider>
  )
}

export function useFleet() {
  const ctx = useContext(FleetContext)
  if (!ctx) {
    throw new Error('useFleet must be used within FleetProvider')
  }
  return ctx
}
