export interface TrendingDestination {
  id: string
  name: string
  location: string
  district: string
  rating: number
  ecoScore: number
  image: string
  imageAlt: string
}

export const TRENDING_DESTINATIONS: TrendingDestination[] = [
  {
    id: 'hundru',
    name: 'Hundru Falls',
    location: 'Ranchi, Jharkhand',
    district: 'Ranchi',
    rating: 4.8,
    ecoScore: 92,
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Hundru Falls cascading through rocky forest cliffs',
  },
  {
    id: 'dassam',
    name: 'Dassam Falls',
    location: 'Ranchi, Jharkhand',
    district: 'Ranchi',
    rating: 4.7,
    ecoScore: 88,
    image:
      'https://images.unsplash.com/photo-1527482790650-26c066f5c0b7?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Dassam Falls surrounded by lush green hills',
  },
  {
    id: 'netarhat',
    name: 'Netarhat',
    location: 'Latehar, Jharkhand',
    district: 'Latehar',
    rating: 4.9,
    ecoScore: 95,
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Misty sunrise over Netarhat hill station valleys',
  },
  {
    id: 'betla',
    name: 'Betla',
    location: 'Palamu, Jharkhand',
    district: 'Palamu',
    rating: 4.6,
    ecoScore: 90,
    image:
      'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Dense forest canopy at Betla National Park',
  },
  {
    id: 'deoghar',
    name: 'Deoghar',
    location: 'Deoghar, Jharkhand',
    district: 'Deoghar',
    rating: 4.8,
    ecoScore: 78,
    image:
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Heritage temple architecture in Deoghar',
  },
  {
    id: 'patratu',
    name: 'Patratu',
    location: 'Ramgarh, Jharkhand',
    district: 'Ramgarh',
    rating: 4.7,
    ecoScore: 85,
    image:
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Serene lake and valley views at Patratu',
  },
]

export type EcoScoreLabel = 'Excellent' | 'Good' | 'Improving'

export function getEcoScoreLabel(score: number): EcoScoreLabel {
  if (score >= 80) return 'Excellent'
  if (score >= 60) return 'Good'
  return 'Improving'
}
