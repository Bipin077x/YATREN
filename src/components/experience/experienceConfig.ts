export type ExperienceCategoryId =
  | 'waterfalls'
  | 'forests-wildlife'
  | 'tribal-culture'
  | 'local-communities'

export interface ExperienceCategory {
  id: ExperienceCategoryId
  emoji: string
  label: string
  title: string
  description: string
  cta: string
  image: string
  imageAlt: string
  layout: 'feature' | 'medium' | 'compact'
}

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  {
    id: 'waterfalls',
    emoji: '🌊',
    label: 'Nature',
    title: 'Waterfalls',
    description:
      'Chase cascading waters, hidden trails, and breathtaking natural landscapes.',
    cta: 'Explore Waterfalls',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Dramatic waterfall cascading through rocky forest terrain in Jharkhand',
    layout: 'feature',
  },
  {
    id: 'forests-wildlife',
    emoji: '🌳',
    label: 'Wildlife',
    title: 'Forests & Wildlife',
    description:
      "Discover Jharkhand's forests, wildlife destinations, and peaceful natural escapes.",
    cta: 'Explore Wildlife',
    image:
      'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Sunlit canopy in a dense Jharkhand forest reserve',
    layout: 'medium',
  },
  {
    id: 'tribal-culture',
    emoji: '🏺',
    label: 'Heritage',
    title: 'Tribal Culture',
    description:
      'Experience living traditions, indigenous art, music, festivals, and heritage.',
    cta: 'Discover Culture',
    image:
      'https://images.unsplash.com/photo-1457089328109-e5d9bd140196?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Traditional indigenous art and handcrafted textile patterns',
    layout: 'medium',
  },
  {
    id: 'local-communities',
    emoji: '🏘️',
    label: 'Community',
    title: 'Local Communities',
    description:
      'Meet local hosts, artisans, storytellers, and communities creating authentic travel experiences.',
    cta: 'Meet the Community',
    image:
      'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Local artisans and community members in a village setting',
    layout: 'compact',
  },
]

export function getExperienceById(id: ExperienceCategoryId): ExperienceCategory | undefined {
  return EXPERIENCE_CATEGORIES.find((item) => item.id === id)
}
