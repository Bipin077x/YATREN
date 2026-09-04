export interface SearchSuggestion {
  id: string
  name: string
  region: string
  type: 'waterfall' | 'hill-station' | 'national-park' | 'heritage' | 'reservoir'
}

export const HERO_SEARCH_SUGGESTIONS: SearchSuggestion[] = [
  { id: 'hundru', name: 'Hundru Falls', region: 'Ranchi', type: 'waterfall' },
  { id: 'dassam', name: 'Dassam Falls', region: 'Ranchi', type: 'waterfall' },
  { id: 'netarhat', name: 'Netarhat', region: 'Latehar', type: 'hill-station' },
  {
    id: 'betla',
    name: 'Betla National Park',
    region: 'Palamu',
    type: 'national-park',
  },
  { id: 'deoghar', name: 'Deoghar', region: 'Deoghar', type: 'heritage' },
  { id: 'patratu', name: 'Patratu', region: 'Ramgarh', type: 'reservoir' },
]

export const SUGGESTION_TYPE_LABELS: Record<SearchSuggestion['type'], string> = {
  waterfall: 'Waterfall',
  'hill-station': 'Hill Station',
  'national-park': 'National Park',
  heritage: 'Heritage',
  reservoir: 'Scenic Lake',
}

/** Cinematic Jharkhand-inspired landscape — waterfall, forest, mist, golden light */
export const HERO_BACKGROUND_IMAGE =
  'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=2400&q=85'

export const HERO_BACKGROUND_FALLBACK =
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2400&q=85'
