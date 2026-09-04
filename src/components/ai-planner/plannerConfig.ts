export const DURATION_OPTIONS = [
  { id: '1', label: '1 Day' },
  { id: '2', label: '2 Days' },
  { id: '3', label: '3 Days' },
  { id: '5', label: '5 Days' },
  { id: '7', label: '7+ Days' },
] as const

export const INTEREST_OPTIONS = [
  { id: 'waterfalls', label: 'Waterfalls', emoji: '🌊' },
  { id: 'wildlife', label: 'Wildlife', emoji: '🌳' },
  { id: 'culture', label: 'Culture', emoji: '🏺' },
  { id: 'adventure', label: 'Adventure', emoji: '🥾' },
  { id: 'villages', label: 'Villages', emoji: '🏘️' },
  { id: 'nature', label: 'Nature', emoji: '🍃' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️' },
] as const

export const TRAVEL_STYLES = [
  { id: 'backpacker', label: 'Backpacker', emoji: '🎒' },
  { id: 'family', label: 'Family', emoji: '👨‍👩‍👧' },
  { id: 'couple', label: 'Couple', emoji: '💑' },
  { id: 'friends', label: 'Friends', emoji: '👥' },
  { id: 'premium', label: 'Premium', emoji: '✨' },
] as const

export const BUDGET_STEPS = [
  { min: 2000, max: 5000, label: '₹2,000 – ₹5,000' },
  { min: 5000, max: 10000, label: '₹5,000 – ₹10,000' },
  { min: 10000, max: 18000, label: '₹10,000 – ₹18,000' },
  { min: 18000, max: 30000, label: '₹18,000 – ₹30,000' },
  { min: 30000, max: 50000, label: '₹30,000+' },
] as const

export const SMART_BADGES = [
  { id: 'weather', label: 'Weather-aware', emoji: '🌦️' },
  { id: 'budget', label: 'Budget optimized', emoji: '💰' },
  { id: 'route', label: 'Route optimized', emoji: '🚗' },
  { id: 'eco', label: 'Eco-friendly', emoji: '🌿' },
] as const

export interface ItineraryDay {
  day: number
  title: string
  tags: { emoji: string; label: string }[]
}

export const SAMPLE_ITINERARY: ItineraryDay[] = [
  {
    day: 1,
    title: 'Ranchi → Hundru Falls → Dassam Falls',
    tags: [
      { emoji: '🌊', label: 'Nature' },
      { emoji: '🚗', label: '48 km' },
      { emoji: '⏱️', label: '6 hrs' },
    ],
  },
  {
    day: 2,
    title: 'Netarhat',
    tags: [
      { emoji: '🌳', label: 'Forest' },
      { emoji: '🌄', label: 'Sunset Point' },
      { emoji: '🏡', label: 'Local Stay' },
    ],
  },
  {
    day: 3,
    title: 'Local Culture & Community Experience',
    tags: [
      { emoji: '🏺', label: 'Tribal Culture' },
      { emoji: '🏘️', label: 'Village Experience' },
      { emoji: '🛍️', label: 'Local Crafts' },
    ],
  },
]

export type DurationId = (typeof DURATION_OPTIONS)[number]['id']
export type InterestId = (typeof INTEREST_OPTIONS)[number]['id']
export type TravelStyleId = (typeof TRAVEL_STYLES)[number]['id']
