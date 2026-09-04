export type TourismCategory =
  | 'waterfall'
  | 'wildlife'
  | 'culture'
  | 'village'
  | 'homestay'
  | 'market'
  | 'experience'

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
}

export const FILTER_CATEGORIES: TourismCategory[] = [
  'waterfall',
  'wildlife',
  'culture',
  'village',
  'homestay',
  'market',
  'experience',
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

export const MAP_PLACES: MapPlace[] = [
  {
    id: 'hundru',
    name: 'Hundru Falls',
    location: 'Ranchi',
    category: 'waterfall',
    lat: 23.287,
    lng: 85.591,
  },
  {
    id: 'dassam',
    name: 'Dassam Falls',
    location: 'Ranchi',
    category: 'waterfall',
    lat: 23.143,
    lng: 85.466,
  },
  {
    id: 'jonha',
    name: 'Jonha Falls',
    location: 'Ranchi',
    category: 'waterfall',
    lat: 23.342,
    lng: 85.613,
  },
  {
    id: 'betla',
    name: 'Betla National Park',
    location: 'Palamu',
    category: 'wildlife',
    lat: 23.883,
    lng: 84.183,
  },
  {
    id: 'dalma',
    name: 'Dalma Wildlife Sanctuary',
    location: 'East Singhbhum',
    category: 'wildlife',
    lat: 22.888,
    lng: 86.213,
  },
  {
    id: 'hazaribagh-park',
    name: 'Hazaribagh Wildlife Sanctuary',
    location: 'Hazaribagh',
    category: 'wildlife',
    lat: 24.052,
    lng: 85.352,
  },
  {
    id: 'deoghar',
    name: 'Baba Baidyanath Dham',
    location: 'Deoghar',
    category: 'culture',
    lat: 24.492,
    lng: 86.7,
  },
  {
    id: 'jagannath',
    name: 'Jagannath Temple',
    location: 'Ranchi',
    category: 'culture',
    lat: 23.316,
    lng: 85.281,
  },
  {
    id: 'parasnath',
    name: 'Parasnath Hills',
    location: 'Giridih',
    category: 'culture',
    lat: 23.962,
    lng: 86.137,
  },
  {
    id: 'khunti',
    name: 'Khunti Village Cluster',
    location: 'Khunti',
    category: 'village',
    lat: 23.075,
    lng: 85.279,
  },
  {
    id: 'mccluskieganj',
    name: 'McCluskieganj',
    location: 'Ranchi',
    category: 'village',
    lat: 23.636,
    lng: 84.959,
  },
  {
    id: 'netarhat-stay',
    name: 'Netarhat Hill Homestay',
    location: 'Latehar',
    category: 'homestay',
    lat: 23.484,
    lng: 84.267,
  },
  {
    id: 'patratu-stay',
    name: 'Patratu Valley Stay',
    location: 'Ramgarh',
    category: 'homestay',
    lat: 23.669,
    lng: 85.296,
  },
  {
    id: 'ranchi-market',
    name: 'Main Road Market',
    location: 'Ranchi',
    category: 'market',
    lat: 23.356,
    lng: 85.331,
  },
  {
    id: 'sakchi-market',
    name: 'Sakchi Market',
    location: 'Jamshedpur',
    category: 'market',
    lat: 22.805,
    lng: 86.203,
  },
  {
    id: 'netarhat-trek',
    name: 'Netarhat Sunrise Trail',
    location: 'Latehar',
    category: 'experience',
    lat: 23.495,
    lng: 84.258,
  },
  {
    id: 'patratu-valley',
    name: 'Patratu Valley Drive',
    location: 'Ramgarh',
    category: 'experience',
    lat: 23.655,
    lng: 85.288,
  },
  {
    id: 'rims',
    name: 'RIMS Hospital',
    location: 'Ranchi',
    category: 'hospital',
    lat: 23.385,
    lng: 85.319,
  },
  {
    id: 'mgm',
    name: 'MGM Hospital',
    location: 'Jamshedpur',
    category: 'hospital',
    lat: 22.804,
    lng: 86.183,
  },
  {
    id: 'ranchi-emergency',
    name: 'Ranchi Emergency Hub',
    location: 'Ranchi',
    category: 'emergency',
    lat: 23.37,
    lng: 85.325,
  },
  {
    id: 'tagore-hill',
    name: 'Tagore Hill',
    location: 'Ranchi',
    category: 'culture',
    lat: 23.399,
    lng: 85.336,
  },
  {
    id: 'pahari-mandir',
    name: 'Pahari Mandir',
    location: 'Ranchi',
    category: 'culture',
    lat: 23.369,
    lng: 85.335,
  },
  {
    id: 'tribal-museum',
    name: 'Tribal Research Institute',
    location: 'Ranchi',
    category: 'culture',
    lat: 23.352,
    lng: 85.323,
  },
  {
    id: 'ranchi-homestay',
    name: 'Ranchi Lake Homestay',
    location: 'Ranchi',
    category: 'homestay',
    lat: 23.37,
    lng: 85.315,
  },
  {
    id: 'rock-garden',
    name: 'Rock Garden Walk',
    location: 'Ranchi',
    category: 'experience',
    lat: 23.375,
    lng: 85.338,
  },
  {
    id: 'dassam-trek',
    name: 'Dassam Forest Trail',
    location: 'Ranchi',
    category: 'experience',
    lat: 23.15,
    lng: 85.47,
  },
  {
    id: 'khunti-walk',
    name: 'Khunti Village Walk',
    location: 'Khunti',
    category: 'experience',
    lat: 23.09,
    lng: 85.28,
  },
  {
    id: 'ranchi-sunset',
    name: 'Ranchi Hill Sunset',
    location: 'Ranchi',
    category: 'experience',
    lat: 23.36,
    lng: 85.29,
  },
  {
    id: 'deoghar-emergency',
    name: 'Deoghar Emergency Desk',
    location: 'Deoghar',
    category: 'emergency',
    lat: 24.482,
    lng: 86.7,
  },
]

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
