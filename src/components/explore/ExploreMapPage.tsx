import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MapCanvas } from '../gis/MapCanvas'
import {
  CATEGORY_META,
  FILTER_CATEGORIES,
  LAYER_OPTIONS,
  MAP_PLACES,
  SEARCHABLE_PLACES,
  haversineKm,
  resolvePlaceName,
  type MapLayerId,
  type MapPlace,
  type SelectedLocation,
  type TourismCategory,
} from '../gis/gisConfig'

// ─── Types ────────────────────────────────────────────────────────────────────

type PanelTab = 'nearby' | 'route' | 'ai'
type DiscoveryCategory = 'all' | 'nature' | 'culture' | 'wildlife' | 'experiences' | 'stay' | 'food' | 'shopping'

const DISCOVERY_TABS: { id: DiscoveryCategory; label: string; emoji: string }[] = [
  { id: 'all', label: 'All', emoji: '🗺️' },
  { id: 'nature', label: 'Nature', emoji: '🌿' },
  { id: 'culture', label: 'Culture', emoji: '🏺' },
  { id: 'wildlife', label: 'Wildlife', emoji: '🌳' },
  { id: 'experiences', label: 'Experiences', emoji: '🥾' },
  { id: 'stay', label: 'Stay', emoji: '🏡' },
  { id: 'food', label: 'Food', emoji: '🍛' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️' },
]

const CATEGORY_MAP: Record<DiscoveryCategory, TourismCategory[]> = {
  all: FILTER_CATEGORIES,
  nature: ['waterfall'],
  culture: ['culture', 'village'],
  wildlife: ['wildlife'],
  experiences: ['experience'],
  stay: ['homestay'],
  food: ['market'],
  shopping: ['market'],
}

const DISTANCE_OPTIONS = [5, 10, 25, 50]

const AI_SUGGESTIONS: Record<string, { question: string; suggestions: string[] }> = {
  default: {
    question: 'What should I explore near Ranchi?',
    suggestions: ['Hundru Falls', 'Dassam Falls', 'Jagannath Temple', 'Pahari Mandir', 'Rock Garden Walk', 'Tribal Craft Experience'],
  },
  waterfall: {
    question: 'Which waterfalls are must-visit in Jharkhand?',
    suggestions: ['Hundru Falls (Ranchi)', 'Dassam Falls (Ranchi)', 'Jonha Falls (Ranchi)', 'Hirni Falls (Simdega)'],
  },
  culture: {
    question: 'Best cultural experiences in Jharkhand?',
    suggestions: ['Baba Baidyanath Dham, Deoghar', 'Jagannath Temple, Ranchi', 'Tribal Research Institute', 'Parasnath Hills, Giridih'],
  },
}

const PLACE_DETAILS: Record<string, { desc: string; tags: string[]; eco: number; rating: number }> = {
  hundru: { desc: 'One of Jharkhand\'s most scenic waterfalls surrounded by rocky terrain and lush forest.', tags: ['Waterfall', 'Nature', 'Adventure'], eco: 92, rating: 4.8 },
  dassam: { desc: 'A stunning cascade on the Kanchi River, set amidst pristine jungle landscapes.', tags: ['Waterfall', 'Forest', 'Trek'], eco: 88, rating: 4.6 },
  betla: { desc: 'Home to tigers, elephants and diverse wildlife — a premier eco-tourism destination.', tags: ['Wildlife', 'Safari', 'Nature'], eco: 95, rating: 4.7 },
  deoghar: { desc: 'One of the twelve Jyotirlingas, a major pilgrimage and cultural heritage site.', tags: ['Culture', 'Heritage', 'Spiritual'], eco: 70, rating: 4.9 },
  jagannath: { desc: 'A beautiful replica of the Puri temple, set atop a hill in the heart of Ranchi.', tags: ['Culture', 'Heritage', 'Temple'], eco: 65, rating: 4.7 },
  'netarhat-stay': { desc: 'Peaceful hillside homestay in the "Queen of Chhota Nagpur" — stunning sunrise views.', tags: ['Homestay', 'Hill', 'Eco Stay'], eco: 91, rating: 4.7 },
  default: { desc: 'A remarkable tourism destination in the heart of Jharkhand.', tags: ['Tourism', 'Explore'], eco: 78, rating: 4.5 },
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function MapControlBtn({
  label, onClick, active = false, children,
}: {
  label: string; onClick: () => void; active?: boolean; children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`flex h-10 w-10 items-center justify-center rounded-xl border text-base font-semibold shadow-sm backdrop-blur-md transition-all duration-200
        ${active
          ? 'border-[#245c3a] bg-[#1a3d2b] text-white'
          : 'border-white/60 bg-white/85 text-[#1a3d2b] hover:bg-white hover:border-[#245c3a]/30'
        }`}
    >
      {children}
    </button>
  )
}

// ─── Result Card ─────────────────────────────────────────────────────────────

function NearbyCard({
  place, distKm, onView, onAddToRoute, inRoute,
}: {
  place: MapPlace
  distKm: number
  onView: () => void
  onAddToRoute: () => void
  inRoute: boolean
}) {
  const meta = CATEGORY_META[place.category]
  const details = PLACE_DETAILS[place.id] ?? PLACE_DETAILS.default

  return (
    <div className="group rounded-2xl border border-[#ebe4d6] bg-white p-4 hover:border-[#245c3a]/25 hover:shadow-[0_6px_24px_rgba(26,61,43,0.09)] transition-all duration-200 explore-card">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#f4f7f5] flex items-center justify-center text-xl">
          {meta.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-[#1a3d2b] truncate">{place.name}</p>
          <p className="text-xs text-[#5a4538]/70">📍 {place.location}</p>
        </div>
        <button
          aria-label={inRoute ? 'Remove from route' : 'Add to route'}
          onClick={onAddToRoute}
          className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center text-xs transition-all duration-150
            ${inRoute ? 'bg-[#1a3d2b] border-[#1a3d2b] text-white' : 'border-[#ebe4d6] text-[#5a4538]/50 hover:border-[#245c3a] hover:text-[#245c3a]'}`}
        >
          {inRoute ? '✓' : '+'}
        </button>
      </div>

      {/* Stats row */}
      <div className="mt-3 flex items-center gap-2 flex-wrap">
        <span className="text-xs font-semibold text-[#c4a35a]">⭐ {details.rating}</span>
        {details.eco > 80 && (
          <span className="text-xs text-[#245c3a] bg-[#245c3a]/08 rounded-full px-2 py-0.5 font-medium">🌿 Eco {details.eco}</span>
        )}
        <span className="ml-auto text-xs text-[#5a4538]/60 font-medium">{distKm.toFixed(0)} km away</span>
      </div>

      {/* Tags */}
      <div className="mt-2 flex gap-1.5 flex-wrap">
        {details.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="text-[11px] bg-[#f4f7f5] text-[#5a4538] rounded-full px-2 py-0.5">{tag}</span>
        ))}
      </div>

      {/* Action */}
      <button
        onClick={onView}
        className="mt-3 w-full rounded-xl bg-[#f4f7f5] hover:bg-[#1a3d2b] hover:text-white text-[#1a3d2b] text-xs font-semibold py-2 transition-all duration-200"
      >
        View Details →
      </button>
    </div>
  )
}

// ─── Place Detail Modal ───────────────────────────────────────────────────────

function PlaceDetailPanel({
  place, onClose, onAddToTrip, onAddToRoute, inRoute,
}: {
  place: MapPlace
  onClose: () => void
  onAddToTrip: () => void
  onAddToRoute: () => void
  inRoute: boolean
}) {
  const meta = CATEGORY_META[place.category]
  const details = PLACE_DETAILS[place.id] ?? PLACE_DETAILS.default

  return (
    <div className="absolute inset-0 z-[800] flex items-end lg:items-center justify-center p-4 bg-black/20 backdrop-blur-[2px]">
      <div className="w-full lg:max-w-sm bg-white rounded-3xl shadow-[0_20px_60px_rgba(26,61,43,0.20)] border border-[#ebe4d6] overflow-hidden explore-popup-in">
        {/* Image placeholder with gradient */}
        <div className="h-36 bg-gradient-to-br from-[#245c3a] to-[#3d7a55] flex items-center justify-center text-6xl relative">
          {meta.emoji}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center text-sm hover:bg-white/30 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-5">
          <div className="flex items-start gap-2 mb-1">
            <div className="flex-1">
              <h3 className="text-base font-bold text-[#1a3d2b]">{place.name}</h3>
              <p className="text-xs text-[#5a4538]/70">📍 {place.location}, Jharkhand</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-[#c4a35a]">⭐ {details.rating}</p>
              {details.eco > 80 && <p className="text-xs text-[#245c3a]">🌿 Eco {details.eco}</p>}
            </div>
          </div>

          <div className="flex gap-1.5 flex-wrap my-3">
            {details.tags.map((t) => (
              <span key={t} className="text-xs bg-[#f4f7f5] text-[#5a4538] rounded-full px-2.5 py-1">{t}</span>
            ))}
          </div>

          <p className="text-xs text-[#5a4538]/80 leading-relaxed">{details.desc}</p>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              onClick={onAddToTrip}
              className="rounded-xl bg-[#1a3d2b] hover:bg-[#245c3a] text-white text-xs font-semibold py-2.5 transition-colors"
            >
              ➕ Add to My Trip
            </button>
            <button
              onClick={onAddToRoute}
              className={`rounded-xl border text-xs font-semibold py-2.5 transition-all
                ${inRoute ? 'bg-[#c4a35a]/15 border-[#c4a35a] text-[#5a4538]' : 'border-[#ebe4d6] text-[#1a3d2b] hover:border-[#245c3a]'}`}
            >
              {inRoute ? '✓ In Route' : '🗺️ Add to Route'}
            </button>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2">
            <button className="rounded-xl border border-[#ebe4d6] text-[#5a4538] text-xs font-semibold py-2.5 hover:border-[#245c3a] transition-colors">
              🧭 Get Directions
            </button>
            <button className="rounded-xl border border-[#ebe4d6] text-[#5a4538] text-xs font-semibold py-2.5 hover:border-red-300 hover:text-red-500 transition-colors">
              ♡ Save
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── AI Panel ─────────────────────────────────────────────────────────────────

function AiPanel({ onAddSuggestions }: { onAddSuggestions: (suggestions: string[]) => void }) {
  const [aiQuery, setAiQuery] = useState('')
  const [active, setActive] = useState<keyof typeof AI_SUGGESTIONS>('default')
  const [loading, setLoading] = useState(false)
  const [asked, setAsked] = useState(false)

  const current = AI_SUGGESTIONS[active]

  const handleAsk = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setAsked(true)
    }, 1200)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-[#ebe4d6]">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">🤖</span>
          <div>
            <p className="text-sm font-bold text-[#1a3d2b]">AI Trip Assistant</p>
            <p className="text-xs text-[#5a4538]/60">GIS + AI powered discovery</p>
          </div>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            placeholder={`"${current.question}"`}
            className="flex-1 min-w-0 text-xs rounded-xl border border-[#ebe4d6] focus:border-[#245c3a] focus:outline-none px-3 py-2 bg-[#f4f7f5] placeholder-[#5a4538]/40 text-[#1a3d2b]"
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          />
          <button
            onClick={handleAsk}
            className="flex-shrink-0 rounded-xl bg-[#1a3d2b] text-white px-3 py-2 text-xs font-semibold hover:bg-[#245c3a] transition-colors"
          >
            {loading ? '...' : 'Ask'}
          </button>
        </div>
        <div className="flex gap-1.5 mt-2 flex-wrap">
          {(['default', 'waterfall', 'culture'] as const).map((k) => (
            <button
              key={k}
              onClick={() => { setActive(k); setAsked(false) }}
              className={`text-[11px] rounded-full px-2.5 py-0.5 font-medium transition-colors
                ${active === k ? 'bg-[#1a3d2b] text-white' : 'bg-[#f4f7f5] text-[#5a4538] hover:bg-[#ebe4d6]'}`}
            >
              {k === 'default' ? '📍 Near Me' : k === 'waterfall' ? '🌊 Waterfalls' : '🏺 Culture'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {!asked && !loading && (
          <div className="text-center py-8">
            <span className="text-4xl block mb-3">🤖</span>
            <p className="text-xs text-[#5a4538]/60 leading-relaxed">Ask me anything about exploring Jharkhand — destinations, experiences, routes, or local tips.</p>
          </div>
        )}

        {loading && (
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-10 rounded-xl bg-[#f4f7f5] animate-pulse" />
            ))}
          </div>
        )}

        {asked && !loading && (
          <>
            <div className="rounded-2xl bg-[#f4f7f5] p-3 mb-3">
              <p className="text-xs font-semibold text-[#1a3d2b] mb-1">🤖 AI Suggestion</p>
              <p className="text-xs text-[#5a4538]/80 italic">"{current.question}"</p>
            </div>
            {current.suggestions.map((s) => (
              <div key={s} className="flex items-center gap-2 rounded-xl border border-[#ebe4d6] bg-white px-3 py-2.5 text-xs text-[#1a3d2b] font-medium">
                <span className="text-[#c4a35a]">📍</span>
                <span className="flex-1">{s}</span>
                <span className="text-[#245c3a] text-[11px]">→ Map</span>
              </div>
            ))}
            <button
              onClick={() => onAddSuggestions(current.suggestions)}
              className="w-full mt-2 rounded-xl bg-[#c4a35a] hover:bg-[#b8923f] text-[#1a3d2b] text-xs font-bold py-2.5 transition-colors"
            >
              ✨ Add Suggestions to Trip
            </button>
          </>
        )}
      </div>
    </div>
  )
}

// ─── Route Panel ─────────────────────────────────────────────────────────────

function RoutePanel({
  routePlaces, onRemove, onAddToTrip, onOptimize,
}: {
  routePlaces: MapPlace[]
  onRemove: (id: string) => void
  onAddToTrip: () => void
  onOptimize: () => void
}) {
  const totalKm = useMemo(() => {
    let dist = 0
    for (let i = 1; i < routePlaces.length; i++) {
      dist += haversineKm(routePlaces[i - 1], routePlaces[i])
    }
    return dist
  }, [routePlaces])

  const estimatedHours = totalKm / 40

  if (routePlaces.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
        <span className="text-4xl mb-3">🗺️</span>
        <p className="text-sm font-semibold text-[#1a3d2b] mb-1">No Route Yet</p>
        <p className="text-xs text-[#5a4538]/60 leading-relaxed">Add destinations from the Nearby tab using the + button, or click markers on the map.</p>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Route stats */}
      <div className="p-4 border-b border-[#ebe4d6] bg-[#1a3d2b]/04">
        <p className="text-xs font-bold text-[#5a4538]/60 uppercase tracking-wider mb-3">Your Route</p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-lg font-extrabold text-[#1a3d2b]">{totalKm.toFixed(0)}</p>
            <p className="text-[11px] text-[#5a4538]/60">km total</p>
          </div>
          <div>
            <p className="text-lg font-extrabold text-[#1a3d2b]">
              {Math.floor(estimatedHours)}h {Math.round((estimatedHours % 1) * 60)}m
            </p>
            <p className="text-[11px] text-[#5a4538]/60">est. drive</p>
          </div>
          <div>
            <p className="text-lg font-extrabold text-[#1a3d2b]">{routePlaces.length}</p>
            <p className="text-[11px] text-[#5a4538]/60">stops</p>
          </div>
        </div>
      </div>

      {/* Stop list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {routePlaces.map((place, idx) => {
          const meta = CATEGORY_META[place.category]
          return (
            <div key={place.id} className="flex items-center gap-3">
              <div className="flex flex-col items-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${idx === 0 ? 'bg-[#1a3d2b] text-white' : idx === routePlaces.length - 1 ? 'bg-[#c4a35a] text-[#1a3d2b]' : 'bg-[#f4f7f5] text-[#5a4538] border border-[#ebe4d6]'}`}>
                  {idx + 1}
                </div>
                {idx < routePlaces.length - 1 && (
                  <div className="w-px h-4 bg-gradient-to-b from-[#245c3a] to-[#c4a35a] opacity-30 mt-0.5" />
                )}
              </div>
              <div className="flex-1 min-w-0 rounded-xl border border-[#ebe4d6] bg-white px-3 py-2">
                <p className="text-xs font-semibold text-[#1a3d2b] truncate">{meta.emoji} {place.name}</p>
                <p className="text-[11px] text-[#5a4538]/60">{place.location}</p>
              </div>
              <button
                onClick={() => onRemove(place.id)}
                aria-label={`Remove ${place.name}`}
                className="flex-shrink-0 text-[#5a4538]/30 hover:text-red-400 transition-colors text-sm"
              >
                ✕
              </button>
            </div>
          )
        })}
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-[#ebe4d6] space-y-2">
        <button
          onClick={onOptimize}
          className="w-full rounded-xl bg-[#f4f7f5] hover:bg-[#1a3d2b] hover:text-white text-[#1a3d2b] border border-[#ebe4d6] hover:border-[#1a3d2b] text-xs font-semibold py-2.5 transition-all duration-200"
        >
          🤖 Optimize with AI
        </button>
        <button
          onClick={onAddToTrip}
          className="w-full rounded-xl bg-[#1a3d2b] hover:bg-[#245c3a] text-white text-xs font-bold py-2.5 transition-colors"
        >
          ➕ Add Route to My Trip
        </button>
      </div>
    </div>
  )
}

// ─── Main Explore Page ────────────────────────────────────────────────────────

export interface ExploreMapPageProps {
  onAddToTrip?: (place: MapPlace) => void
  onAddRouteToTrip?: (places: MapPlace[]) => void
  onNavigate?: (href: string) => void
}

export function ExploreMapPage({ onAddToTrip, onAddRouteToTrip, onNavigate }: ExploreMapPageProps) {
  // Map state
  const [activeCategories, setActiveCategories] = useState<TourismCategory[]>([...FILTER_CATEGORIES])
  const [layer, setLayer] = useState<MapLayerId>('standard')
  const [layersOpen, setLayersOpen] = useState(false)
  const [selectMode, setSelectMode] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<SelectedLocation | null>(null)
  const [flyTo, setFlyTo] = useState<[number, number] | null>(null)
  const [zoomCommand, setZoomCommand] = useState<{ type: 'in' | 'out' | 'locate'; id: number } | null>(null)
  const [showEmergency, setShowEmergency] = useState(false)

  // Search state
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  // Panel state
  const [panelTab, setPanelTab] = useState<PanelTab>('nearby')
  const [discoveryCat, setDiscoveryCat] = useState<DiscoveryCategory>('all')
  const [distanceKm, setDistanceKm] = useState(50)
  const [selectedPlace, setSelectedPlace] = useState<MapPlace | null>(null)

  // Dynamic Places from Database
  const [dbPlaces, setDbPlaces] = useState<any[]>(MAP_PLACES)
  const [loadingPlaces, setLoadingPlaces] = useState(true)

  useEffect(() => {
    async function fetchPlaces() {
      try {
        const { supabase } = await import('../../lib/supabase');
        const { data, error } = await supabase.from('Yatren').select('*');
        if (error) throw error;
        
        if (data && data.length > 0) {
          const mapped = data.filter((d: any) => d.latitude && d.longitude).map((d: any) => ({
            id: d.id,
            name: d.name,
            location: d.district || 'Jharkhand',
            category: d.category?.toLowerCase() || 'culture',
            lat: d.latitude,
            lng: d.longitude,
            description: d.description,
            slug: d.slug
          }));
          setDbPlaces([...mapped]);
        }
      } catch (err) {
        console.error("Failed to load map destinations", err);
      } finally {
        setLoadingPlaces(false);
      }
    }
    fetchPlaces();
  }, []);

  // Route state
  const [routePlaces, setRoutePlaces] = useState<MapPlace[]>([])

  // Map shell for fullscreen
  const mapShellRef = useRef<HTMLDivElement>(null)

  // Suggestions
  const suggestions = useMemo(() => {
    const val = query.trim().toLowerCase()
    if (!val) return dbPlaces.slice(0, 6)
    return dbPlaces.filter((p) => p.name.toLowerCase().includes(val)).slice(0, 7)
  }, [query, dbPlaces])

  // Discovery results
  const centerForNearby = selectedLocation ?? { lat: 23.3441, lng: 85.3096 }
  const nearbyPlaces = useMemo(() => {
    const cats = CATEGORY_MAP[discoveryCat]
    return dbPlaces
      .filter((p) => cats.includes(p.category as TourismCategory))
      .map((p) => ({ place: p, distKm: haversineKm(centerForNearby, p) }))
      .filter(({ distKm }) => distKm <= distanceKm)
      .sort((a, b) => a.distKm - b.distKm)
      .slice(0, 12)
  }, [discoveryCat, distanceKm, centerForNearby, dbPlaces])

  // Close search on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Active layer categories (TourismCategory already excludes hospital/emergency)
  const effectiveCategories = useMemo(() => activeCategories, [activeCategories])

  const applyLocation = useCallback((lat: number, lng: number, name?: string) => {
    const resolved = resolvePlaceName(lat, lng)
    const next: SelectedLocation = {
      ...resolved,
      name: name ?? resolved.name,
      lat: parseFloat(lat.toFixed(4)),
      lng: parseFloat(lng.toFixed(4)),
      confirmed: false,
    }
    setSelectedLocation(next)
    setFlyTo([lat, lng])
    setSelectMode(false)
  }, [])

  const handleSearchSelect = (name: string, lat: number, lng: number) => {
    setQuery(name)
    setSearchOpen(false)
    applyLocation(lat, lng, name)
  }

  const handlePlaceSelect = (place: MapPlace) => {
    setSelectedPlace(place)
    setFlyTo([place.lat, place.lng])
  }

  const toggleRoute = (place: MapPlace) => {
    setRoutePlaces((prev) =>
      prev.find((p) => p.id === place.id) ? prev.filter((p) => p.id !== place.id) : [...prev, place]
    )
  }

  const handleFullscreen = () => {
    const node = mapShellRef.current
    if (!node) return
    if (document.fullscreenElement) void document.exitFullscreen()
    else void node.requestFullscreen()
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 72px)', overflow: 'hidden' }}>
      {/* ── Page Header ── */}
      <header className="flex-shrink-0 bg-white border-b border-[#ebe4d6] px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-extrabold text-[#1a3d2b] tracking-tight leading-tight">
            Explore Jharkhand
          </h1>
          <p className="text-xs text-[#5a4538]/70 hidden sm:block">
            Discover destinations, experiences, heritage, nature, and local communities on one interactive map.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#245c3a]/20 bg-[#f4f7f5] px-3 py-1 text-xs font-semibold text-[#245c3a]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3d7a55] opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#245c3a]" />
            </span>
            Interactive Tourism Map
          </span>
          <button
            onClick={() => onNavigate?.('/ai-planner')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1a3d2b] hover:bg-[#245c3a] text-white px-3 py-1.5 text-xs font-bold transition-colors"
          >
            🤖 AI Planner
          </button>
          <button
            onClick={() => onNavigate?.('/my-trips')}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#245c3a]/20 bg-white hover:bg-[#f4f7f5] text-[#1a3d2b] px-3 py-1.5 text-xs font-bold transition-colors"
          >
            📍 My Trips
            {routePlaces.length > 0 && (
              <span className="bg-[#c4a35a] text-[#1a3d2b] rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-extrabold">
                {routePlaces.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* ── Main Body: 70/30 split ── */}
      <div className="flex-1 flex overflow-hidden">

        {/* ═══ MAP AREA (70%) ═══════════════════════════════════════════════ */}
        <div ref={mapShellRef} className="relative flex-1 min-w-0">
          <MapCanvas
            places={dbPlaces}
            activeCategories={effectiveCategories}
            layer={layer}
            selectMode={selectMode}
            selectedLocation={selectedLocation}
            flyTo={flyTo}
            zoomCommand={zoomCommand}
            onMapClick={(lat, lng) => applyLocation(lat, lng)}
            onPlaceSelect={handlePlaceSelect}
          />

          {/* ── Floating Search ── */}
          <div
            ref={searchRef}
            className="absolute left-3 right-3 top-3 z-[500] sm:left-1/2 sm:right-auto sm:w-[min(100%-1.5rem,440px)] sm:-translate-x-1/2"
          >
            <div className="rounded-2xl border border-white/70 bg-white/95 shadow-[0_8px_28px_rgba(10,31,20,0.14)] backdrop-blur-md">
              <div className="flex items-center gap-2 px-3 py-2.5">
                <SearchIcon />
                <input
                  id="explore-search"
                  type="search"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setSearchOpen(true) }}
                  onFocus={() => setSearchOpen(true)}
                  placeholder="🔍 Search destination, village, waterfall, heritage site..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && suggestions[0]) {
                      e.preventDefault()
                      handleSearchSelect(suggestions[0].name, suggestions[0].lat, suggestions[0].lng)
                    }
                  }}
                  className="min-w-0 flex-1 bg-transparent text-sm text-[#1a3d2b] placeholder:text-[#5a4538]/45 focus:outline-none"
                />
                {query && (
                  <button onClick={() => { setQuery(''); setSearchOpen(false) }} className="text-[#5a4538]/40 hover:text-[#5a4538] text-lg leading-none">×</button>
                )}
              </div>
              {searchOpen && suggestions.length > 0 && (
                <ul className="border-t border-[#f0ebe1] py-1.5 max-h-64 overflow-y-auto">
                  {suggestions.map((p) => (
                    <li key={`${p.name}-${p.lat}`}>
                      <button
                        type="button"
                        onClick={() => handleSearchSelect(p.name, p.lat, p.lng)}
                        className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm text-[#5a4538] hover:bg-[#f4f7f5] hover:text-[#1a3d2b] transition-colors"
                      >
                        <span className="text-[#c4a35a]">📍</span>
                        <span className="truncate font-medium">{p.name}</span>
                        <span className="ml-auto text-xs text-[#5a4538]/40 flex-shrink-0">Jharkhand</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* ── Select Location Button ── */}
          <button
            onClick={() => setSelectMode((v) => !v)}
            className={`absolute right-3 top-[4.25rem] z-[500] inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold shadow-sm backdrop-blur-md transition-all duration-200 sm:top-3 sm:right-3
              ${selectMode ? 'border-[#1a3d2b] bg-[#1a3d2b] text-white' : 'border-white/70 bg-white/85 text-[#1a3d2b] hover:bg-white'}`}
          >
            <span>📍</span>
            <span>{selectMode ? 'Click on map…' : 'Select Location'}</span>
          </button>

          {/* ── Map Controls (right side) ── */}
          <div className="absolute right-3 top-[7.5rem] z-[500] flex flex-col gap-1.5 sm:top-16">
            <div className="flex flex-col gap-1.5 rounded-2xl border border-white/60 bg-white/85 backdrop-blur-md p-1.5 shadow-[0_4px_16px_rgba(10,31,20,0.12)]">
              <MapControlBtn label="Zoom in" onClick={() => setZoomCommand({ type: 'in', id: Date.now() })}>＋</MapControlBtn>
              <MapControlBtn label="Zoom out" onClick={() => setZoomCommand({ type: 'out', id: Date.now() })}>−</MapControlBtn>
              <div className="h-px bg-[#ebe4d6]" />
              <MapControlBtn label="My Location" onClick={() => setZoomCommand({ type: 'locate', id: Date.now() })}>◎</MapControlBtn>
              <MapControlBtn label="Fullscreen" onClick={handleFullscreen}>⛶</MapControlBtn>
              <div className="h-px bg-[#ebe4d6]" />
              {/* Layers */}
              <div className="relative">
                <MapControlBtn label="Layers" active={layersOpen} onClick={() => setLayersOpen((o) => !o)}>▤</MapControlBtn>
                {layersOpen && (
                  <div className="absolute right-12 top-0 min-w-[180px] rounded-2xl border border-[#ebe4d6] bg-white py-2 shadow-[0_8px_28px_rgba(26,61,43,0.14)]">
                    <p className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5a4538]/50">Map Layers</p>
                    {LAYER_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => { setLayer(opt.id); setLayersOpen(false) }}
                        className={`flex w-full items-center gap-2 px-3 py-2 text-left text-xs transition-colors
                          ${layer === opt.id ? 'bg-[#f4f7f5] font-bold text-[#1a3d2b]' : 'text-[#5a4538] hover:bg-[#f4f7f5]'}`}
                      >
                        {layer === opt.id && <span className="text-[#245c3a]">✓</span>}
                        <span>{opt.label}</span>
                      </button>
                    ))}
                    <div className="h-px bg-[#ebe4d6] my-1" />
                    <p className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5a4538]/50">Overlays</p>
                    {FILTER_CATEGORIES.map((cat) => {
                      const meta = CATEGORY_META[cat]
                      const active = activeCategories.includes(cat)
                      return (
                        <button
                          key={cat}
                          onClick={() => setActiveCategories((prev) =>
                            prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
                          )}
                          className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs text-[#5a4538] hover:bg-[#f4f7f5] transition-colors"
                        >
                          <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center text-[9px] ${active ? 'bg-[#1a3d2b] border-[#1a3d2b] text-white' : 'border-[#ccc]'}`}>
                            {active ? '✓' : ''}
                          </span>
                          <span>{meta.emoji} {meta.label}</span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
              {/* Emergency toggle */}
              <MapControlBtn label="Safety / Emergency" active={showEmergency} onClick={() => setShowEmergency((v) => !v)}>🚨</MapControlBtn>
            </div>
          </div>

          {/* ── AI Floating Button (bottom-right) ── */}
          <button
            onClick={() => setPanelTab('ai')}
            className="absolute bottom-4 right-3 z-[500] inline-flex items-center gap-2 rounded-2xl bg-[#1a3d2b] hover:bg-[#245c3a] text-white px-4 py-2.5 text-xs font-bold shadow-[0_8px_24px_rgba(26,61,43,0.30)] transition-all duration-200 hover:-translate-y-0.5"
          >
            🤖 Ask AI
          </button>

          {/* ── Route Floating Strip ── */}
          {routePlaces.length > 1 && (
            <div className="absolute bottom-4 left-3 z-[500] rounded-2xl bg-white/95 border border-[#ebe4d6] shadow-[0_8px_28px_rgba(26,61,43,0.14)] backdrop-blur-md px-4 py-3 max-w-[280px] explore-route-strip-in">
              <p className="text-xs font-bold text-[#1a3d2b] mb-1">🗺️ Your Route</p>
              <p className="text-xs text-[#5a4538]/70 truncate">
                {routePlaces.map((p) => p.name.split(' ')[0]).join(' → ')}
              </p>
              <button
                onClick={() => setPanelTab('route')}
                className="mt-2 text-xs font-semibold text-[#245c3a] hover:text-[#1a3d2b] transition-colors"
              >
                View Route Details →
              </button>
            </div>
          )}

          {/* ── Location Confirm Panel ── */}
          {selectedLocation && (
            <div className="absolute bottom-16 right-3 z-[600] lg:bottom-4 w-[260px] rounded-2xl border border-[#ebe4d6] bg-white p-4 shadow-[0_12px_40px_rgba(10,31,20,0.16)] explore-popup-in">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5a4538]/50 mb-2">Selected Location</p>
              <p className="text-sm font-bold text-[#1a3d2b]">📍 {selectedLocation.name}</p>
              <p className="text-xs text-[#5a4538]/70">{selectedLocation.location}</p>
              <p className="text-xs text-[#5a4538]/50 font-mono mt-1">
                {selectedLocation.lat.toFixed(4)}, {selectedLocation.lng.toFixed(4)}
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => { setSelectedLocation({ ...selectedLocation, confirmed: true }) }}
                  className="flex-1 rounded-xl bg-[#1a3d2b] text-white text-xs font-bold py-2 hover:bg-[#245c3a] transition-colors"
                >
                  Use This Location
                </button>
                <button
                  onClick={() => { setSelectMode(true); setSelectedLocation(null) }}
                  className="rounded-xl border border-[#ebe4d6] text-xs font-semibold text-[#5a4538] px-3 py-2 hover:border-[#245c3a] transition-colors"
                >
                  Change
                </button>
              </div>
            </div>
          )}

          {/* ── Place Detail Modal ── */}
          {selectedPlace && (
            <PlaceDetailPanel
              place={selectedPlace}
              onClose={() => setSelectedPlace(null)}
              onAddToTrip={() => { onAddToTrip?.(selectedPlace); setSelectedPlace(null) }}
              onAddToRoute={() => { toggleRoute(selectedPlace) }}
              inRoute={routePlaces.some((p) => p.id === selectedPlace.id)}
            />
          )}
        </div>

        {/* ═══ DISCOVERY PANEL (30%) ════════════════════════════════════════ */}
        <aside className="hidden lg:flex flex-col w-[360px] xl:w-[400px] flex-shrink-0 border-l border-[#ebe4d6] bg-white overflow-hidden">
          {/* Panel Tab Headers */}
          <div className="flex-shrink-0 flex border-b border-[#ebe4d6]">
            {([ 
              { id: 'nearby' as PanelTab, label: 'Explore Nearby', emoji: '🧭' },
              { id: 'route' as PanelTab, label: 'Route', emoji: '🗺️' },
              { id: 'ai' as PanelTab, label: 'AI', emoji: '🤖' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setPanelTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-bold border-b-2 transition-colors
                  ${panelTab === tab.id
                    ? 'border-[#1a3d2b] text-[#1a3d2b] bg-[#f4f7f5]/60'
                    : 'border-transparent text-[#5a4538]/60 hover:text-[#1a3d2b] hover:bg-[#f4f7f5]/40'
                  }`}
              >
                <span>{tab.emoji}</span>
                <span>{tab.label}</span>
                {tab.id === 'route' && routePlaces.length > 0 && (
                  <span className="bg-[#c4a35a] text-[#1a3d2b] rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-extrabold">
                    {routePlaces.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* ── Nearby Tab ── */}
          {panelTab === 'nearby' && (
            <>
              {/* Filters */}
              <div className="flex-shrink-0 p-3 border-b border-[#ebe4d6] space-y-3">
                {/* Category chips */}
                <div className="flex gap-1.5 flex-wrap">
                  {DISCOVERY_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setDiscoveryCat(tab.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-150
                        ${discoveryCat === tab.id
                          ? 'bg-[#1a3d2b] text-white'
                          : 'bg-[#f4f7f5] text-[#5a4538] hover:bg-[#ebe4d6]'
                        }`}
                    >
                      {tab.emoji} {tab.label}
                    </button>
                  ))}
                </div>
                {/* Distance slider */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-[#5a4538]">Distance</span>
                    <span className="text-xs font-bold text-[#1a3d2b]">Within {distanceKm} km</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={200}
                    step={5}
                    value={distanceKm}
                    onChange={(e) => setDistanceKm(Number(e.target.value))}
                    className="w-full ai-budget-slider"
                  />
                  <div className="flex justify-between mt-1">
                    {DISTANCE_OPTIONS.map((d) => (
                      <button
                        key={d}
                        onClick={() => setDistanceKm(d)}
                        className={`text-[11px] font-medium rounded-full px-2 py-0.5 transition-colors
                          ${distanceKm === d ? 'bg-[#1a3d2b] text-white' : 'text-[#5a4538]/60 hover:text-[#1a3d2b]'}`}
                      >
                        {d}km
                      </button>
                    ))}
                  </div>
                </div>

                {selectedLocation && (
                  <p className="text-xs text-[#245c3a] bg-[#245c3a]/08 rounded-xl px-3 py-1.5">
                    📍 Showing near <strong>{selectedLocation.name}</strong>
                  </p>
                )}
              </div>

              {/* Result count */}
              <div className="flex-shrink-0 flex items-center justify-between px-4 py-2 bg-[#faf8f4]">
                <span className="text-xs font-semibold text-[#5a4538]/70">
                  {nearbyPlaces.length} results found
                </span>
                <span className="text-xs text-[#5a4538]/50">Sorted by distance</span>
              </div>

              {/* Cards list */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {nearbyPlaces.length === 0 ? (
                  <div className="text-center py-10">
                    <span className="text-3xl block mb-2">🔍</span>
                    <p className="text-sm text-[#5a4538]/60">No results in this range.</p>
                    <button
                      onClick={() => setDistanceKm(100)}
                      className="mt-2 text-xs font-semibold text-[#245c3a] hover:underline"
                    >
                      Expand to 100 km
                    </button>
                  </div>
                ) : (
                  nearbyPlaces.map(({ place, distKm }) => (
                    <NearbyCard
                      key={place.id}
                      place={place}
                      distKm={distKm}
                      onView={() => setSelectedPlace(place)}
                      onAddToRoute={() => toggleRoute(place)}
                      inRoute={routePlaces.some((p) => p.id === place.id)}
                    />
                  ))
                )}
              </div>
            </>
          )}

          {/* ── Route Tab ── */}
          {panelTab === 'route' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <RoutePanel
                routePlaces={routePlaces}
                onRemove={(id) => setRoutePlaces((prev) => prev.filter((p) => p.id !== id))}
                onAddToTrip={() => { onAddRouteToTrip?.(routePlaces); }}
                onOptimize={() => { setPanelTab('ai'); }}
              />
            </div>
          )}

          {/* ── AI Tab ── */}
          {panelTab === 'ai' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <AiPanel
                onAddSuggestions={(suggestions) => {
                  // We can dispatch these to an AI itinerary store here.
                }}
              />
            </div>
          )}
        </aside>
      </div>

      {/* ── Mobile Bottom Sheet hint ── */}
      <div className="lg:hidden flex-shrink-0 border-t border-[#ebe4d6] bg-white px-4 py-2.5 flex items-center gap-3">
        <span className="text-xs text-[#5a4538]/60">Explore Nearby:</span>
        <div className="flex gap-2 overflow-x-auto">
          {DISCOVERY_TABS.slice(0, 5).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setDiscoveryCat(tab.id)}
              className={`flex-shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-all
                ${discoveryCat === tab.id ? 'bg-[#1a3d2b] text-white' : 'bg-[#f4f7f5] text-[#5a4538]'}`}
            >
              {tab.emoji} {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
