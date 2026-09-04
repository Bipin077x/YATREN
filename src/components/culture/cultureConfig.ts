export interface CultureCategory {
  id: 'crafts' | 'festivals' | 'heritage-sites' | 'music-dance'
  emoji: string
  title: string
  description: string
  cta: string
  image: string
  imageAlt: string
}

export interface CulturalExperience {
  id: string
  name: string
  category: string
  rating: number
  communityVerified: boolean
  image: string
  imageAlt: string
  mapPlaceId?: string
}

export const CULTURE_CATEGORIES: CultureCategory[] = [
  {
    id: 'crafts',
    emoji: '🏺',
    title: 'Tribal Art & Crafts',
    description:
      'Discover traditional painting, handicrafts, textiles, metalwork, bamboo crafts, and artisan traditions.',
    cta: 'Explore Crafts',
    image:
      'https://images.unsplash.com/photo-1457089328109-e5d9bd140196?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Handwoven textile and traditional craft patterns',
  },
  {
    id: 'festivals',
    emoji: '🎭',
    title: 'Festivals & Traditions',
    description:
      'Experience traditional festivals, rituals, music, dance, and community celebrations.',
    cta: 'Explore Festivals',
    image:
      'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Community festival celebration with lights and gathering',
  },
  {
    id: 'heritage-sites',
    emoji: '🛕',
    title: 'Heritage Sites',
    description:
      'Explore temples, monuments, archaeological sites, historic landmarks, and culturally significant locations.',
    cta: 'Explore Heritage Sites',
    image:
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Historic temple architecture in warm daylight',
  },
  {
    id: 'music-dance',
    emoji: '🎵',
    title: 'Music & Dance',
    description:
      'Discover traditional instruments, folk music, dances, performances, and cultural storytelling.',
    cta: 'Discover Performances',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Folk musicians performing with traditional instruments',
  },
]

export const FEATURED_HERITAGE = {
  title: 'The Stories Behind Jharkhand',
  description:
    'Discover the traditions, people, and places that shape the cultural identity of Jharkhand.',
  image:
    'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1400&q=85',
  imageAlt: 'Local community gathering in a village courtyard',
}

export const CULTURAL_EXPERIENCES: CulturalExperience[] = [
  {
    id: 'handicraft-workshop',
    name: 'Tribal Handicraft Workshop',
    category: '🏘️ Local Community',
    rating: 4.9,
    communityVerified: true,
    image:
      'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Artisan working with traditional handicraft materials',
    mapPlaceId: 'khunti',
  },
  {
    id: 'dance-experience',
    name: 'Traditional Dance Experience',
    category: '🎭 Cultural Experience',
    rating: 4.8,
    communityVerified: true,
    image:
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Traditional dance performance in warm stage light',
    mapPlaceId: 'ranchi',
  },
  {
    id: 'heritage-walk',
    name: 'Village Heritage Walk',
    category: '📍 Rural Jharkhand',
    rating: 4.7,
    communityVerified: true,
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Rural landscape path through village countryside',
    mapPlaceId: 'mccluskieganj',
  },
  {
    id: 'artisan-meet',
    name: 'Local Artisan Meet',
    category: '🏺 Handicrafts',
    rating: 4.9,
    communityVerified: true,
    image:
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Handmade pottery and artisan craft display',
    mapPlaceId: 'khunti',
  },
]
