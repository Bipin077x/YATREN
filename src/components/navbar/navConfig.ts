export type NavItemId =
  | 'home'
  | 'explore'
  | 'ai-planner'
  | 'eco-tourism'
  | 'culture'
  | 'local-experiences'
  | 'marketplace'
  | 'my-trips'
  | 'eco-stays'
  | 'saved'
  | 'destinations'
  | 'about'
  | 'contact'

export interface NavItemConfig {
  id: NavItemId
  label: string
  shortLabel: string
  emoji: string
  href: string
}

export const NAV_ITEMS: NavItemConfig[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', emoji: '🏠', href: '/home' },
  { id: 'explore', label: 'Explore', shortLabel: 'Explore', emoji: '🗺️', href: '/explore' },
  { id: 'ai-planner', label: 'AI Trip Planner', shortLabel: 'Plan', emoji: '🤖', href: '/ai-planner' },
  { id: 'eco-stays', label: 'Find a Stay', shortLabel: 'Stay', emoji: '🏡', href: '/eco-stays' },
]

export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
] as const

export type LanguageCode = (typeof LANGUAGES)[number]['code']
