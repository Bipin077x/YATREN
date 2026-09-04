export type LocalExperienceCategory =
  | 'all'
  | 'crafts'
  | 'food'
  | 'adventure'
  | 'village'
  | 'music'
  | 'nature'

export interface LocalHost {
  id: string
  name: string
  role: string
  rating: number
  experiencesHosted: number
  photo: string
}

export interface LocalExperience {
  id: string
  title: string
  description: string
  category: Exclude<LocalExperienceCategory, 'all'>
  location: string
  duration: string
  rating: number
  price: number
  groupSize: string
  communityVerified: boolean
  image: string
  imageAlt: string
  mapPlaceId: string
  mapLabel: string
  lat: number
  lng: number
  host?: LocalHost
}

export const EXPERIENCE_CATEGORIES: {
  id: LocalExperienceCategory
  label: string
  emoji?: string
}[] = [
  { id: 'all', label: 'All' },
  { id: 'crafts', label: 'Crafts', emoji: '🏺' },
  { id: 'food', label: 'Food', emoji: '🍛' },
  { id: 'adventure', label: 'Adventure', emoji: '🥾' },
  { id: 'village', label: 'Village Life', emoji: '🏘️' },
  { id: 'music', label: 'Music & Dance', emoji: '🎵' },
  { id: 'nature', label: 'Nature', emoji: '🌿' },
]

export const FEATURED_LOCAL_EXPERIENCE: LocalExperience = {
  id: 'meet-community',
  title: 'Meet the Community',
  description:
    'Spend a day with local hosts and discover everyday life, traditions, food, crafts, and stories.',
  category: 'village',
  location: 'Jharkhand',
  duration: '4–5 Hours',
  rating: 4.9,
  price: 900,
  groupSize: 'Small Group',
  communityVerified: true,
  image:
    'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1600&q=80',
  imageAlt: 'Local hosts welcoming visitors in a village courtyard',
  mapPlaceId: 'khunti',
  mapLabel: 'Khunti Region',
  lat: 23.075,
  lng: 85.279,
  host: {
    id: 'sunita',
    name: 'Sunita Devi',
    role: 'Local Artisan',
    rating: 4.9,
    experiencesHosted: 23,
    photo:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
}

export const LOCAL_EXPERIENCES: LocalExperience[] = [
  {
    id: 'handicraft-workshop',
    title: 'Tribal Handicraft Workshop',
    description: 'Learn traditional craft techniques directly from local artisans.',
    category: 'crafts',
    location: 'Ranchi Region',
    duration: '3 Hours',
    rating: 4.9,
    price: 800,
    groupSize: 'Small Group',
    communityVerified: true,
    image:
      'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Artisan teaching traditional handicraft techniques',
    mapPlaceId: 'ranchi',
    mapLabel: 'Ranchi',
    lat: 23.3441,
    lng: 85.3096,
    host: {
      id: 'sunita',
      name: 'Sunita Devi',
      role: 'Local Artisan',
      rating: 4.9,
      experiencesHosted: 23,
      photo:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
  },
  {
    id: 'food-experience',
    title: 'Traditional Food Experience',
    description: 'Taste authentic regional dishes prepared by local hosts.',
    category: 'food',
    location: 'Rural Jharkhand',
    duration: '2.5 Hours',
    rating: 4.8,
    price: 600,
    groupSize: 'Small Group',
    communityVerified: true,
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Regional dishes prepared for a shared meal',
    mapPlaceId: 'mccluskieganj',
    mapLabel: 'Rural Jharkhand',
    lat: 23.636,
    lng: 84.959,
    host: {
      id: 'ramesh',
      name: 'Ramesh Oraon',
      role: 'Home Cook',
      rating: 4.8,
      experiencesHosted: 18,
      photo:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
  },
  {
    id: 'village-walk',
    title: 'Village Heritage Walk',
    description:
      'Explore village life, local architecture, traditions, and community stories.',
    category: 'village',
    location: 'Khunti Region',
    duration: '4 Hours',
    rating: 4.9,
    price: 500,
    groupSize: 'Small Group',
    communityVerified: true,
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Village path through rural Jharkhand landscape',
    mapPlaceId: 'khunti',
    mapLabel: 'Khunti',
    lat: 23.075,
    lng: 85.279,
  },
  {
    id: 'folk-music',
    title: 'Folk Music & Dance',
    description:
      'Experience traditional performances and learn about their cultural stories.',
    category: 'music',
    location: 'Jharkhand',
    duration: '2 Hours',
    rating: 4.8,
    price: 700,
    groupSize: 'Small Group',
    communityVerified: true,
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Folk musicians performing with traditional instruments',
    mapPlaceId: 'ranchi',
    mapLabel: 'Ranchi',
    lat: 23.3441,
    lng: 85.3096,
    host: {
      id: 'meena',
      name: 'Meena Kumari',
      role: 'Cultural Guide',
      rating: 4.8,
      experiencesHosted: 31,
      photo:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    },
  },
  {
    id: 'forest-trail',
    title: 'Guided Forest Trail',
    description: 'Walk forest paths with a local naturalist and learn native plant stories.',
    category: 'nature',
    location: 'Betla Foothills',
    duration: '5 Hours',
    rating: 4.7,
    price: 850,
    groupSize: 'Small Group',
    communityVerified: true,
    image:
      'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sunlit forest trail through dense green canopy',
    mapPlaceId: 'betla',
    mapLabel: 'Betla',
    lat: 23.883,
    lng: 84.183,
  },
  {
    id: 'waterfall-hike',
    title: 'Hidden Falls Day Hike',
    description: 'Join a local guide on a moderate hike to lesser-known waterfall trails.',
    category: 'adventure',
    location: 'Ranchi Plateau',
    duration: '6 Hours',
    rating: 4.8,
    price: 950,
    groupSize: 'Small Group',
    communityVerified: false,
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Waterfall trail through rocky forest landscape',
    mapPlaceId: 'hundru',
    mapLabel: 'Hundru Falls',
    lat: 23.287,
    lng: 85.591,
  },
]
