import { useEffect, useMemo, useRef, useState } from 'react'
import { MapCanvas } from './MapCanvas'
import {
  CATEGORY_META,
  FILTER_CATEGORIES,
  LAYER_OPTIONS,
  SEARCHABLE_PLACES,
  getNearbySummary,
  resolvePlaceName,
  type MapLayerId,
  type MapPlace,
  type SelectedLocation,
  type TourismCategory,
} from './gisConfig'

export interface GisMapPreviewProps {
  onOpenFullMap?: () => void
  onExploreNearby?: (location: SelectedLocation) => void
  onConfirmLocation?: (location: SelectedLocation) => void
}

function SearchIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M13.5 13.5L17 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-forest-800 shadow-sm backdrop-blur-md transition-colors duration-200 hover:bg-white hover:text-forest-900"
    >
      {children}
    </button>
  )
}

export function GisMapPreview({
  onOpenFullMap,
  onExploreNearby,
  onConfirmLocation,
}: GisMapPreviewProps) {
  const [activeCategories, setActiveCategories] = useState<TourismCategory[]>([
    ...FILTER_CATEGORIES,
  ])
  const [layer, setLayer] = useState<MapLayerId>('standard')
  const [layersOpen, setLayersOpen] = useState(false)
  const [selectMode, setSelectMode] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<SelectedLocation | null>(
    null,
  )
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [flyTo, setFlyTo] = useState<[number, number] | null>(null)
  const [zoomCommand, setZoomCommand] = useState<{
    type: 'in' | 'out' | 'locate'
    id: number
  } | null>(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const mapShellRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)

  const suggestions = useMemo(() => {
    const value = query.trim().toLowerCase()
    if (!value) return SEARCHABLE_PLACES.slice(0, 6)
    return SEARCHABLE_PLACES.filter((place) =>
      place.name.toLowerCase().includes(value),
    ).slice(0, 7)
  }, [query])

  const nearby = selectedLocation ? getNearbySummary(selectedLocation) : null

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleCategory = (category: TourismCategory) => {
    setActiveCategories((current) => {
      if (current.includes(category)) {
        return current.filter((item) => item !== category)
      }
      return [...current, category]
    })
  }

  const applyLocation = (lat: number, lng: number, name?: string) => {
    const resolved = resolvePlaceName(lat, lng)
    const next: SelectedLocation = {
      ...resolved,
      name: name ?? resolved.name,
      location:
        name && !name.toLowerCase().includes('jharkhand')
          ? 'Jharkhand'
          : resolved.location,
      lat: Number(lat.toFixed(4)),
      lng: Number(lng.toFixed(4)),
      confirmed: false,
    }
    setSelectedLocation(next)
    setFlyTo([lat, lng])
    setSelectMode(false)
  }

  const handleSearchSelect = (name: string, lat: number, lng: number) => {
    setQuery(name)
    setSearchOpen(false)
    applyLocation(lat, lng, name)
  }

  const handlePlaceSelect = (place: MapPlace) => {
    applyLocation(place.lat, place.lng, place.name)
  }

  const handleFullscreen = () => {
    const node = mapShellRef.current
    if (!node) return
    if (document.fullscreenElement) {
      void document.exitFullscreen()
      return
    }
    void node.requestFullscreen()
  }

  return (
    <section
      aria-labelledby="gis-map-heading"
      className="bg-beige-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2
              id="gis-map-heading"
              className="text-3xl font-bold tracking-tight text-forest-900 sm:text-4xl"
            >
              Explore Jharkhand on the Map
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-earth-600/85 sm:text-lg">
              Discover destinations, experiences, homestays, cultural sites,
              markets, and tourist facilities across Jharkhand.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-forest-700/10 bg-white px-3 py-1.5 text-xs font-medium text-forest-800 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-500 opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-forest-600" />
              </span>
              Live Interactive Tourism Map
            </p>
          </div>
        </div>

        <div
          ref={mapShellRef}
          className="relative mt-8 overflow-hidden rounded-[24px] border border-beige-200 bg-white shadow-[0_12px_48px_rgba(26,61,43,0.1)] sm:mt-10"
        >
          <div className="h-[460px] w-full sm:h-[500px] lg:h-[600px]">
            <MapCanvas
              activeCategories={activeCategories}
              layer={layer}
              selectMode={selectMode}
              selectedLocation={selectedLocation}
              flyTo={flyTo}
              zoomCommand={zoomCommand}
              onMapClick={(lat, lng) => applyLocation(lat, lng)}
              onPlaceSelect={handlePlaceSelect}
            />
          </div>

          {/* Search */}
          <div
            ref={searchRef}
            className="absolute left-3 right-3 top-3 z-[500] sm:left-1/2 sm:right-auto sm:w-[min(100%-1.5rem,460px)] sm:-translate-x-1/2"
          >
            <div className="rounded-2xl border border-white/70 bg-white/95 shadow-[0_8px_32px_rgba(10,31,20,0.12)] backdrop-blur-md">
              <div className="flex items-center gap-2 px-3 py-2.5">
                <SearchIcon className="h-4 w-4 shrink-0 text-forest-700/60" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setSearchOpen(true)
                  }}
                  onFocus={() => setSearchOpen(true)}
                  placeholder="🔍 Search a place, destination, village, waterfall..."
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && suggestions[0]) {
                      event.preventDefault()
                      handleSearchSelect(
                        suggestions[0].name,
                        suggestions[0].lat,
                        suggestions[0].lng,
                      )
                    }
                  }}
                  className="min-w-0 flex-1 bg-transparent text-sm text-forest-900 placeholder:text-earth-600/50 focus:outline-none"
                />
              </div>
              {searchOpen && suggestions.length > 0 && (
                <ul className="border-t border-beige-100 py-1.5">
                  {suggestions.map((place) => (
                    <li key={`${place.name}-${place.lat}`}>
                      <button
                        type="button"
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-earth-700 hover:bg-beige-50 hover:text-forest-800"
                        onClick={() =>
                          handleSearchSelect(place.name, place.lat, place.lng)
                        }
                      >
                        <span aria-hidden="true">📍</span>
                        <span className="truncate">{place.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Select location */}
          <button
            type="button"
            onClick={() => setSelectMode((value) => !value)}
            className={[
              'absolute right-3 top-[4.25rem] z-[500] inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold shadow-sm backdrop-blur-md transition-all duration-200 sm:top-3 sm:right-16 lg:right-[4.75rem]',
              selectMode
                ? 'border-forest-700/20 bg-forest-800 text-white'
                : 'border-white/70 bg-white/85 text-forest-800 hover:bg-white',
            ].join(' ')}
          >
            <span aria-hidden="true">📍</span>
            <span>{selectMode ? 'Click on map' : 'Select Location'}</span>
          </button>

          {/* Category filters */}
          <div
            className={[
              'absolute left-3 right-3 z-[500] lg:bottom-auto lg:left-3 lg:right-auto lg:top-24',
              selectedLocation
                ? 'bottom-[11.5rem] sm:bottom-[4.75rem] lg:bottom-auto'
                : 'bottom-[4.75rem] lg:bottom-auto',
            ].join(' ')}
          >
            <div className="rounded-2xl border border-white/70 bg-white/90 p-2 shadow-[0_8px_28px_rgba(10,31,20,0.1)] backdrop-blur-md lg:w-[220px] lg:p-3">
              <div className="mb-2 hidden items-center justify-between px-1 lg:flex">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-earth-600/70">
                  Explore by Category
                </p>
              </div>
              <button
                type="button"
                className="mb-2 flex w-full items-center justify-between px-1 text-xs font-semibold uppercase tracking-[0.12em] text-earth-600/70 lg:hidden"
                onClick={() => setFiltersOpen((open) => !open)}
              >
                <span>Explore by Category</span>
                <span>{filtersOpen ? '−' : '+'}</span>
              </button>
              <div
                className={[
                  'flex gap-2 overflow-x-auto pb-0.5 lg:flex-col lg:overflow-visible',
                  filtersOpen ? 'flex' : 'hidden lg:flex',
                ].join(' ')}
              >
                {FILTER_CATEGORIES.map((category) => {
                  const meta = CATEGORY_META[category]
                  const active = activeCategories.includes(category)
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleCategory(category)}
                      className={[
                        'inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200',
                        active
                          ? 'bg-forest-800 text-white'
                          : 'bg-beige-50 text-earth-700 hover:bg-beige-100',
                      ].join(' ')}
                    >
                      <span aria-hidden="true">{meta.emoji}</span>
                      <span>{meta.label.replace(' & Heritage', '')}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Map controls */}
          <div className="absolute right-3 top-[7.5rem] z-[500] flex flex-col gap-2 sm:top-16 lg:top-24">
            <div className="flex flex-col gap-1.5 rounded-2xl border border-white/70 p-1.5 shadow-[0_8px_28px_rgba(10,31,20,0.1)]">
              <ControlButton
                label="Zoom in"
                onClick={() => setZoomCommand({ type: 'in', id: Date.now() })}
              >
                +
              </ControlButton>
              <ControlButton
                label="Zoom out"
                onClick={() => setZoomCommand({ type: 'out', id: Date.now() })}
              >
                −
              </ControlButton>
              <ControlButton
                label="Current location"
                onClick={() =>
                  setZoomCommand({ type: 'locate', id: Date.now() })
                }
              >
                ⌖
              </ControlButton>
              <ControlButton label="Fullscreen" onClick={handleFullscreen}>
                ⛶
              </ControlButton>
              <div className="relative">
                <ControlButton
                  label="Layers"
                  onClick={() => setLayersOpen((open) => !open)}
                >
                  ▤
                </ControlButton>
                {layersOpen && (
                  <div className="absolute right-12 top-0 min-w-[180px] overflow-hidden rounded-2xl border border-beige-200 bg-white py-1.5 shadow-[0_8px_28px_rgba(26,61,43,0.12)]">
                    {LAYER_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setLayer(option.id)
                          setLayersOpen(false)
                        }}
                        className={[
                          'flex w-full px-3 py-2 text-left text-sm',
                          layer === option.id
                            ? 'bg-forest-900/5 font-medium text-forest-800'
                            : 'text-earth-700 hover:bg-beige-50',
                        ].join(' ')}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Location info panel */}
          {selectedLocation && (
            <div className="absolute bottom-3 left-3 right-3 z-[600] rounded-2xl border border-beige-200 bg-white p-4 shadow-[0_12px_40px_rgba(10,31,20,0.16)] sm:left-auto sm:right-3 sm:w-[280px] lg:bottom-auto lg:top-24 lg:right-[4.75rem]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-earth-600/60">
                Selected Location
              </p>
              <p className="mt-2 text-sm font-semibold text-forest-900">
                📍 {selectedLocation.name}
              </p>
              <p className="text-xs text-earth-600/80">{selectedLocation.location}</p>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-earth-700">
                <div>
                  <dt className="text-earth-600/60">Latitude</dt>
                  <dd className="font-medium">{selectedLocation.lat.toFixed(4)}</dd>
                </div>
                <div>
                  <dt className="text-earth-600/60">Longitude</dt>
                  <dd className="font-medium">{selectedLocation.lng.toFixed(4)}</dd>
                </div>
              </dl>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  className="flex-1 rounded-xl bg-forest-800 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-700"
                  onClick={() => {
                    const confirmed = { ...selectedLocation, confirmed: true }
                    setSelectedLocation(confirmed)
                    onConfirmLocation?.(confirmed)
                  }}
                >
                  Confirm Location
                </button>
                <button
                  type="button"
                  className="rounded-xl border border-beige-200 px-3 py-2 text-xs font-semibold text-earth-700 hover:bg-beige-50"
                  onClick={() => {
                    setSelectMode(true)
                    setSelectedLocation(null)
                  }}
                >
                  Change
                </button>
              </div>
            </div>
          )}

          {/* Nearby panel */}
          {selectedLocation && nearby && (
            <div className="absolute bottom-3 left-3 z-[550] hidden w-[220px] rounded-2xl border border-white/70 bg-white/95 p-4 shadow-[0_8px_28px_rgba(10,31,20,0.12)] backdrop-blur-md lg:block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-earth-600/60">
                Nearby
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-earth-700">
                <li>🌊 {nearby.waterfalls} Waterfalls</li>
                <li>🏡 {nearby.homestays} Homestays</li>
                <li>🏺 {nearby.culturalSites} Cultural Sites</li>
                <li>🥾 {nearby.experiences} Local Experiences</li>
              </ul>
              <button
                type="button"
                onClick={() => onExploreNearby?.(selectedLocation)}
                className="mt-3 text-sm font-semibold text-forest-700 hover:text-forest-900"
              >
                Explore Nearby →
              </button>
            </div>
          )}
        </div>

        {selectedLocation && nearby && (
          <div className="mt-4 rounded-2xl border border-beige-200 bg-white p-4 lg:hidden">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-earth-600/60">
              Nearby
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-earth-700">
              <span>🌊 {nearby.waterfalls} Waterfalls</span>
              <span>🏡 {nearby.homestays} Homestays</span>
              <span>🏺 {nearby.culturalSites} Cultural Sites</span>
              <span>🥾 {nearby.experiences} Experiences</span>
            </div>
            <button
              type="button"
              onClick={() => onExploreNearby?.(selectedLocation)}
              className="mt-3 text-sm font-semibold text-forest-700"
            >
              Explore Nearby →
            </button>
          </div>
        )}

        <div className="mt-6 flex justify-center sm:justify-end">
          <button
            type="button"
            onClick={onOpenFullMap}
            className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(26,61,43,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-700"
          >
            <span aria-hidden="true">🗺️</span>
            <span>Open Full Interactive Map</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
