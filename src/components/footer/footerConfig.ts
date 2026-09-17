// ── Footer & CTA Config ───────────────────────────────────────────────────────

export interface Stat {
  id: string
  emoji: string
  value: number
  suffix: string
  label: string
}

export interface FooterLink {
  label: string
  href: string
}

export interface FooterColumn {
  heading: string
  links: FooterLink[]
}

export interface SocialLink {
  id: string
  label: string
  href: string
  icon: 'facebook' | 'instagram' | 'youtube' | 'x' | 'linkedin'
}

export interface EmergencyContact {
  icon: string
  label: string
  number: string
}

// ── Stats ─────────────────────────────────────────────────────────────────────

export const STATS: Stat[] = [
  { id: 'eco', emoji: '\u{1F33F}', value: 120, suffix: '+', label: 'Eco Destinations' },
  { id: 'communities', emoji: '\u{1F3D8}\uFE0F', value: 85, suffix: '+', label: 'Local Communities' },
  { id: 'products', emoji: '\u{1F6CD}\uFE0F', value: 500, suffix: '+', label: 'Artisan Products' },
  { id: 'experiences', emoji: '\u{1F97E}', value: 200, suffix: '+', label: 'Experiences' },
  { id: 'travelers', emoji: '\u2B50', value: 10000, suffix: '+', label: 'Happy Travelers' },
]

// ── Footer Columns ────────────────────────────────────────────────────────────

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Explore',
    links: [
      { label: 'Destinations', href: '/explore' },
      { label: 'Interactive Map', href: '/map' },
      { label: 'Eco Tourism', href: '/eco-tourism' },
      { label: 'Wildlife', href: '/wildlife' },
      { label: 'Waterfalls', href: '/waterfalls' },
      { label: 'Heritage Sites', href: '/culture-heritage' },
    ],
  },
  {
    heading: 'Plan',
    links: [
      { label: 'AI Trip Planner', href: '/ai-planner' },
      { label: 'My Trips', href: '/my-trips' },
      { label: 'Saved Places', href: '/saved' },
      { label: 'Travel Guides', href: '/guides' },
      { label: 'Route Planner', href: '/routes' },
    ],
  },
  {
    heading: 'Community',
    links: [
      { label: 'Local Experiences', href: '/local-experiences' },
      { label: 'Become a Host', href: '/host-onboarding' },
      { label: 'Artisan Marketplace', href: '/marketplace' },
      { label: 'Community Partners', href: '/partners' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Help Center', href: '/help' },
      { label: 'Safety Information', href: '/safety' },
      { label: 'Emergency Contacts', href: '/sos' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
    ],
  },
]

// ── Social Links ──────────────────────────────────────────────────────────────

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'facebook', label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { id: 'youtube', label: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
  { id: 'x', label: 'X (Twitter)', href: 'https://x.com', icon: 'x' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
]

// ── Emergency Contacts ────────────────────────────────────────────────────────

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  { icon: '\u{1F3E5}', label: 'Hospital', number: '108' },
  { icon: '\u{1F46E}', label: 'Police', number: '100' },
  { icon: '\u{1F3DE}\uFE0F', label: 'Tourist Help', number: '1800-345-6748' },
  { icon: '\u{1F6A8}', label: 'SOS Services', number: '112' },
]

// ── Bottom Bar Links ──────────────────────────────────────────────────────────

export const BOTTOM_LINKS: FooterLink[] = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Accessibility', href: '/accessibility' },
  { label: 'Sustainability Commitment', href: '/sustainability' },
]
