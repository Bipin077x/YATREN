import { destinationService } from '../../services/destinationService'

export type TourismCategory =
  | 'waterfall'
  | 'wildlife'
  | 'culture'
  | 'village'
  | 'homestay'
  | 'market'
  | 'experience'
  | 'nature'
  | 'adventure'
  | 'heritage'
  | 'spiritual'

export type InfrastructureCategory = 'hospital' | 'emergency'

export type MapMarkerCategory = TourismCategory | InfrastructureCategory

export type MapLayerId =
  | 'standard'
  | 'satellite'
  | 'terrain'
  | 'eco-zones'
  | 'infrastructure'

export interface MapPlace {
  id: string
  name: string
  location: string
  category: MapMarkerCategory
  lat: number
  lng: number
}

export interface LayerOption {
  id: MapLayerId
  label: string
}

export const JHARKHAND_CENTER: [number, number] = [23.3441, 85.3096]
export const JHARKHAND_BOUNDS: [[number, number], [number, number]] = [
  [21.97, 83.32],
  [25.35, 87.96],
]

export const JHARKHAND_OUTLINE: [number, number][] = [
  [25.32, 87.57],
  [25.15, 87.92],
  [24.48, 87.85],
  [23.95, 86.95],
  [22.72, 86.78],
  [22.15, 86.52],
  [22.05, 85.12],
  [22.48, 83.78],
  [23.52, 83.33],
  [24.55, 83.48],
  [25.15, 84.62],
  [25.35, 85.85],
  [25.32, 87.57],
]

export const ECO_ZONES: { name: string; positions: [number, number][] }[] = [
  {
    name: 'Betla–Palamu Forest',
    positions: [
      [24.12, 83.92],
      [24.18, 84.38],
      [23.72, 84.42],
      [23.68, 83.95],
    ],
  },
  {
    name: 'Hazaribagh Wildlife',
    positions: [
      [24.18, 85.18],
      [24.22, 85.52],
      [23.86, 85.55],
      [23.84, 85.22],
    ],
  },
  {
    name: 'Dalma Range',
    positions: [
      [22.98, 86.02],
      [23.02, 86.38],
      [22.78, 86.42],
      [22.74, 86.08],
    ],
  },
]

export const CATEGORY_META: Record<
  MapMarkerCategory,
  { emoji: string; label: string; color: string }
> = {
  waterfall: { emoji: '🌊', label: 'Waterfalls', color: '#1d6b9a' },
  wildlife: { emoji: '🌳', label: 'Wildlife', color: '#245c3a' },
  culture: { emoji: '🏺', label: 'Culture & Heritage', color: '#8a5a28' },
  village: { emoji: '🏘️', label: 'Villages', color: '#6b5344' },
  homestay: { emoji: '🏡', label: 'Homestays', color: '#3d7a55' },
  market: { emoji: '🛍️', label: 'Markets', color: '#b8923f' },
  experience: { emoji: '🥾', label: 'Experiences', color: '#2d6b44' },
  hospital: { emoji: '🏥', label: 'Hospitals', color: '#1e4d32' },
  emergency: { emoji: '🚨', label: 'Emergency Services', color: '#dc2626' },
  nature: { emoji: '🌿', label: 'Nature', color: '#3d7a55' },
  adventure: { emoji: '🧗', label: 'Adventure', color: '#d97706' },
  heritage: { emoji: '🏛️', label: 'Heritage', color: '#9d174d' },
  spiritual: { emoji: '🕉️', label: 'Spiritual', color: '#f59e0b' }
}

export const FILTER_CATEGORIES: TourismCategory[] = [
  'waterfall',
  'wildlife',
  'culture',
  'village',
  'homestay',
  'market',
  'experience',
  'nature',
  'adventure',
  'heritage',
  'spiritual'
]

export const LAYER_OPTIONS: LayerOption[] = [
  { id: 'standard', label: 'Standard Map' },
  { id: 'satellite', label: 'Satellite' },
  { id: 'terrain', label: 'Terrain' },
  { id: 'eco-zones', label: 'Eco Zones' },
  { id: 'infrastructure', label: 'Tourist Infrastructure' },
]

export const TILE_LAYERS: Record<
  MapLayerId,
  { url: string; attribution: string }
> = {
  standard: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
  terrain: {
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap, SRTM | OpenTopoMap',
  },
  'eco-zones': {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO',
  },
  infrastructure: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
  },
}

function mapCategory(cat: string): MapMarkerCategory {
  const c = cat.toLowerCase();
  if (c.includes('waterfall')) return 'waterfall';
  if (c.includes('wildlife') || c.includes('eco')) return 'wildlife';
  if (c.includes('religious') || c.includes('temple')) return 'spiritual';
  if (c.includes('heritage') || c.includes('fort') || c.includes('history')) return 'heritage';
  if (c.includes('adventure')) return 'adventure';
  if (c.includes('nature') || c.includes('park') || c.includes('lake') || c.includes('dam')) return 'nature';
  if (c.includes('local experience') || c.includes('village')) return 'village';
  return 'experience';
}

export const MAP_PLACES: MapPlace[] = destinationService.getAllPublished().map(dest => ({
  id: dest.id,
  name: dest.name,
  location: dest.district,
  category: mapCategory(dest.category),
  lat: dest.latitude,
  lng: dest.longitude,
}));

export const MAJOR_TOWNS: { name: string; lat: number; lng: number }[] = [
  { name: 'Ranchi', lat: 23.3441, lng: 85.3096 },
  { name: 'Jamshedpur', lat: 22.8046, lng: 86.2029 },
  { name: 'Dhanbad', lat: 23.7957, lng: 86.4304 },
  { name: 'Bokaro', lat: 23.6693, lng: 86.1511 },
  { name: 'Hazaribagh', lat: 23.996, lng: 85.365 },
  { name: 'Deoghar', lat: 24.476, lng: 86.691 },
  { name: 'Dumka', lat: 24.268, lng: 87.249 },
]

export const DISTRICT_BOUNDARIES: { name: string; positions: [number, number][] }[] =
  [
    {
      name: 'Ranchi',
      positions: [
        [23.62, 84.95],
        [23.62, 85.68],
        [23.1, 85.68],
        [23.1, 84.95],
      ],
    },
    {
      name: 'Palamu',
      positions: [
        [24.35, 83.7],
        [24.35, 84.55],
        [23.7, 84.55],
        [23.7, 83.7],
      ],
    },
    {
      name: 'East Singhbhum',
      positions: [
        [23.05, 86.0],
        [23.05, 86.7],
        [22.2, 86.7],
        [22.2, 86.0],
      ],
    },
    {
      name: 'Deoghar',
      positions: [
        [24.65, 86.45],
        [24.65, 87.05],
        [24.25, 87.05],
        [24.25, 86.45],
      ],
    },
  ]

export const SEARCHABLE_PLACES = [
  { name: 'Ranchi, Jharkhand', lat: 23.3441, lng: 85.3096 },
  { name: 'Jamshedpur', lat: 22.8046, lng: 86.2029 },
  { name: 'Deoghar', lat: 24.476, lng: 86.691 },
  { name: 'Hazaribagh', lat: 23.996, lng: 85.365 },
  { name: 'Netarhat', lat: 23.484, lng: 84.267 },
  { name: 'Patratu', lat: 23.669, lng: 85.296 },
  { name: 'Palamu', lat: 24.042, lng: 84.069 },
  { name: 'Dumka', lat: 24.268, lng: 87.249 },
  ...MAP_PLACES.map((place) => ({
    name: place.name,
    lat: place.lat,
    lng: place.lng,
  })),
]

export interface SelectedLocation {
  name: string
  location: string
  lat: number
  lng: number
  confirmed: boolean
}

export interface NearbySummary {
  waterfalls: number
  homestays: number
  culturalSites: number
  experiences: number
}

export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const toRad = (value: number) => (value * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const sinLat = Math.sin(dLat / 2)
  const sinLng = Math.sin(dLng / 2)
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h))
}

export function getNearbySummary(
  origin: { lat: number; lng: number },
  radiusKm = 55,
): NearbySummary {
  const nearby = MAP_PLACES.filter(
    (place) => haversineKm(origin, place) <= radiusKm,
  )
  return {
    waterfalls: nearby.filter((p) => p.category === 'waterfall').length,
    homestays: nearby.filter((p) => p.category === 'homestay').length,
    culturalSites: nearby.filter((p) => p.category === 'culture').length,
    experiences: nearby.filter((p) => p.category === 'experience').length,
  }
}

export function resolvePlaceName(lat: number, lng: number): SelectedLocation {
  const nearest = SEARCHABLE_PLACES.reduce(
    (best, place) => {
      const distance = haversineKm({ lat, lng }, place)
      return distance < best.distance ? { place, distance } : best
    },
    { place: SEARCHABLE_PLACES[0], distance: Number.POSITIVE_INFINITY },
  )

  if (nearest.distance < 8) {
    return {
      name: nearest.place.name,
      location: 'Jharkhand',
      lat,
      lng,
      confirmed: false,
    }
  }

  return {
    name: 'Selected coordinates',
    location: 'Jharkhand',
    lat,
    lng,
    confirmed: false,
  }
}
