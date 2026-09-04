import type { NearbySummary, SelectedLocation } from './gisConfig'

export interface LocationSelectPanelProps {
  location: SelectedLocation
  nearby?: NearbySummary | null
  compactNearby?: boolean
  onConfirm: () => void
  onChange: () => void
  onExploreNearby?: () => void
}

export function formatSelectedPlace(location: SelectedLocation) {
  if (location.name.toLowerCase().includes('jharkhand')) {
    return location.name
  }
  return `${location.name}, Jharkhand`
}

export function LocationSelectPanel({
  location,
  nearby,
  compactNearby = false,
  onConfirm,
  onChange,
  onExploreNearby,
}: LocationSelectPanelProps) {
  return (
    <div className="w-full rounded-2xl border border-beige-200 bg-white p-4 shadow-[0_12px_40px_rgba(10,31,20,0.16)]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-earth-600/60">
        Selected Location
      </p>
      <p className="mt-2 text-sm font-semibold text-forest-900">
        📍 {formatSelectedPlace(location)}
      </p>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-earth-700">
        <div>
          <dt className="text-earth-600/60">Latitude</dt>
          <dd className="font-medium">{location.lat.toFixed(4)}</dd>
        </div>
        <div>
          <dt className="text-earth-600/60">Longitude</dt>
          <dd className="font-medium">{location.lng.toFixed(4)}</dd>
        </div>
      </dl>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          className="flex-1 rounded-xl bg-forest-800 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-700"
          onClick={onConfirm}
        >
          Confirm Location
        </button>
        <button
          type="button"
          className="rounded-xl border border-beige-200 px-3 py-2 text-xs font-semibold text-earth-700 hover:bg-beige-50"
          onClick={onChange}
        >
          Change Location
        </button>
      </div>

      {compactNearby && nearby && (
        <div className="mt-4 border-t border-beige-100 pt-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-earth-600/60">
            Nearby
          </p>
          <ul className="mt-2 grid grid-cols-2 gap-1.5 text-xs text-earth-700">
            <li>🌊 {nearby.waterfalls} Waterfalls</li>
            <li>🏡 {nearby.homestays} Homestays</li>
            <li>🏺 {nearby.culturalSites} Cultural Sites</li>
            <li>🥾 {nearby.experiences} Local Experiences</li>
          </ul>
          <button
            type="button"
            onClick={onExploreNearby}
            className="mt-2 text-sm font-semibold text-forest-700"
          >
            Explore Nearby →
          </button>
        </div>
      )}
    </div>
  )
}
